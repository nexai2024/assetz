'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import * as FiIcons from 'react-icons/fi'
import SafeIcon from '@/components/common/SafeIcon'
import { useAuth } from '@/contexts/AuthContext'

const { FiServer, FiActivity, FiDollarSign, FiTrendingUp, FiAlertTriangle, FiCheckCircle, FiClock } = FiIcons

export default function Dashboard() {
  const { user, loading } = useAuth()
  const [dashboardLoading, setDashboardLoading] = useState(true)

  useEffect(() => {
    // Simulate loading dashboard data
    const timer = setTimeout(() => {
      setDashboardLoading(false)
    }, 1000)

    return () => clearTimeout(timer)
  }, [])

  if (loading || dashboardLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          className="w-8 h-8 border-2 border-blue-500 border-t-transparent rounded-full"
        />
      </div>
    )
  }

  const stats = [
    {
      title: 'Total Assets',
      value: '12',
      change: '+12%',
      icon: FiServer,
      color: 'bg-blue-500'
    },
    {
      title: 'Avg Uptime',
      value: '99.9%',
      change: '+0.2%',
      icon: FiActivity,
      color: 'bg-green-500'
    },
    {
      title: 'Monthly Cost',
      value: '$245',
      change: 'No change',
      icon: FiDollarSign,
      color: 'bg-purple-500'
    },
    {
      title: 'API Calls',
      value: '1,234',
      change: '+8%',
      icon: FiTrendingUp,
      color: 'bg-orange-500'
    }
  ]

  const recentAlerts = [
    {
      id: 1,
      type: 'warning',
      message: 'SSL certificate expires in 30 days',
      time: '2 hours ago',
      asset: 'Domain Asset'
    },
    {
      id: 2,
      type: 'success',
      message: 'Backup completed successfully',
      time: '4 hours ago',
      asset: 'Main Website'
    },
    {
      id: 3,
      type: 'info',
      message: 'New webhook endpoint registered',
      time: '1 day ago',
      asset: 'Payment Webhook'
    }
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600">Welcome back, {user?.displayName || user?.primaryEmail || 'User'}!</p>
      </motion.div>

      {/* Stats Grid */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        {stats.map((stat, index) => (
          <motion.div
            key={stat.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 + index * 0.1 }}
            className="bg-white rounded-xl shadow-sm border border-gray-200 p-6"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                <p className="text-2xl font-bold text-gray-900 mt-2">{stat.value}</p>
                <p className="text-xs mt-1 text-green-600">{stat.change}</p>
              </div>
              <div className={`w-12 h-12 ${stat.color} rounded-lg flex items-center justify-center`}>
                <SafeIcon icon={stat.icon} className="w-6 h-6 text-white" name={undefined} />
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Assets */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="bg-white rounded-xl shadow-sm border border-gray-200 p-6"
        >
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Assets</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 rounded-full bg-green-500" />
                <div>
                  <p className="text-sm font-medium text-gray-900">Main Website</p>
                  <p className="text-xs text-gray-500">Website</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm font-medium text-gray-900">99.9%</p>
                <p className="text-xs text-gray-500">120ms</p>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 rounded-full bg-green-500" />
                <div>
                  <p className="text-sm font-medium text-gray-900">API Server</p>
                  <p className="text-xs text-gray-500">API</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm font-medium text-gray-900">99.8%</p>
                <p className="text-xs text-gray-500">45ms</p>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 rounded-full bg-yellow-500" />
                <div>
                  <p className="text-sm font-medium text-gray-900">Database</p>
                  <p className="text-xs text-gray-500">Database</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm font-medium text-gray-900">98.5%</p>
                <p className="text-xs text-gray-500">200ms</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Recent Alerts */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="bg-white rounded-xl shadow-sm border border-gray-200 p-6"
        >
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Alerts</h3>
          <div className="space-y-4">
            {recentAlerts.map((alert) => (
              <div key={alert.id} className="flex items-start space-x-3">
                <div className={`w-6 h-6 rounded-full flex items-center justify-center mt-0.5 ${
                  alert.type === 'warning' ? 'bg-yellow-100' :
                  alert.type === 'success' ? 'bg-green-100' : 'bg-blue-100'
                }`}>
                  <SafeIcon
                    icon={alert.type === 'warning' ? FiAlertTriangle :
                      alert.type === 'success' ? FiCheckCircle : FiClock}
                    className={`w-3 h-3 ${alert.type === 'warning' ? 'text-yellow-600' :
                        alert.type === 'success' ? 'text-green-600' : 'text-blue-600'}`} name={undefined}                  />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-gray-900">{alert.message}</p>
                  <div className="flex items-center justify-between mt-1">
                    <p className="text-xs text-gray-500">{alert.asset}</p>
                    <p className="text-xs text-gray-500">{alert.time}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Quick Actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.5 }}
        className="bg-white rounded-xl shadow-sm border border-gray-200 p-6"
      >
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Link href="/assets" className="flex items-center space-x-3 p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
              <SafeIcon icon={FiServer} className="w-5 h-5 text-blue-600" name={undefined} />
            </div>
            <div className="text-left">
              <p className="font-medium text-gray-900">Add Asset</p>
              <p className="text-sm text-gray-500">Monitor a new asset</p>
            </div>
          </Link>
          
          <button className="flex items-center space-x-3 p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
            <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
              <SafeIcon icon={FiActivity} className="w-5 h-5 text-green-600" name={undefined} />
            </div>
            <div className="text-left">
              <p className="font-medium text-gray-900">View Reports</p>
              <p className="text-sm text-gray-500">Check performance data</p>
            </div>
          </button>
          
          <button className="flex items-center space-x-3 p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
            <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
              <SafeIcon icon={FiTrendingUp} className="w-5 h-5 text-purple-600" name={undefined} />
            </div>
            <div className="text-left">
              <p className="font-medium text-gray-900">Analytics</p>
              <p className="text-sm text-gray-500">View detailed analytics</p>
            </div>
          </button>
        </div>
      </motion.div>
    </div>
  )
}