'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import * as FiIcons from 'react-icons/fi'
import { errorLogger } from '@/lib/errorLogger'
import { ErrorLog, ApiCallLog, ClientError } from '@/types/error'

const { FiAlertTriangle, FiActivity, FiMonitor, FiRefreshCw, FiFilter, FiSearch, FiEye, FiX } = FiIcons

export default function AdminDebugPage() {
  const [activeTab, setActiveTab] = useState<'errors' | 'api' | 'client' | 'metrics'>('errors')
  const [errorLogs, setErrorLogs] = useState<ErrorLog[]>([])
  const [apiCalls, setApiCalls] = useState<ApiCallLog[]>([])
  const [clientErrors, setClientErrors] = useState<ClientError[]>([])
  const [metrics, setMetrics] = useState<any>(null)
  const [filters, setFilters] = useState({
    level: '',
    source: '',
    resolved: '',
    timeRange: '1h'
  })
  const [loading, setLoading] = useState(false)
  const [selectedError, setSelectedError] = useState<ErrorLog | null>(null)

  useEffect(() => {
    loadData()
    const interval = setInterval(loadData, 30000) // Refresh every 30 seconds
    return () => clearInterval(interval)
  }, [filters])

  const loadData = async () => {
    setLoading(true)
    try {
      const [errors, calls, clientErrs, systemMetrics] = await Promise.all([
        errorLogger.getErrorLogs(100, {
          level: filters.level as any,
          source: filters.source as any,
          resolved: filters.resolved === 'true' ? true : filters.resolved === 'false' ? false : undefined
        }),
        errorLogger.getApiCalls(100),
        errorLogger.getClientErrors(100),
        Promise.resolve(errorLogger.getSystemMetrics())
      ])
      
      setErrorLogs(errors)
      setApiCalls(calls)
      setClientErrors(clientErrs)
      setMetrics(systemMetrics)
    } catch (error) {
      console.error('Failed to load debug data:', error)
    } finally {
      setLoading(false)
    }
  }

  const resolveError = (errorId: string) => {
    errorLogger.resolveError(errorId, 'admin')
    loadData()
  }

  const getStatusColor = (statusCode: number) => {
    if (statusCode >= 500) return 'text-red-600 bg-red-100'
    if (statusCode >= 400) return 'text-yellow-600 bg-yellow-100'
    if (statusCode >= 300) return 'text-blue-600 bg-blue-100'
    return 'text-green-600 bg-green-100'
  }

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'fatal': return 'text-red-600 bg-red-100'
      case 'error': return 'text-red-600 bg-red-100'
      case 'warn': return 'text-yellow-600 bg-yellow-100'
      case 'info': return 'text-blue-600 bg-blue-100'
      case 'debug': return 'text-gray-600 bg-gray-100'
      default: return 'text-gray-600 bg-gray-100'
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-secondary-900">Debug Dashboard</h1>
          <p className="text-secondary-600">Real-time monitoring and error tracking</p>
        </div>
        <button
          onClick={loadData}
          disabled={loading}
          className="bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 transition-colors flex items-center space-x-2 disabled:opacity-50"
        >
          <FiRefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
          <span>Refresh</span>
        </button>
      </div>

      {/* Metrics Overview */}
      {metrics && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          <div className="bg-white rounded-xl shadow-sm border border-secondary-200 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-secondary-600">Total Errors</p>
                <p className="text-2xl font-bold text-secondary-900">{metrics.totalErrors}</p>
              </div>
              <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
                <FiAlertTriangle className="w-6 h-6 text-red-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-secondary-200 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-secondary-600">Error Rate</p>
                <p className="text-2xl font-bold text-secondary-900">{metrics.errorRate.toFixed(2)}%</p>
              </div>
              <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                <FiActivity className="w-6 h-6 text-yellow-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-secondary-200 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-secondary-600">Avg Response Time</p>
                <p className="text-2xl font-bold text-secondary-900">{metrics.averageResponseTime.toFixed(0)}ms</p>
              </div>
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <FiMonitor className="w-6 h-6 text-blue-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-secondary-200 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-secondary-600">Success Rate</p>
                <p className="text-2xl font-bold text-secondary-900">{metrics.successRate.toFixed(1)}%</p>
              </div>
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <FiActivity className="w-6 h-6 text-green-600" />
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {/* Tabs */}
      <div className="bg-white rounded-xl shadow-sm border border-secondary-200">
        <div className="border-b border-secondary-200">
          <nav className="flex space-x-8 px-6">
            {[
              { id: 'errors', label: 'Errors', count: errorLogs.length },
              { id: 'api', label: 'API Calls', count: apiCalls.length },
              { id: 'client', label: 'Client Errors', count: clientErrors.length },
              { id: 'metrics', label: 'Metrics', count: 0 }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`py-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === tab.id
                    ? 'border-primary-500 text-primary-600'
                    : 'border-transparent text-secondary-500 hover:text-secondary-700 hover:border-secondary-300'
                }`}
              >
                {tab.label} {tab.count > 0 && (
                  <span className="ml-2 bg-secondary-100 text-secondary-600 py-0.5 px-2 rounded-full text-xs">
                    {tab.count}
                  </span>
                )}
              </button>
            ))}
          </nav>
        </div>

        {/* Filters */}
        <div className="p-6 border-b border-secondary-200">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <select
              value={filters.level}
              onChange={(e) => setFilters({ ...filters, level: e.target.value })}
              className="px-3 py-2 border border-secondary-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
            >
              <option value="">All Levels</option>
              <option value="debug">Debug</option>
              <option value="info">Info</option>
              <option value="warn">Warning</option>
              <option value="error">Error</option>
              <option value="fatal">Fatal</option>
            </select>

            <select
              value={filters.source}
              onChange={(e) => setFilters({ ...filters, source: e.target.value })}
              className="px-3 py-2 border border-secondary-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
            >
              <option value="">All Sources</option>
              <option value="api">API</option>
              <option value="client">Client</option>
              <option value="database">Database</option>
              <option value="external">External</option>
              <option value="system">System</option>
            </select>

            <select
              value={filters.resolved}
              onChange={(e) => setFilters({ ...filters, resolved: e.target.value })}
              className="px-3 py-2 border border-secondary-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
            >
              <option value="">All Status</option>
              <option value="false">Unresolved</option>
              <option value="true">Resolved</option>
            </select>

            <select
              value={filters.timeRange}
              onChange={(e) => setFilters({ ...filters, timeRange: e.target.value })}
              className="px-3 py-2 border border-secondary-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
            >
              <option value="1h">Last Hour</option>
              <option value="24h">Last 24 Hours</option>
              <option value="7d">Last 7 Days</option>
              <option value="30d">Last 30 Days</option>
            </select>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          {activeTab === 'errors' && (
            <div className="space-y-4">
              {errorLogs.map((log) => (
                <motion.div
                  key={log.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="border border-secondary-200 rounded-lg p-4 hover:shadow-md transition-shadow"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getLevelColor(log.level)}`}>
                          {log.level.toUpperCase()}
                        </span>
                        <span className="px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-600">
                          {log.source}
                        </span>
                        {log.resolved && (
                          <span className="px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-600">
                            RESOLVED
                          </span>
                        )}
                        <span className="text-xs text-secondary-500">
                          {new Date(log.timestamp).toLocaleString()}
                        </span>
                      </div>
                      
                      <p className="text-sm font-medium text-secondary-900 mb-1">{log.message}</p>
                      
                      {log.context.component && (
                        <p className="text-xs text-secondary-600">
                          Component: {log.context.component}
                        </p>
                      )}
                      
                      {log.tags.length > 0 && (
                        <div className="flex flex-wrap gap-1 mt-2">
                          {log.tags.map((tag, index) => (
                            <span key={index} className="px-2 py-1 bg-secondary-100 text-secondary-600 text-xs rounded">
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => setSelectedError(log)}
                        className="p-2 text-secondary-400 hover:text-secondary-600"
                      >
                        <FiEye className="w-4 h-4" />
                      </button>
                      
                      {!log.resolved && (
                        <button
                          onClick={() => resolveError(log.id)}
                          className="p-2 text-green-400 hover:text-green-600"
                        >
                          <FiX className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}

          {activeTab === 'api' && (
            <div className="space-y-4">
              {apiCalls.map((call) => (
                <motion.div
                  key={call.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="border border-secondary-200 rounded-lg p-4 hover:shadow-md transition-shadow"
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center space-x-3">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(call.statusCode)}`}>
                        {call.statusCode}
                      </span>
                      <span className="font-medium text-secondary-900">
                        {call.method} {call.endpoint}
                      </span>
                      <span className="text-sm text-secondary-600">
                        {call.responseTime}ms
                      </span>
                    </div>
                    <span className="text-xs text-secondary-500">
                      {new Date(call.timestamp).toLocaleString()}
                    </span>
                  </div>
                  
                  {call.error && (
                    <p className="text-sm text-red-600 mb-2">{call.error}</p>
                  )}
                  
                  {call.tags.length > 0 && (
                    <div className="flex flex-wrap gap-1">
                      {call.tags.map((tag, index) => (
                        <span key={index} className="px-2 py-1 bg-secondary-100 text-secondary-600 text-xs rounded">
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          )}

          {activeTab === 'client' && (
            <div className="space-y-4">
              {clientErrors.map((error) => (
                <motion.div
                  key={error.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="border border-secondary-200 rounded-lg p-4 hover:shadow-md transition-shadow"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <span className="px-2 py-1 rounded-full text-xs font-medium bg-red-100 text-red-600">
                          {error.type}
                        </span>
                        {error.component && (
                          <span className="px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-600">
                            {error.component}
                          </span>
                        )}
                        {error.resolved && (
                          <span className="px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-600">
                            RESOLVED
                          </span>
                        )}
                        <span className="text-xs text-secondary-500">
                          {new Date(error.timestamp).toLocaleString()}
                        </span>
                      </div>
                      
                      <p className="text-sm font-medium text-secondary-900 mb-1">{error.message}</p>
                      <p className="text-xs text-secondary-600">{error.url}</p>
                      
                      {error.tags.length > 0 && (
                        <div className="flex flex-wrap gap-1 mt-2">
                          {error.tags.map((tag, index) => (
                            <span key={index} className="px-2 py-1 bg-secondary-100 text-secondary-600 text-xs rounded">
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}

          {activeTab === 'metrics' && metrics && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-secondary-50 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-secondary-900 mb-4">System Health</h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-sm text-secondary-600">Total Errors:</span>
                    <span className="text-sm font-medium text-secondary-900">{metrics.totalErrors}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-secondary-600">Active Errors:</span>
                    <span className="text-sm font-medium text-secondary-900">{metrics.activeErrors}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-secondary-600">Error Rate:</span>
                    <span className="text-sm font-medium text-secondary-900">{metrics.errorRate.toFixed(2)}%</span>
                  </div>
                </div>
              </div>

              <div className="bg-secondary-50 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-secondary-900 mb-4">Performance</h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-sm text-secondary-600">Total API Calls:</span>
                    <span className="text-sm font-medium text-secondary-900">{metrics.totalApiCalls}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-secondary-600">Success Rate:</span>
                    <span className="text-sm font-medium text-secondary-900">{metrics.successRate.toFixed(1)}%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-secondary-600">Avg Response Time:</span>
                    <span className="text-sm font-medium text-secondary-900">{metrics.averageResponseTime.toFixed(0)}ms</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Error Detail Modal */}
      {selectedError && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-xl shadow-xl max-w-4xl w-full max-h-[90vh] overflow-hidden"
          >
            <div className="p-6 border-b border-secondary-200">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-secondary-900">Error Details</h3>
                <button
                  onClick={() => setSelectedError(null)}
                  className="text-secondary-400 hover:text-secondary-600"
                >
                  <FiX className="w-6 h-6" />
                </button>
              </div>
            </div>
            
            <div className="p-6 overflow-y-auto max-h-[70vh]">
              <div className="space-y-4">
                <div>
                  <h4 className="font-medium text-secondary-900 mb-2">Message:</h4>
                  <p className="text-sm text-secondary-700 bg-secondary-50 p-3 rounded-lg">
                    {selectedError.message}
                  </p>
                </div>
                
                {selectedError.stack && (
                  <div>
                    <h4 className="font-medium text-secondary-900 mb-2">Stack Trace:</h4>
                    <pre className="text-xs text-secondary-700 bg-secondary-50 p-3 rounded-lg overflow-auto max-h-40">
                      {selectedError.stack}
                    </pre>
                  </div>
                )}
                
                <div>
                  <h4 className="font-medium text-secondary-900 mb-2">Context:</h4>
                  <pre className="text-xs text-secondary-700 bg-secondary-50 p-3 rounded-lg overflow-auto">
                    {JSON.stringify(selectedError.context, null, 2)}
                  </pre>
                </div>
                
                <div>
                  <h4 className="font-medium text-secondary-900 mb-2">Tags:</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedError.tags.map((tag, index) => (
                      <span key={index} className="px-2 py-1 bg-primary-100 text-primary-600 text-xs rounded">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  )
}
