'use client'

import React, { Component, ErrorInfo, ReactNode } from 'react'
import { motion } from 'framer-motion'
import * as FiIcons from 'react-icons/fi'
import { clientErrorTracker } from '@/lib/clientErrorTracker'

const { FiAlertTriangle, FiRefreshCw, FiHome, FiSlash } = FiIcons

interface Props {
  children: ReactNode
  fallback?: ReactNode
  onError?: (error: Error, errorInfo: ErrorInfo) => void
  showDetails?: boolean
}

interface State {
  hasError: boolean
  error: Error | null
  errorInfo: ErrorInfo | null
  errorId: string | null
}

export default class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props)
    this.state = {
      hasError: false,
      error: null,
      errorInfo: null,
      errorId: null
    }
  }

  static getDerivedStateFromError(error: Error): State {
    return {
      hasError: true,
      error,
      errorInfo: null,
      errorId: null
    }
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    const errorId = clientErrorTracker.trackError(
      'React Error Boundary',
      error.message,
      error.stack,
      {
        componentStack: errorInfo.componentStack,
        errorBoundary: this.constructor.name
      },
      'ErrorBoundary',
      this.props
    )

    this.setState({
      error,
      errorInfo,
      errorId
    })

    // Dispatch custom event for global error tracking
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('react-error', {
        detail: {
          message: error.message,
          stack: error.stack,
          component: 'ErrorBoundary',
          props: this.props
        }
      }))
    }

    // Call custom error handler
    if (this.props.onError) {
      this.props.onError(error, errorInfo)
    }

    console.error('🚨 React Error Boundary caught an error:', {
      error,
      errorInfo,
      errorId
    })
  }

  handleRetry = () => {
    this.setState({
      hasError: false,
      error: null,
      errorInfo: null,
      errorId: null
    })
  }

  handleGoHome = () => {
    window.location.href = '/dashboard'
  }

  handleReportBug = () => {
    const { error, errorId } = this.state
    const bugReport = {
      errorId,
      message: error?.message,
      stack: error?.stack,
      url: window.location.href,
      userAgent: navigator.userAgent,
      timestamp: new Date().toISOString()
    }

    // In a real app, you'd send this to your bug reporting service
    console.log('🐛 Bug Report:', bugReport)
    
    // Copy to clipboard
    navigator.clipboard.writeText(JSON.stringify(bugReport, null, 2))
    alert('Bug report copied to clipboard!')
  }

  render() {
    if (this.state.hasError) {
      const { error, errorInfo, errorId } = this.state
      const { showDetails = false } = this.props

      // Custom fallback UI
      if (this.props.fallback) {
        return this.props.fallback
      }

      return (
        <div className="min-h-screen bg-secondary-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-2xl w-full bg-white rounded-xl shadow-lg border border-secondary-200 p-8"
          >
            <div className="text-center">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <FiAlertTriangle className="w-8 h-8 text-red-600" />
              </div>
              
              <h1 className="text-2xl font-bold text-secondary-900 mb-4">
                Oops! Something went wrong
              </h1>
              
              <p className="text-secondary-600 mb-6">
                We're sorry, but something unexpected happened. Our team has been notified and we're working to fix it.
              </p>

              {errorId && (
                <div className="bg-secondary-100 rounded-lg p-4 mb-6">
                  <p className="text-sm text-secondary-700">
                    <strong>Error ID:</strong> {errorId}
                  </p>
                  <p className="text-xs text-secondary-500 mt-1">
                    Please include this ID when contacting support.
                  </p>
                </div>
              )}

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button
                  onClick={this.handleRetry}
                  className="bg-primary-600 text-white px-6 py-3 rounded-lg hover:bg-primary-700 transition-colors flex items-center justify-center space-x-2"
                >
                  <FiRefreshCw className="w-4 h-4" />
                  <span>Try Again</span>
                </button>
                
                <button
                  onClick={this.handleGoHome}
                  className="bg-secondary-600 text-white px-6 py-3 rounded-lg hover:bg-secondary-700 transition-colors flex items-center justify-center space-x-2"
                >
                  <FiHome className="w-4 h-4" />
                  <span>Go Home</span>
                </button>
                
                <button
                  onClick={this.handleReportBug}
                  className="bg-orange-600 text-white px-6 py-3 rounded-lg hover:bg-orange-700 transition-colors flex items-center justify-center space-x-2"
                >
                  <FiSlash className="w-4 h-4" />
                  <span>Report Bug</span>
                </button>
              </div>

              {showDetails && error && (
                <details className="mt-8 text-left">
                  <summary className="cursor-pointer text-sm font-medium text-secondary-700 mb-4">
                    Technical Details (Click to expand)
                  </summary>
                  
                  <div className="bg-red-50 border border-red-200 rounded-lg p-4 space-y-4">
                    <div>
                      <h4 className="font-medium text-red-800 mb-2">Error Message:</h4>
                      <code className="text-sm text-red-700 bg-red-100 px-2 py-1 rounded">
                        {error.message}
                      </code>
                    </div>
                    
                    {error.stack && (
                      <div>
                        <h4 className="font-medium text-red-800 mb-2">Stack Trace:</h4>
                        <pre className="text-xs text-red-700 bg-red-100 p-3 rounded overflow-auto max-h-40">
                          {error.stack}
                        </pre>
                      </div>
                    )}
                    
                    {errorInfo && (
                      <div>
                        <h4 className="font-medium text-red-800 mb-2">Component Stack:</h4>
                        <pre className="text-xs text-red-700 bg-red-100 p-3 rounded overflow-auto max-h-40">
                          {errorInfo.componentStack}
                        </pre>
                      </div>
                    )}
                  </div>
                </details>
              )}
            </div>
          </motion.div>
        </div>
      )
    }

    return this.props.children
  }
}
