import { Credential, CredentialFormData } from '@/types'

class CredentialService {
  async getCredentials(): Promise<Credential[]> {
    try {
      const response = await fetch('/api/credentials', {
        credentials: 'include'
      })
      const data = await response.json()
      return data.data || []
    } catch (error) {
      console.error('Get credentials error:', error)
      throw error
    }
  }

  async getCredential(id: string): Promise<Credential> {
    try {
      const response = await fetch(`/api/credentials/${id}`, {
        credentials: 'include'
      })
      const data = await response.json()
      return data.data
    } catch (error) {
      console.error('Get credential error:', error)
      throw error
    }
  }

  async createCredential(credentialData: CredentialFormData): Promise<Credential> {
    try {
      const response = await fetch('/api/credentials', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(credentialData),
        credentials: 'include'
      })
      const data = await response.json()
      return data.data
    } catch (error) {
      console.error('Create credential error:', error)
      throw error
    }
  }

  async updateCredential(credentialId: string, updates: Partial<CredentialFormData>): Promise<Credential> {
    try {
      const response = await fetch(`/api/credentials/${credentialId}`, {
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
      console.error('Update credential error:', error)
      throw error
    }
  }

  async deleteCredential(credentialId: string): Promise<boolean> {
    try {
      await fetch(`/api/credentials/${credentialId}`, {
        method: 'DELETE',
        credentials: 'include'
      })
      return true
    } catch (error) {
      console.error('Delete credential error:', error)
      throw error
    }
  }
}

export const credentialService = new CredentialService()
