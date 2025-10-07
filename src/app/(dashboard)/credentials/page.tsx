'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import * as FiIcons from 'react-icons/fi'
import { credentialService } from '@/services/credentialService'
import { Credential } from '@/types'

const { FiPlus, FiSearch, FiEye, FiEyeOff, FiCopy } = FiIcons

export default function CredentialsPage() {
  const [credentials, setCredentials] = useState<Credential[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [showPasswords, setShowPasswords] = useState<{ [key: string]: boolean }>({})

  useEffect(() => {
    const loadCredentials = async () => {
      try {
        const credentialData = await credentialService.getCredentials()
        setCredentials(credentialData)
      } catch (error) {
        console.error('Error loading credentials:', error)
      } finally {
        setLoading(false)
      }
    }

    loadCredentials()
  }, [])

  const filteredCredentials = credentials.filter(credential =>
    credential.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    credential.type.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const togglePasswordVisibility = (id: string) => {
    setShowPasswords(prev => ({
      ...prev,
      [id]: !prev[id]
    }))
  }

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
    // You could add a toast notification here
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
          <h1 className="text-2xl font-bold text-secondary-900">Credentials</h1>
          <p className="text-secondary-600">Manage your stored credentials and API keys</p>
        </div>
        <button className="bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 transition-colors flex items-center space-x-2">
          <FiPlus className="w-4 h-4" />
          <span>Add Credential</span>
        </button>
      </motion.div>

      {/* Search */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="bg-white rounded-xl shadow-sm border border-secondary-200 p-6"
      >
        <div className="relative">
          <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-secondary-400 w-4 h-4" />
          <input
            type="text"
            placeholder="Search credentials..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-secondary-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
          />
        </div>
      </motion.div>

      {/* Credentials Grid */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {filteredCredentials.map((credential, index) => (
          <motion.div
            key={credential.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 * index }}
            className="bg-white rounded-xl shadow-sm border border-secondary-200 p-6 hover:shadow-md transition-shadow"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-secondary-900 mb-1">{credential.name}</h3>
                <p className="text-sm text-secondary-600 mb-2 capitalize">{credential.type}</p>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                  {credential.type}
                </span>
              </div>
            </div>

            <div className="space-y-3">
              {credential.username && (
                <div>
                  <label className="block text-xs font-medium text-secondary-600 mb-1">Username</label>
                  <div className="flex items-center space-x-2">
                    <input
                      type="text"
                      value={credential.username}
                      readOnly
                      className="flex-1 px-3 py-2 bg-secondary-50 border border-secondary-200 rounded-lg text-sm"
                    />
                    <button
                      onClick={() => copyToClipboard(credential.username!)}
                      className="p-2 text-secondary-400 hover:text-secondary-600"
                    >
                      <FiCopy className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}

              {credential.password && (
                <div>
                  <label className="block text-xs font-medium text-secondary-600 mb-1">Password</label>
                  <div className="flex items-center space-x-2">
                    <input
                      type={showPasswords[credential.id] ? 'text' : 'password'}
                      value={credential.password}
                      readOnly
                      className="flex-1 px-3 py-2 bg-secondary-50 border border-secondary-200 rounded-lg text-sm"
                    />
                    <button
                      onClick={() => togglePasswordVisibility(credential.id)}
                      className="p-2 text-secondary-400 hover:text-secondary-600"
                    >
                      {showPasswords[credential.id] ? (
                        <FiEyeOff className="w-4 h-4" />
                      ) : (
                        <FiEye className="w-4 h-4" />
                      )}
                    </button>
                    <button
                      onClick={() => copyToClipboard(credential.password!)}
                      className="p-2 text-secondary-400 hover:text-secondary-600"
                    >
                      <FiCopy className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}

              {credential.apiKey && (
                <div>
                  <label className="block text-xs font-medium text-secondary-600 mb-1">API Key</label>
                  <div className="flex items-center space-x-2">
                    <input
                      type={showPasswords[credential.id] ? 'text' : 'password'}
                      value={credential.apiKey}
                      readOnly
                      className="flex-1 px-3 py-2 bg-secondary-50 border border-secondary-200 rounded-lg text-sm"
                    />
                    <button
                      onClick={() => togglePasswordVisibility(credential.id)}
                      className="p-2 text-secondary-400 hover:text-secondary-600"
                    >
                      {showPasswords[credential.id] ? (
                        <FiEyeOff className="w-4 h-4" />
                      ) : (
                        <FiEye className="w-4 h-4" />
                      )}
                    </button>
                    <button
                      onClick={() => copyToClipboard(credential.apiKey!)}
                      className="p-2 text-secondary-400 hover:text-secondary-600"
                    >
                      <FiCopy className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}

              {credential.notes && (
                <div>
                  <label className="block text-xs font-medium text-secondary-600 mb-1">Notes</label>
                  <p className="text-sm text-secondary-700 bg-secondary-50 p-3 rounded-lg">
                    {credential.notes}
                  </p>
                </div>
              )}
            </div>

            <div className="mt-4 pt-4 border-t border-secondary-200">
              <div className="flex space-x-2">
                <button className="flex-1 bg-primary-50 text-primary-700 px-3 py-2 rounded-lg text-sm font-medium hover:bg-primary-100 transition-colors">
                  Edit
                </button>
                <button className="flex-1 bg-red-50 text-red-700 px-3 py-2 rounded-lg text-sm font-medium hover:bg-red-100 transition-colors">
                  Delete
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {filteredCredentials.length === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-12"
        >
          <div className="text-secondary-400 mb-4">
            <FiSearch className="w-12 h-12 mx-auto" />
          </div>
          <h3 className="text-lg font-medium text-secondary-900 mb-2">No credentials found</h3>
          <p className="text-secondary-600 mb-4">
            {searchTerm 
              ? 'Try adjusting your search criteria'
              : 'Get started by adding your first credential'
            }
          </p>
          {!searchTerm && (
            <button className="bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 transition-colors">
              Add Your First Credential
            </button>
          )}
        </motion.div>
      )}
    </div>
  )
}
