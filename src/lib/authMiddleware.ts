import { NextRequest } from 'next/server'
import jwt from 'jsonwebtoken'
import { prisma } from './prisma'

// Helper function to get user from Stack Auth session
export async function getUserFromStackAuth(request: NextRequest) {
  try {
    // Get the session token from Stack Auth
    const sessionToken = request.cookies.get('stack-session')?.value
    
    if (!sessionToken) {
      throw new Error('No session token')
    }

    // For now, let's create a simple user lookup
    // In a real implementation, you'd validate the Stack session token
    // and get the user from Stack Auth's API
    
    // Mock user for development - replace with actual Stack Auth validation
    const mockUser = {
      id: '1',
      email: 'user@example.com',
      tenantId: '1',
      isActive: true,
      tenant: {
        id: '1',
        name: 'Default Tenant'
      }
    }

    return mockUser
  } catch (error) {
    console.error('Auth middleware error:', error)
    throw new Error('Authentication failed')
  }
}

// Helper function to create JWT token for API compatibility
export function createJWTToken(userId: string): string {
  return jwt.sign({ userId }, process.env.JWT_SECRET!, { expiresIn: '24h' })
}
