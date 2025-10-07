import { Tenant, Subscription } from '@/types'

class TenantService {
  async getTenantByUserId(): Promise<Tenant> {
    try {
      const response = await fetch('/api/tenants/me', {
        credentials: 'include'
      })
      const data = await response.json()
      return data.data
    } catch (error) {
      console.error('Get tenant error:', error)
      throw error
    }
  }

  async getSubscription(): Promise<Subscription> {
    try {
      const response = await fetch('/api/subscriptions/me', {
        credentials: 'include'
      })
      const data = await response.json()
      return data.data
    } catch (error) {
      console.error('Get subscription error:', error)
      throw error
    }
  }

  async updateTenant(tenantId: string, updates: Partial<Tenant>): Promise<Tenant> {
    try {
      const response = await fetch(`/api/tenants/${tenantId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(updates),
        credentials: 'include'
      })
      const data = await response.json()
      return data.data
    } catch (error) {
      console.error('Update tenant error:', error)
      throw error
    }
  }
}

export const tenantService = new TenantService()
