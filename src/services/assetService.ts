import type { Asset, AssetFormData } from '@/types';

class AssetService {
  async getAssets(): Promise<Asset[]> {
    try {
      const response = await fetch('/api/assets', {
        credentials: 'include'
      })
      const data = await response.json()
      return data.data || []
    } catch (error) {
      console.error('Get assets error:', error)
      throw error
    }
  }

  async getAsset(id: string): Promise<Asset> {
    try {
      const response = await fetch(`/api/assets/${id}`, {
        credentials: 'include'
      })
      const data = await response.json()
      return data.data
    } catch (error) {
      console.error('Get asset error:', error)
      throw error
    }
  }

  async createAsset(assetData: AssetFormData): Promise<Asset> {
    try {
      const response = await fetch('/api/assets', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(assetData),
        credentials: 'include'
      })
      const data = await response.json()
      return data.data
    } catch (error) {
      console.error('Create asset error:', error)
      throw error
    }
  }

  async updateAsset(assetId: string, updates: Partial<AssetFormData>): Promise<Asset> {
    try {
      const response = await fetch(`/api/assets/${assetId}`, {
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
      console.error('Update asset error:', error)
      throw error
    }
  }

  async deleteAsset(assetId: string): Promise<boolean> {
    try {
      await fetch(`/api/assets/${assetId}`, {
        method: 'DELETE',
        credentials: 'include'
      })
      return true
    } catch (error) {
      console.error('Delete asset error:', error)
      throw error
    }
  }

  async linkAssets(sourceId: string, targetId: string, type = 'RELATED'): Promise<any> {
    try {
      const response = await fetch(`/api/assets/${sourceId}/link`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ targetAssetId: targetId, type }),
        credentials: 'include'
      })
      const data = await response.json()
      return data.data
    } catch (error) {
      console.error('Link assets error:', error)
      throw error
    }
  }

  async unlinkAssets(sourceId: string, targetId: string): Promise<boolean> {
    try {
      await fetch(`/api/assets/${sourceId}/link/${targetId}`, {
        method: 'DELETE',
        credentials: 'include'
      })
      return true
    } catch (error) {
      console.error('Unlink assets error:', error)
      throw error
    }
  }

  async getLinkedAssets(assetId: string): Promise<Asset[]> {
    try {
      const response = await fetch(`/api/assets/${assetId}/links`, {
        credentials: 'include'
      })
      const data = await response.json()
      return data.data || []
    } catch (error) {
      console.error('Get linked assets error:', error)
      throw error
    }
  }

  // Monitoring methods
  async getMonitoringData(timeRange = '24h'): Promise<any> {
    try {
      const response = await fetch(`/api/monitoring/overview?timeRange=${timeRange}`, {
        credentials: 'include'
      })
      const data = await response.json()
      return data.data
    } catch (error) {
      console.error('Get monitoring data error:', error)
      throw error
    }
  }

  async getAssetHealth(assetId: string, timeRange = '24h'): Promise<any[]> {
    try {
      const response = await fetch(`/api/monitoring/assets/${assetId}/health?timeRange=${timeRange}`, {
        credentials: 'include'
      })
      const data = await response.json()
      return data.data || []
    } catch (error) {
      console.error('Get asset health error:', error)
      throw error
    }
  }

  async performHealthCheck(assetId: string): Promise<any> {
    try {
      const response = await fetch(`/api/monitoring/assets/${assetId}/check`, {
        method: 'POST',
        credentials: 'include'
      })
      const data = await response.json()
      return data.data
    } catch (error) {
      console.error('Perform health check error:', error)
      throw error
    }
  }

  async bulkHealthCheck(): Promise<any> {
    try {
      const response = await fetch('/api/monitoring/check-all', {
        method: 'POST',
        credentials: 'include'
      })
      const data = await response.json()
      return data.data
    } catch (error) {
      console.error('Bulk health check error:', error)
      throw error
    }
  }

  async getMonitoringConfig(assetId: string): Promise<any> {
    try {
      const response = await fetch(`/api/monitoring/assets/${assetId}/config`, {
        credentials: 'include'
      })
      const data = await response.json()
      return data.data
    } catch (error) {
      console.error('Get monitoring config error:', error)
      throw error
    }
  }

  async updateMonitoringConfig(assetId: string, config: any): Promise<any> {
    try {
      const response = await fetch(`/api/monitoring/assets/${assetId}/config`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(config),
        credentials: 'include'
      })
      const data = await response.json()
      return data.data
    } catch (error) {
      console.error('Update monitoring config error:', error)
      throw error
    }
  }
}

export const assetService = new AssetService()
