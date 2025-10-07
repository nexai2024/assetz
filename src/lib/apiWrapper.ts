import { errorLogger } from './errorLogger'
import { ErrorContext } from '@/types/error'

interface ApiRequestOptions extends RequestInit {
  logRequest?: boolean
  logResponse?: boolean
  context?: ErrorContext
}

class ApiWrapper {
  private baseUrl: string

  constructor(baseUrl = '') {
    this.baseUrl = baseUrl
  }

  async request<T>(
    endpoint: string,
    options: ApiRequestOptions = {}
  ): Promise<T> {
    const {
      logRequest = true,
      logResponse = true,
      context,
      ...fetchOptions
    } = options

    const url = `${this.baseUrl}${endpoint}`
    const startTime = Date.now()

    // Prepare request context
    const requestContext: ErrorContext = {
      ...context,
      requestId: this.generateRequestId(),
      metadata: {
        ...context?.metadata,
        userAgent: typeof window !== 'undefined' ? window.navigator.userAgent : undefined,
        url: typeof window !== 'undefined' ? window.location.href : undefined
      }
    }

    try {
      // Log request if enabled
      if (logRequest) {
        console.log(`[API REQUEST] ${fetchOptions.method || 'GET'} ${endpoint}`, {
          headers: fetchOptions.headers,
          body: fetchOptions.body,
          context: requestContext
        })
      }

      const response = await fetch(url, {
        ...fetchOptions,
        headers: {
          'Content-Type': 'application/json',
          ...fetchOptions.headers,
        },
        credentials: 'include'
      })

      const responseTime = Date.now() - startTime
      const responseText = await response.text()
      let responseData: any

      try {
        responseData = JSON.parse(responseText)
      } catch {
        responseData = responseText
      }

      // Log API call
      errorLogger.logApiCall(
        fetchOptions.method || 'GET',
        url,
        endpoint,
        response.status,
        responseTime,
        this.getRequestHeaders(fetchOptions.headers),
        fetchOptions.body ? JSON.parse(fetchOptions.body as string) : undefined,
        responseData,
        response.ok ? undefined : `HTTP ${response.status}: ${response.statusText}`,
        requestContext
      )

      // Log response if enabled
      if (logResponse) {
        console.log(`[API RESPONSE] ${response.status} ${endpoint} (${responseTime}ms)`, {
          data: responseData,
          context: requestContext
        })
      }

      if (!response.ok) {
        const errorMessage = responseData?.error || responseData?.message || `HTTP ${response.status}: ${response.statusText}`
        
        // Log error
        errorLogger.logError(
          'error',
          'api',
          `API Error: ${errorMessage}`,
          new Error(errorMessage),
          {
            ...requestContext,
            action: 'api_request',
            metadata: {
              ...requestContext.metadata,
              statusCode: response.status,
              responseTime,
              endpoint
            }
          }
        )

        throw new Error(errorMessage)
      }

      return responseData

    } catch (error) {
      const responseTime = Date.now() - startTime
      const errorMessage = error instanceof Error ? error.message : 'Unknown error'

      // Log API call with error
      errorLogger.logApiCall(
        fetchOptions.method || 'GET',
        url,
        endpoint,
        0, // No status code for network errors
        responseTime,
        this.getRequestHeaders(fetchOptions.headers),
        fetchOptions.body ? JSON.parse(fetchOptions.body as string) : undefined,
        undefined,
        errorMessage,
        requestContext
      )

      // Log error
      errorLogger.logError(
        'error',
        'api',
        `API Request Failed: ${errorMessage}`,
        error instanceof Error ? error : new Error(errorMessage),
        {
          ...requestContext,
          action: 'api_request',
          metadata: {
            ...requestContext.metadata,
            responseTime,
            endpoint,
            error: errorMessage
          }
        }
      )

      throw error
    }
  }

  // Convenience methods
  async get<T>(endpoint: string, options?: ApiRequestOptions): Promise<T> {
    return this.request<T>(endpoint, { ...options, method: 'GET' })
  }

  async post<T>(endpoint: string, data?: any, options?: ApiRequestOptions): Promise<T> {
    return this.request<T>(endpoint, {
      ...options,
      method: 'POST',
      body: data ? JSON.stringify(data) : undefined
    })
  }

  async put<T>(endpoint: string, data?: any, options?: ApiRequestOptions): Promise<T> {
    return this.request<T>(endpoint, {
      ...options,
      method: 'PUT',
      body: data ? JSON.stringify(data) : undefined
    })
  }

  async delete<T>(endpoint: string, options?: ApiRequestOptions): Promise<T> {
    return this.request<T>(endpoint, { ...options, method: 'DELETE' })
  }

  private generateRequestId(): string {
    return `req_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
  }

  private getRequestHeaders(headers?: HeadersInit): Record<string, string> {
    if (!headers) return {}
    
    if (headers instanceof Headers) {
      const result: Record<string, string> = {}
      headers.forEach((value, key) => {
        result[key] = value
      })
      return result
    }
    
    return headers as Record<string, string>
  }
}

export const apiWrapper = new ApiWrapper()
