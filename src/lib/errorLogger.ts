import { ErrorLog, ErrorLevel, ErrorSource, ErrorContext, ApiCallLog, ClientError } from '@/types/error'

class ErrorLogger {
  private logs: ErrorLog[] = []
  private apiCalls: ApiCallLog[] = []
  private clientErrors: ClientError[] = []
  private maxLogs = 10000 // Keep last 10k logs in memory

  // Error Logging
  logError(
    level: ErrorLevel,
    source: ErrorSource,
    message: string,
    error?: Error,
    context?: ErrorContext
  ): string {
    const errorLog: ErrorLog = {
      id: this.generateId(),
      timestamp: new Date(),
      level,
      source,
      message,
      stack: error?.stack,
      context: context || {},
      resolved: false,
      tags: this.generateTags(level, source, context)
    }

    this.logs.unshift(errorLog)
    this.trimLogs()

    // Send to external service in production
    if (process.env.NODE_ENV === 'production') {
      this.sendToExternalService(errorLog)
    }

    console.error(`[${level.toUpperCase()}] ${source}: ${message}`, {
      error,
      context,
      id: errorLog.id
    })

    return errorLog.id
  }

  // API Call Logging
  logApiCall(
    method: string,
    url: string,
    endpoint: string,
    statusCode: number,
    responseTime: number,
    requestHeaders: Record<string, string>,
    requestBody?: any,
    responseBody?: any,
    error?: string,
    context?: ErrorContext
  ): string {
    const apiCall: ApiCallLog = {
      id: this.generateId(),
      timestamp: new Date(),
      method,
      url,
      endpoint,
      statusCode,
      responseTime,
      requestHeaders,
      requestBody,
      responseBody,
      error,
      userId: context?.userId,
      tenantId: context?.tenantId,
      sessionId: context?.sessionId,
      ipAddress: context?.metadata?.ipAddress,
      userAgent: context?.metadata?.userAgent,
      tags: this.generateApiTags(method, statusCode, endpoint)
    }

    this.apiCalls.unshift(apiCall)
    this.trimApiCalls()

    console.log(`[API] ${method} ${endpoint} - ${statusCode} (${responseTime}ms)`, {
      requestBody,
      responseBody,
      error,
      id: apiCall.id
    })

    return apiCall.id
  }

  // Client Error Logging
  logClientError(
    type: string,
    message: string,
    stack?: string,
    component?: string,
    props?: any,
    context?: ErrorContext
  ): string {
    const clientError: ClientError = {
      id: this.generateId(),
      timestamp: new Date(),
      type,
      message,
      stack,
      component,
      props,
      userId: context?.userId,
      tenantId: context?.tenantId,
      sessionId: context?.sessionId,
      url: typeof window !== 'undefined' ? window.location.href : '',
      userAgent: typeof window !== 'undefined' ? window.navigator.userAgent : '',
      resolved: false,
      tags: this.generateClientErrorTags(type, component)
    }

    this.clientErrors.unshift(clientError)
    this.trimClientErrors()

    console.error(`[CLIENT ERROR] ${type}: ${message}`, {
      component,
      props,
      stack,
      id: clientError.id
    })

    return clientError.id
  }

  // Get logs for admin dashboard
  getErrorLogs(limit = 100, filters?: {
    level?: ErrorLevel
    source?: ErrorSource
    userId?: string
    tenantId?: string
    resolved?: boolean
    startDate?: Date
    endDate?: Date
  }): ErrorLog[] {
    let filteredLogs = [...this.logs]

    if (filters) {
      if (filters.level) {
        filteredLogs = filteredLogs.filter(log => log.level === filters.level)
      }
      if (filters.source) {
        filteredLogs = filteredLogs.filter(log => log.source === filters.source)
      }
      if (filters.userId) {
        filteredLogs = filteredLogs.filter(log => log.context.userId === filters.userId)
      }
      if (filters.tenantId) {
        filteredLogs = filteredLogs.filter(log => log.context.tenantId === filters.tenantId)
      }
      if (filters.resolved !== undefined) {
        filteredLogs = filteredLogs.filter(log => log.resolved === filters.resolved)
      }
      if (filters.startDate) {
        filteredLogs = filteredLogs.filter(log => log.timestamp >= filters.startDate!)
      }
      if (filters.endDate) {
        filteredLogs = filteredLogs.filter(log => log.timestamp <= filters.endDate!)
      }
    }

    return filteredLogs.slice(0, limit)
  }

  getApiCalls(limit = 100, filters?: {
    method?: string
    statusCode?: number
    userId?: string
    tenantId?: string
    startDate?: Date
    endDate?: Date
  }): ApiCallLog[] {
    let filteredCalls = [...this.apiCalls]

    if (filters) {
      if (filters.method) {
        filteredCalls = filteredCalls.filter(call => call.method === filters.method)
      }
      if (filters.statusCode) {
        filteredCalls = filteredCalls.filter(call => call.statusCode === filters.statusCode)
      }
      if (filters.userId) {
        filteredCalls = filteredCalls.filter(call => call.userId === filters.userId)
      }
      if (filters.tenantId) {
        filteredCalls = filteredCalls.filter(call => call.tenantId === filters.tenantId)
      }
      if (filters.startDate) {
        filteredCalls = filteredCalls.filter(call => call.timestamp >= filters.startDate!)
      }
      if (filters.endDate) {
        filteredCalls = filteredCalls.filter(call => call.timestamp <= filters.endDate!)
      }
    }

    return filteredCalls.slice(0, limit)
  }

  getClientErrors(limit = 100, filters?: {
    type?: string
    component?: string
    userId?: string
    tenantId?: string
    resolved?: boolean
    startDate?: Date
    endDate?: Date
  }): ClientError[] {
    let filteredErrors = [...this.clientErrors]

    if (filters) {
      if (filters.type) {
        filteredErrors = filteredErrors.filter(error => error.type === filters.type)
      }
      if (filters.component) {
        filteredErrors = filteredErrors.filter(error => error.component === filters.component)
      }
      if (filters.userId) {
        filteredErrors = filteredErrors.filter(error => error.userId === filters.userId)
      }
      if (filters.tenantId) {
        filteredErrors = filteredErrors.filter(error => error.tenantId === filters.tenantId)
      }
      if (filters.resolved !== undefined) {
        filteredErrors = filteredErrors.filter(error => error.resolved === filters.resolved)
      }
      if (filters.startDate) {
        filteredErrors = filteredErrors.filter(error => error.timestamp >= filters.startDate!)
      }
      if (filters.endDate) {
        filteredErrors = filteredErrors.filter(error => error.timestamp <= filters.endDate!)
      }
    }

    return filteredErrors.slice(0, limit)
  }

  // Mark errors as resolved
  resolveError(errorId: string, resolvedBy: string): boolean {
    const error = this.logs.find(log => log.id === errorId)
    if (error) {
      error.resolved = true
      error.resolvedAt = new Date()
      error.resolvedBy = resolvedBy
      return true
    }
    return false
  }

  resolveClientError(errorId: string): boolean {
    const error = this.clientErrors.find(err => err.id === errorId)
    if (error) {
      error.resolved = true
      return true
    }
    return false
  }

  // Get system metrics
  getSystemMetrics(): {
    totalErrors: number
    errorRate: number
    averageResponseTime: number
    totalApiCalls: number
    successRate: number
    activeErrors: number
  } {
    const now = new Date()
    const oneHourAgo = new Date(now.getTime() - 60 * 60 * 1000)

    const recentErrors = this.logs.filter(log => log.timestamp >= oneHourAgo)
    const recentApiCalls = this.apiCalls.filter(call => call.timestamp >= oneHourAgo)
    const activeErrors = this.logs.filter(log => !log.resolved)

    return {
      totalErrors: this.logs.length,
      errorRate: recentErrors.length / Math.max(recentApiCalls.length, 1) * 100,
      averageResponseTime: recentApiCalls.reduce((sum, call) => sum + call.responseTime, 0) / Math.max(recentApiCalls.length, 1),
      totalApiCalls: this.apiCalls.length,
      successRate: recentApiCalls.filter(call => call.statusCode < 400).length / Math.max(recentApiCalls.length, 1) * 100,
      activeErrors: activeErrors.length
    }
  }

  private generateId(): string {
    return `log_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
  }

  private generateTags(level: ErrorLevel, source: ErrorSource, context?: ErrorContext): string[] {
    const tags = [level, source]
    if (context?.component) tags.push(`component:${context.component}`)
    if (context?.action) tags.push(`action:${context.action}`)
    return tags
  }

  private generateApiTags(method: string, statusCode: number, endpoint: string): string[] {
    const tags = [method.toLowerCase(), `status:${statusCode}`]
    if (endpoint.includes('/auth/')) tags.push('auth')
    if (endpoint.includes('/assets/')) tags.push('assets')
    if (endpoint.includes('/credentials/')) tags.push('credentials')
    return tags
  }

  private generateClientErrorTags(type: string, component?: string): string[] {
    const tags = [type]
    if (component) tags.push(`component:${component}`)
    return tags
  }

  private trimLogs(): void {
    if (this.logs.length > this.maxLogs) {
      this.logs = this.logs.slice(0, this.maxLogs)
    }
  }

  private trimApiCalls(): void {
    if (this.apiCalls.length > this.maxLogs) {
      this.apiCalls = this.apiCalls.slice(0, this.maxLogs)
    }
  }

  private trimClientErrors(): void {
    if (this.clientErrors.length > this.maxLogs) {
      this.clientErrors = this.clientErrors.slice(0, this.maxLogs)
    }
  }

  private async sendToExternalService(errorLog: ErrorLog): Promise<void> {
    // In production, send to external monitoring service
    // Examples: Sentry, LogRocket, DataDog, etc.
    try {
      // await externalService.send(errorLog)
    } catch (error) {
      console.error('Failed to send error to external service:', error)
    }
  }
}

export const errorLogger = new ErrorLogger()
