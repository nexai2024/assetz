'use client'

import { errorLogger } from './errorLogger'
import { ErrorContext } from '@/types/error'

class ClientErrorTracker {
  private isInitialized = false

  init() {
    if (this.isInitialized) return
    this.isInitialized = true

    // Global error handler
    window.addEventListener('error', (event) => {
      this.trackError('JavaScript Error', event.message, event.error?.stack, {
        filename: event.filename,
        lineno: event.lineno,
        colno: event.colno
      })
    })

    // Unhandled promise rejection handler
    window.addEventListener('unhandledrejection', (event) => {
      this.trackError('Unhandled Promise Rejection', event.reason?.message || 'Unknown promise rejection', event.reason?.stack)
    })

    // React error boundary handler (will be called from ErrorBoundary component)
    window.addEventListener('react-error', (event: any) => {
      this.trackError('React Error', event.detail.message, event.detail.stack, {
        component: event.detail.component,
        props: event.detail.props
      })
    })

    // Network error tracking
    this.trackNetworkErrors()

    console.log('🔍 Client error tracking initialized')
  }

  trackError(
    type: string,
    message: string,
    stack?: string,
    metadata?: Record<string, any>,
    component?: string,
    props?: any
  ): string {
    const context: ErrorContext = {
      component,
      action: 'client_error',
      metadata: {
        ...metadata,
        url: window.location.href,
        userAgent: window.navigator.userAgent,
        timestamp: new Date().toISOString()
      }
    }

    return errorLogger.logClientError(type, message, stack, component, props, context)
  }

  trackApiError(
    endpoint: string,
    method: string,
    statusCode: number,
    error: string,
    requestData?: any
  ): string {
    return this.trackError(
      'API Error',
      `${method} ${endpoint} failed with status ${statusCode}: ${error}`,
      undefined,
      {
        endpoint,
        method,
        statusCode,
        requestData
      }
    )
  }

  trackUserAction(
    action: string,
    component: string,
    metadata?: Record<string, any>
  ): void {
    console.log(`[USER ACTION] ${action} in ${component}`, metadata)
    
    // You can extend this to track user behavior patterns
    errorLogger.logError(
      'info',
      'client',
      `User Action: ${action}`,
      undefined,
      {
        component,
        action,
        metadata: {
          ...metadata,
          url: window.location.href,
          timestamp: new Date().toISOString()
        }
      }
    )
  }

  trackPerformance(
    metric: string,
    value: number,
    metadata?: Record<string, any>
  ): void {
    console.log(`[PERFORMANCE] ${metric}: ${value}ms`, metadata)
    
    errorLogger.logError(
      'info',
      'client',
      `Performance Metric: ${metric}`,
      undefined,
      {
        action: 'performance',
        metadata: {
          metric,
          value,
          ...metadata,
          url: window.location.href,
          timestamp: new Date().toISOString()
        }
      }
    )
  }

  private trackNetworkErrors(): void {
    // Override fetch to track network errors
    const originalFetch = window.fetch
    
    window.fetch = async (...args) => {
      const startTime = Date.now()
      const url = args[0] as string
      
      try {
        const response = await originalFetch(...args)
        const responseTime = Date.now() - startTime
        
        // Track slow requests
        if (responseTime > 5000) { // 5 seconds
          this.trackPerformance('slow_request', responseTime, { url })
        }
        
        return response
      } catch (error) {
        const responseTime = Date.now() - startTime
        
        this.trackError(
          'Network Error',
          `Failed to fetch ${url}: ${error instanceof Error ? error.message : 'Unknown error'}`,
          error instanceof Error ? error.stack : undefined,
          {
            url,
            responseTime,
            error: error instanceof Error ? error.message : 'Unknown error'
          }
        )
        
        throw error
      }
    }
  }

  // Get client errors for debugging
  getClientErrors(limit = 50) {
    return errorLogger.getClientErrors(limit)
  }

  // Clear resolved errors
  clearResolvedErrors(): void {
    // This would be implemented in the errorLogger
    console.log('🧹 Clearing resolved client errors')
  }
}

export const clientErrorTracker = new ClientErrorTracker()

// Auto-initialize when imported
if (typeof window !== 'undefined') {
  clientErrorTracker.init()
}
