import { MonitoringConfig } from '@/types/error'

export const monitoringConfig: MonitoringConfig = {
  enableApiLogging: true,
  enableClientErrorTracking: true,
  enablePerformanceMonitoring: true,
  enableRealTimeAlerts: true,
  logRetentionDays: 30,
  alertThresholds: {
    errorRate: 5, // 5% error rate threshold
    responseTime: 5000, // 5 second response time threshold
    memoryUsage: 80 // 80% memory usage threshold
  }
}

// Environment-specific configurations
export const getMonitoringConfig = (): MonitoringConfig => {
  const isDevelopment = process.env.NODE_ENV === 'development'
  const isProduction = process.env.NODE_ENV === 'production'

  if (isDevelopment) {
    return {
      ...monitoringConfig,
      enableRealTimeAlerts: false, // Disable alerts in development
      logRetentionDays: 7 // Shorter retention in development
    }
  }

  if (isProduction) {
    return {
      ...monitoringConfig,
      enableRealTimeAlerts: true,
      logRetentionDays: 90, // Longer retention in production
      alertThresholds: {
        errorRate: 3, // Stricter thresholds in production
        responseTime: 3000,
        memoryUsage: 70
      }
    }
  }

  return monitoringConfig
}
