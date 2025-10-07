import { NextRequest } from 'next/server'

// Helper function to get user from Stack Auth session
export async function getUserFromStackAuth(request: NextRequest) {
  try {
    // Get the Stack Auth session from cookies
    const sessionToken = request.cookies.get('stack-session')?.value
    
    if (!sessionToken) {
      // For development, return a mock user
      // In production, you'd validate the Stack Auth session token
      return {
        id: '1',
        email: 'user@example.com',
        tenantId: '1',
        isActive: true,
        tenant: {
          id: '1',
          name: 'Default Tenant'
        }
      }
    }

    // TODO: In production, validate the Stack Auth session token
    // and get the actual user data from Stack Auth's API
    
    return {
      id: '1',
      email: 'user@example.com',
      tenantId: '1',
      isActive: true,
      tenant: {
        id: '1',
        name: 'Default Tenant'
      }
    }
  } catch (error) {
    console.error('Stack Auth error:', error)
    throw new Error('Authentication failed')
  }
}
