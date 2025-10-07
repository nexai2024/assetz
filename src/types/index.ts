import { CurrentUser } from "@stackframe/stack";
// User and Authentication Types
export interface User extends CurrentUser {
  id: string
  role: 'USER' | 'ADMIN' | 'SUPER_ADMIN'
  lastSignInAt: Date
  isActive: boolean
  createdAt: Date
  updatedAt: Date
  tenantId: string
  tenant: Tenant
}

export interface Tenant {
  id: string
  name: string
  domain?: string
  status: 'ACTIVE' | 'SUSPENDED' | 'INACTIVE'
  settings: Record<string, any>
  createdAt: Date
  updatedAt: Date
}

// Asset Management Types
export interface Asset {
  id: string
  name: string
  type: 'DOMAIN' | 'WEBSITE' | 'SUBDOMAIN' | 'API' | 'WEBHOOK' | 'SAAS' | 'DATABASE' | 'SERVER' | 'CDN' | 'EMAIL_SERVICE'
  url: string
  description?: string
  status: 'ACTIVE' | 'INACTIVE' | 'WARNING' | 'ERROR' | 'MAINTENANCE'
  metadata: Record<string, any>
  credentials?: Record<string, any>
  createdAt: Date
  updatedAt: Date
  tenantId: string
  tenant: Tenant
}

// Credential Types
export interface Credential {
  id: string
  name: string
  type: string
  username?: string
  password?: string
  apiKey?: string
  notes?: string
  createdAt: Date
  updatedAt: Date
  tenantId: string
  createdBy: string
  tenant: Tenant
  user: User
}

// Note Types
export interface Note {
  id: string
  title: string
  content: string
  category: string
  priority: string
  createdAt: Date
  updatedAt: Date
  assetId: string
  tenantId: string
  createdBy: string
  asset: Asset
  tenant: Tenant
  user: User
}

// Subscription Types
export interface Subscription {
  id: string
  plan: 'FREE' | 'STARTER' | 'PRO' | 'ENTERPRISE'
  status: 'ACTIVE' | 'INACTIVE' | 'PAST_DUE' | 'CANCELED' | 'UNPAID'
  billingCycle: 'MONTHLY' | 'YEARLY'
  amount: number
  currency: string
  usage: Record<string, any>
  limits: Record<string, any>
  currentPeriodStart: Date
  currentPeriodEnd: Date
  cancelAt?: Date
  canceledAt?: Date
  createdAt: Date
  updatedAt: Date
  tenantId: string
  tenant: Tenant
}

// API Response Types
export interface ApiResponse<T = any> {
  success: boolean
  data?: T
  error?: string
  message?: string
}

// Auth Context Types
export interface AuthContextType {
  user: CurrentUser | null
  loading: boolean
  login: (email: string, password: string) => Promise<{ success: boolean; user?: CurrentUser; error?: string }>
  register: (email: string, password: string) => Promise<{ success: boolean; user?: CurrentUser; error?: string }>
  logout: () => Promise<void>
}

// Form Data Types
export interface LoginData {
  email: string
  password: string
}

export interface RegisterData {
  name: string
  email: string
  password: string
  company: string
}

export interface AssetFormData {
  name: string
  type: string
  url: string
  description?: string
  metadata?: Record<string, any>
}

export interface CredentialFormData {
  name: string
  type: string
  username?: string
  password?: string
  apiKey?: string
  notes?: string
}

// Dashboard Types
export interface DashboardStats {
  totalAssets: number
  avgUptime: number
  monthlyCost: number
  apiCalls: number
}

export interface RecentAlert {
  id: number
  type: 'warning' | 'success' | 'info'
  message: string
  time: string
  asset: string
}
