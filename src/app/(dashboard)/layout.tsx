'use client'

import { AuthProvider } from '@/contexts/AuthContext'
import { TenantProvider } from '@/contexts/TenantContext'
import ErrorBoundary from '@/components/common/ErrorBoundary'
import Layout from '@/components/Layout/Layout'
import { useUser } from "@stackframe/stack"

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const user = useUser({ or: "redirect" })
  
  return (
    <ErrorBoundary showDetails={process.env.NODE_ENV === 'development'}>
      <AuthProvider>
        <TenantProvider>
          <Layout>
            {children}
          </Layout>
        </TenantProvider>
      </AuthProvider>
    </ErrorBoundary>
  )
}
