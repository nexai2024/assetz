import { NextRequest, NextResponse } from 'next/server'
import jwt from 'jsonwebtoken'
import { prisma } from '@/lib/prisma'
import { CredentialFormData } from '@/types'

// Helper function to get user from token
async function getUserFromToken(request: NextRequest) {
  const token = request.cookies.get('auth-token')?.value || 
                request.headers.get('authorization')?.replace('Bearer ', '')

  if (!token) {
    throw new Error('No token provided')
  }

  const decoded = jwt.verify(token, process.env.JWT_SECRET!) as { userId: string }
  
  const user = await prisma.user.findUnique({
    where: { id: decoded.userId },
    include: { tenant: true }
  })

  if (!user || !user.isActive) {
    throw new Error('User not found')
  }

  return user
}

export async function GET(request: NextRequest) {
  try {
    const user = await getUserFromToken(request)

    const credentials = await prisma.credential.findMany({
      where: { tenantId: user.tenantId },
      include: {
        tenant: true,
        user: {
          select: {
            id: true,
            name: true,
            email: true
          }
        }
      },
      orderBy: { createdAt: 'desc' }
    })

    return NextResponse.json({
      success: true,
      data: credentials
    })

  } catch (error) {
    console.error('Get credentials error:', error)
    return NextResponse.json(
      { success: false, error: error instanceof Error ? error.message : 'Failed to fetch credentials' },
      { status: 401 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const user = await getUserFromToken(request)
    const credentialData: CredentialFormData = await request.json()

    const { name, type, username, password, apiKey, notes } = credentialData

    if (!name || !type) {
      return NextResponse.json(
        { success: false, error: 'Name and type are required' },
        { status: 400 }
      )
    }

    const credential = await prisma.credential.create({
      data: {
        name,
        type,
        username,
        password,
        apiKey,
        notes,
        tenantId: user.tenantId,
        createdBy: user.id
      },
      include: {
        tenant: true,
        user: {
          select: {
            id: true,
            name: true,
            email: true
          }
        }
      }
    })

    return NextResponse.json({
      success: true,
      data: credential
    })

  } catch (error) {
    console.error('Create credential error:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to create credential' },
      { status: 500 }
    )
  }
}
