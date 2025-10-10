'use client'

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import { User, AuthContextType } from '@/types'
import { CurrentUser, useStackApp, useUser } from "@stackframe/stack"

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)
  const stackApp = useStackApp()
  const stackUser = useUser()

  useEffect(() => {
    const initAuth = async () => {
      try {
        if (stackUser) {
          // Convert Stack user to our User type
          const convertedUser: User = {
            id: stackUser.id,
            tenant: stackUser.clientReadOnlyMetadata?.tenantId || '',
            displayName: stackUser.displayName || '',
            primaryEmail: stackUser.primaryEmail || '',
            role: stackUser.clientReadOnlyMetadata?.role || 'user',
            isActive: stackUser.clientReadOnlyMetadata?.isActive || true,
            createdAt: stackUser.clientReadOnlyMetadata?.createdAt || new Date(),
            updatedAt: stackUser.clientReadOnlyMetadata?.updatedAt || new Date(),
            tenantId: stackUser.clientReadOnlyMetadata?.tenantId || '',
          }
          setUser(convertedUser)
        } else {
          setUser(null)
        }
      } catch (error) {
        console.error('Auth initialization error:', error)
        setUser(null)
      } finally {
        setLoading(false)
      }
    }

    initAuth()
  }, [stackUser])

  const login = async (email: string, password: string) => {
    try {
      const result = await stackApp.signInWithCredential({ email, password })
      if (result.status === 'ok') {
        const currentUser = useUser()
        if (currentUser) {
          const convertedUser: User = {
            id: currentUser.id,
            tenant: currentUser.clientReadOnlyMetadata?.tenantId || '',
            displayName: currentUser.displayName || '',
            primaryEmail: currentUser.primaryEmail || '',
            primaryEmailVerified: currentUser.primaryEmailVerified ?? false,
            profileImageUrl: currentUser.profileImageUrl ?? '',
            signedUpAt: currentUser.signedUpAt ?? new Date(),
            clientMetadata: currentUser.clientMetadata ?? {},
            clientReadOnlyMetadata: currentUser.clientReadOnlyMetadata ?? {},
            lastSignInAt: currentUser.lastSignInAt ?? null,
            role: currentUser.clientReadOnlyMetadata?.role || 'user',
            isActive: currentUser.clientReadOnlyMetadata?.isActive || true,
            createdAt: currentUser.clientReadOnlyMetadata?.createdAt || new Date(),
            updatedAt: currentUser.clientReadOnlyMetadata?.updatedAt || new Date(),
            tenantId: currentUser.clientReadOnlyMetadata?.tenantId || '',
          }
          setUser(convertedUser)
          return { success: true, user: convertedUser }
        }
      }
      return { success: false, error: 'Login failed' }
    } catch (error) {
      return { success: false, error: error instanceof Error ? error.message : 'Login failed' }
    }
  }

  const register = async (email: string, password: string) => {
    try {
      const result = await stackApp.signUpWithCredential({ email, password })
      if (result.status === 'ok') {
        const currentUser = useUser()
        if (currentUser) {
          // Update user metadata
          await currentUser.update({
            clientMetadata: {
              createdAt: new Date().toISOString(),
              updatedAt: new Date().toISOString(),
              lastSignInAt: new Date().toISOString(),
              tenantId: "cmgcm9vk70000y9fqenxaz29q",
            },
          })
          
          const convertedUser: User = {
            id: currentUser.id,
            tenant: currentUser.clientReadOnlyMetadata?.tenantId || '',
            displayName: currentUser.displayName || '',
            primaryEmail: currentUser.primaryEmail || '',
            role: currentUser.clientReadOnlyMetadata?.role || 'user',
            isActive: currentUser.clientReadOnlyMetadata?.isActive || true,
            createdAt: currentUser.clientReadOnlyMetadata?.createdAt || new Date(),
            updatedAt: currentUser.clientReadOnlyMetadata?.updatedAt || new Date(),
            tenantId: currentUser.clientReadOnlyMetadata?.tenantId || '',
            lastSignInAt: currentUser.clientReadOnlyMetadata?.lastSignInAt || new Date(),
          }
          setUser(convertedUser)
          return { success: true, user: convertedUser }
        }
      }
      return { success: false, error: 'Registration failed' }
    } catch (error) {
      return { success: false, error: error instanceof Error ? error.message : 'Registration failed' }
    }
  }

  const logout = async () => {
    try {
      await stackApp.signOut()
      setUser(null)
    } catch (error) {
      console.error('Logout error:', error)
    }
  }

  const value: AuthContextType = {
    user,
    loading,
    login,
    register,
    logout
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}

export { AuthContext }