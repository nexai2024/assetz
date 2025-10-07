import { NextRequest, NextResponse } from 'next/server'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import { prisma } from '@/lib/prisma'
import { RegisterData } from '@/types'

export async function POST(request: NextRequest) {
  try {
    const { name, email, password, company }: RegisterData = await request.json()

    // Validate input
    if (!name || !email || !password || !company) {
      return NextResponse.json(
        { success: false, error: 'All fields are required' },
        { status: 400 }
      )
    }

    if (password.length < 6) {
      return NextResponse.json(
        { success: false, error: 'Password must be at least 6 characters' },
        { status: 400 }
      )
    }

    // Check if user exists
    const existingUser = await prisma.user.findUnique({
      where: { email }
    })

    if (existingUser) {
      return NextResponse.json(
        { success: false, error: 'User already exists with this email' },
        { status: 400 }
      )
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 12)

    // Create tenant first
    const tenant = await prisma.tenant.create({
      data: {
        name: company,
        status: 'ACTIVE',
        settings: {
          maxAssets: 25,
          maxUsers: 5,
          features: ['monitoring', 'basic_analytics']
        }
      }
    })

    // Create user
    const user = await prisma.user.create({
      data: {
        name,
        email,
        password: hashedPassword,
        role: 'ADMIN',
        tenantId: tenant.id
      },
      include: {
        tenant: true
      }
    })

    // Create subscription
    await prisma.subscription.create({
      data: {
        tenantId: tenant.id,
        plan: 'FREE',
        status: 'ACTIVE',
        billingCycle: 'MONTHLY',
        amount: 0,
        currency: 'USD',
        usage: {
          assets: 0,
          apiCalls: 0,
          storage: 0
        },
        limits: {
          assets: 25,
          apiCalls: 1000,
          storage: 1
        },
        currentPeriodStart: new Date(),
        currentPeriodEnd: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)
      }
    })

    // Generate token
    const token = jwt.sign({ userId: user.id }, process.env.JWT_SECRET!, { expiresIn: '24h' })

    // Create session
    await prisma.session.create({
      data: {
        userId: user.id,
        token,
        expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000),
        device: request.headers.get('user-agent') || 'Unknown',
        ipAddress: request.ip || request.headers.get('x-forwarded-for') || 'Unknown'
      }
    })

    // Remove password from response
    const { password: _, ...userWithoutPassword } = user

    const response = NextResponse.json({
      success: true,
      user: userWithoutPassword,
      token
    })

    // Set token as httpOnly cookie
    response.cookies.set('auth-token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 24 * 60 * 60 // 24 hours
    })

    return response

  } catch (error) {
    console.error('Register error:', error)
    return NextResponse.json(
      { success: false, error: 'Registration failed. Please try again.' },
      { status: 500 }
    )
  }
}
