'use client'

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import { useAuth } from './AuthContext'
import { Tenant, Subscription } from '@/types'

interface TenantContextType {
  tenant: Tenant | null
  subscription: Subscription | null
  loading: boolean
  setTenant: (tenant: Tenant | null) => void
  setSubscription: (subscription: Subscription | null) => void
}

const TenantContext = createContext<TenantContextType | undefined>(undefined)

export const useTenant = () => {
  const context = useContext(TenantContext)
  if (!context) {
    throw new Error('useTenant must be used within a TenantProvider')
  }
  return context
}

export const TenantProvider = ({ children }: { children: ReactNode }) => {
  const { user } = useAuth()
  const [tenant, setTenant] = useState<Tenant | null>(null)
  const [subscription, setSubscription] = useState<Subscription | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadTenantData = async () => {
      if (user) {
        try {
          // Mock tenant data for now - you can replace with actual API calls
          const mockTenant: Tenant = {
            id: '1',
            name: 'Default Tenant',
            userId: user.id,
            createdAt: new Date(),
            updatedAt: new Date()
          }
          
          const mockSubscription: Subscription = {
            id: '1',
            tenantId: '1',
            plan: 'Pro',
            amount: 29.99,
            status: 'active',
            limits: {
              assets: 25,
              apiCalls: 1000,
              storage: 1
            },
            usage: {
              assets: 12,
              apiCalls: 234,
              storage: 0.5
            },
            createdAt: new Date(),
            updatedAt: new Date()
          }
          
          setTenant(mockTenant)
          setSubscription(mockSubscription)
        } catch (error) {
          console.error('Error loading tenant data:', error)
        }
      }
      setLoading(false)
    }

    loadTenantData()
  }, [user])

  const value: TenantContextType = {
    tenant,
    subscription,
    loading,
    setTenant,
    setSubscription
  }

  return (
    <TenantContext.Provider value={value}>
      {children}
    </TenantContext.Provider>
  )
}
