'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import * as FiIcons from 'react-icons/fi'
import { assetService } from '@/services/assetService'
import { Asset, AssetFormData } from '@/types'
import AddAssetModal from '@/components/Assets/AddAssetModal'

const { FiPlus, FiSearch, FiFilter, FiMoreVertical } = FiIcons

export default function AssetsPage() {
  const [assets, setAssets] = useState<Asset[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [filterType, setFilterType] = useState('all')
  const [showAddModal, setShowAddModal] = useState(false)

  useEffect(() => {
    const loadAssets = async () => {
      try {
        const assetData = await assetService.getAssets()
        setAssets(assetData)
      } catch (error) {
        console.error('Error loading assets:', error)
      } finally {
        setLoading(false)
      }
    }

    loadAssets()
  }, [])

  const handleAddAsset = async (assetData: AssetFormData) => {
    try {
      const newAsset = await assetService.createAsset(assetData)
      setAssets(prev => [...prev, newAsset])
    } catch (error) {
      console.error('Error creating asset:', error)
      throw error
    }
  }

  const filteredAssets = assets.filter(asset => {
    const matchesSearch = asset.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         asset.url.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesFilter = filterType === 'all' || asset.type === filterType
    return matchesSearch && matchesFilter
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'ACTIVE':
        return 'bg-green-100 text-green-800'
      case 'INACTIVE':
        return 'bg-gray-100 text-gray-800'
      case 'WARNING':
        return 'bg-yellow-100 text-yellow-800'
      case 'ERROR':
        return 'bg-red-100 text-red-800'
      case 'MAINTENANCE':
        return 'bg-blue-100 text-blue-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          className="w-8 h-8 border-2 border-primary-500 border-t-transparent rounded-full"
        />
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex justify-between items-center"
      >
        <div>
          <h1 className="text-2xl font-bold text-secondary-900">Assets</h1>
          <p className="text-secondary-600">Manage your internet assets and monitoring</p>
        </div>
        <button 
          onClick={() => setShowAddModal(true)}
          className="bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 transition-colors flex items-center space-x-2"
        >
          <FiPlus className="w-4 h-4" />
          <span>Add Asset</span>
        </button>
      </motion.div>

      {/* Filters */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="bg-white rounded-xl shadow-sm border border-secondary-200 p-6"
      >
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1 relative">
            <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-secondary-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Search assets..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-secondary-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
            />
          </div>
          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            className="px-4 py-2 border border-secondary-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
          >
            <option value="all">All Types</option>
            <option value="DOMAIN">Domain</option>
            <option value="WEBSITE">Website</option>
            <option value="API">API</option>
            <option value="WEBHOOK">Webhook</option>
            <option value="SAAS">SaaS</option>
            <option value="DATABASE">Database</option>
            <option value="SERVER">Server</option>
            <option value="CDN">CDN</option>
          </select>
        </div>
      </motion.div>

      {/* Assets Grid */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {filteredAssets.map((asset, index) => (
          <motion.div
            key={asset.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 * index }}
            className="bg-white rounded-xl shadow-sm border border-secondary-200 p-6 hover:shadow-md transition-shadow"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-secondary-900 mb-1">{asset.name}</h3>
                <p className="text-sm text-secondary-600 mb-2">{asset.url}</p>
                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(asset.status)}`}>
                  {asset.status}
                </span>
              </div>
              <button className="text-secondary-400 hover:text-secondary-600">
                <FiMoreVertical className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-secondary-600">Type:</span>
                <span className="text-secondary-900 capitalize">{asset.type.toLowerCase()}</span>
              </div>
              {asset.description && (
                <div className="flex justify-between text-sm">
                  <span className="text-secondary-600">Description:</span>
                  <span className="text-secondary-900 truncate ml-2">{asset.description}</span>
                </div>
              )}
              <div className="flex justify-between text-sm">
                <span className="text-secondary-600">Created:</span>
                <span className="text-secondary-900">
                  {new Date(asset.createdAt).toLocaleDateString()}
                </span>
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-secondary-200">
              <div className="flex space-x-2">
                <button className="flex-1 bg-primary-50 text-primary-700 px-3 py-2 rounded-lg text-sm font-medium hover:bg-primary-100 transition-colors">
                  View Details
                </button>
                <button className="flex-1 bg-secondary-50 text-secondary-700 px-3 py-2 rounded-lg text-sm font-medium hover:bg-secondary-100 transition-colors">
                  Edit
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* {filteredAssets.length === 0 && ( */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-12"
        >
          <div className="text-secondary-400 mb-4">
            <FiSearch className="w-12 h-12 mx-auto" />
          </div>
          <h3 className="text-lg font-medium text-secondary-900 mb-2">No assets found</h3>
          <p className="text-secondary-600 mb-4">
            {searchTerm || filterType !== 'all' 
              ? 'Try adjusting your search or filter criteria'
              : 'Get started by adding your first asset'
            }
          </p>
          {!searchTerm && filterType === 'all' && (
            <button 
              onClick={() => setShowAddModal(true)}
              className="bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 transition-colors"
            >
              Add Your First Asset
            </button>
          )}
        </motion.div>
      {/* )} */}

      {/* Add Asset Modal */}
      <AddAssetModal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        onAdd={handleAddAsset}
      />
    </div>
  )
}
