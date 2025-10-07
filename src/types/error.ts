// Error Types and Interfaces
export interface ErrorLog {
  id: string
  timestamp: Date
  level: ErrorLevel
  source: ErrorSource
  message: string
  stack?: string
  context: ErrorContext
  userId?: string
  tenantId?: string
  sessionId?: string
  userAgent?: string
  ipAddress?: string
  resolved: boolean
  resolvedAt?: Date
  resolvedBy?: string
  tags: string[]
}

export interface ApiCallLog {
  id: string
  timestamp: Date
  method: string
  url: string
  endpoint: string
  statusCode: number
  responseTime: number
  requestHeaders: Record<string, string>
  requestBody?: any
  responseBody?: any
  userId?: string
  tenantId?: string
  sessionId?: string
  ipAddress?: string
  userAgent?: string
  error?: string
  tags: string[]
}

export interface ClientError {
  id: string
  timestamp: Date
  type: string
  message: string
  stack?: string
  component?: string
  props?: any
  userId?: string
  tenantId?: string
  sessionId?: string
  url: string
  userAgent: string
  resolved: boolean
  tags: string[]
}

export interface SystemHealth {
  timestamp: Date
  status: 'healthy' | 'degraded' | 'unhealthy'
  metrics: {
    apiResponseTime: number
    errorRate: number
    activeUsers: number
    memoryUsage: number
    cpuUsage: number
  }
  alerts: HealthAlert[]
}

export interface HealthAlert {
  id: string
  type: AlertType
  severity: AlertSeverity
  message: string
  timestamp: Date
  resolved: boolean
  resolvedAt?: Date
}

export type ErrorLevel = 'debug' | 'info' | 'warn' | 'error' | 'fatal'
export type ErrorSource = 'api' | 'client' | 'database' | 'external' | 'system'
export type AlertType = 'performance' | 'error_rate' | 'response_time' | 'memory' | 'database'
export type AlertSeverity = 'low' | 'medium' | 'high' | 'critical'

export interface ErrorContext {
  component?: string
  action?: string
  userId?: string
  tenantId?: string
  sessionId?: string
  requestId?: string
  metadata?: Record<string, any>
}

export interface MonitoringConfig {
  enableApiLogging: boolean
  enableClientErrorTracking: boolean
  enablePerformanceMonitoring: boolean
  enableRealTimeAlerts: boolean
  logRetentionDays: number
  alertThresholds: {
    errorRate: number
    responseTime: number
    memoryUsage: number
  }
}
