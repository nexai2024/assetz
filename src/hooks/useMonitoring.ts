'use client'

import { useState, useEffect, useCallback } from 'react'
import { errorLogger } from '@/lib/errorLogger'
import { clientErrorTracker } from '@/lib/clientErrorTracker'

interface MonitoringData {
  errorLogs: any[]
  apiCalls: any[]
  clientErrors: any[]
  metrics: any
  lastUpdate: Date
}

export function useMonitoring(refreshInterval = 30000) {
  const [data, setData] = useState<MonitoringData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const loadData = useCallback(async () => {
    try {
      setLoading(true)
      setError(null)

      const [errorLogs, apiCalls, clientErrors, metrics] = await Promise.all([
        errorLogger.getErrorLogs(50),
        errorLogger.getApiCalls(50),
        errorLogger.getClientErrors(50),
        Promise.resolve(errorLogger.getSystemMetrics())
      ])

      setData({
        errorLogs,
        apiCalls,
        clientErrors,
        metrics,
        lastUpdate: new Date()
      })
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load monitoring data')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    loadData()
    
    const interval = setInterval(loadData, refreshInterval)
    return () => clearInterval(interval)
  }, [loadData, refreshInterval])

  const refresh = useCallback(() => {
    loadData()
  }, [loadData])

  const resolveError = useCallback((errorId: string) => {
    errorLogger.resolveError(errorId, 'admin')
    loadData()
  }, [loadData])

  const resolveClientError = useCallback((errorId: string) => {
    errorLogger.resolveClientError(errorId)
    loadData()
  }, [loadData])

  return {
    data,
    loading,
    error,
    refresh,
    resolveError,
    resolveClientError
  }
}

export function useClientErrorTracking() {
  const [errors, setErrors] = useState<any[]>([])

  useEffect(() => {
    const loadErrors = () => {
      const clientErrors = clientErrorTracker.getClientErrors(20)
      setErrors(clientErrors)
    }

    loadErrors()
    const interval = setInterval(loadErrors, 10000) // Check every 10 seconds
    return () => clearInterval(interval)
  }, [])

  const trackUserAction = useCallback((action: string, component: string, metadata?: any) => {
    clientErrorTracker.trackUserAction(action, component, metadata)
  }, [])

  const trackPerformance = useCallback((metric: string, value: number, metadata?: any) => {
    clientErrorTracker.trackPerformance(metric, value, metadata)
  }, [])

  return {
    errors,
    trackUserAction,
    trackPerformance
  }
}
