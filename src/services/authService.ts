import { User, LoginData, RegisterData } from '@/types'
import { apiWrapper } from '@/lib/apiWrapper'
import { clientErrorTracker } from '@/lib/clientErrorTracker'
import { stackServerApp } from '@/stack/server';
import { CurrentUser } from '@stackframe/stack';

class AuthService {
  // async login(email: string, password: string): Promise<User> {
  //   try {
  //     console.log('🔐 Attempting login for:', email)
      
  //     const user = await apiWrapper.post<User>('/api/auth/login', { email, password }, {
  //       context: {
  //         action: 'user_login',
  //         metadata: { email }
  //       }
  //     })

  //     console.log('✅ Login successful for:', email)
  //     return user
      
  //   } catch (error) {
  //     console.error('❌ Login failed:', error)
      
  //     // Track client-side error
  //     clientErrorTracker.trackError(
  //       'Authentication Error',
  //       `Login failed for ${email}: ${error instanceof Error ? error.message : 'Unknown error'}`,
  //       error instanceof Error ? error.stack : undefined,
  //       { email, action: 'login' }
  //     )
      
  //     throw new Error(error instanceof Error ? error.message : 'Login failed')
  //   }
  // }

  async registerCustomFields(): Promise<CurrentUser | null> {
    const user = await stackServerApp.getUser();
    try {
      
      await user?.update({
        clientReadOnlyMetadata: {
          tenantId: "1",
          role: "USER",
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
      });
      return user;
      
    } catch (error) {
      console.error('❌ Registration failed:', error)
      
      // Track client-side error
      clientErrorTracker.trackError(
        'Registration Error',
        `Registration failed for ${user?.primaryEmail}: ${error instanceof Error ? error.message : 'Unknown error'}`,
        error instanceof Error ? error.stack : undefined,
        {action: 'register' }
      )
      
      throw new Error(error instanceof Error ? error.message : 'Registration failed')
    }
  }

  async getCurrentUser(): Promise<CurrentUser | null> {
    try {
      console.log('🔍 Checking current user...')
      const user = await stackServerApp.getUser();

     
      
      console.log('✅ Current user verified:', user?.primaryEmail)
      return user
      
    } catch (error) {
      console.error('❌ Get current user error:', error)
      
      // Track client-side error
      clientErrorTracker.trackError(
        'Authentication Error',
        `Failed to get current user: ${error instanceof Error ? error.message : 'Unknown error'}`,
        error instanceof Error ? error.stack : undefined,
        { action: 'get_current_user' }
      )
      
      return null
    }
  }

  async logout(): Promise<void> {
    try {
      console.log('🚪 Logging out...')
      const user = await stackServerApp.getUser();
      await user?.signOut();

        console.log('✅ Logout successful')
    } catch (error) {
      console.error('❌ Logout error:', error)
      
      // Track client-side error
      clientErrorTracker.trackError(
        'Authentication Error',
        `Logout failed: ${error instanceof Error ? error.message : 'Unknown error'}`,
        error instanceof Error ? error.stack : undefined,
        { action: 'logout' }
      )
    } finally {
      console.log('✅ Session cleared')
    }
  }
}

export const authService = new AuthService()
