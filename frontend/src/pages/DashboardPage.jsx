import React, { useEffect, useState } from 'react'
import { FiBarChart3, FiTrendingUp, FiCheckCircle, FiClock } from 'react-icons/fi'
import { ContractStats } from '@/components/StatCards'
import { LoadingSpinner } from '@/components/LoadingSpinner'
import { useAuthStore } from '@/stores/authStore'

export function DashboardPage() {
  const { user } = useAuthStore()
  const [loading, setLoading] = useState(true)
  const [stats, setStats] = useState({
    totalContracts: 12,
    processed: 10,
    avgRisk: 35,
    saved: 8,
  })

  useEffect(() => {
    // Simulate loading stats
    setTimeout(() => setLoading(false), 1000)
  }, [])

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <LoadingSpinner size="lg" />
      </div>
    )
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-bold text-gray-900 mb-2">
          Welcome back, {user?.full_name}!
        </h1>
        <p className="text-gray-600">Here's what's happening with your contracts</p>
      </div>

      {/* Stats */}
      <ContractStats stats={stats} />

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Uploads */}
        <div className="card">
          <div className="flex items-center space-x-2 mb-6">
            <FiTrendingUp className="w-6 h-6 text-blue-600" />
            <h2 className="text-xl font-bold text-gray-900">Recent Activity</h2>
          </div>
          <div className="space-y-4">
            {[
              { name: 'NDA Agreement', date: '2 hours ago', status: 'completed' },
              { name: 'Service Contract', date: '5 hours ago', status: 'completed' },
              { name: 'Employment Agreement', date: '1 day ago', status: 'completed' },
            ].map((item, idx) => (
              <div key={idx} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                <div>
                  <p className="font-medium text-gray-900">{item.name}</p>
                  <p className="text-sm text-gray-500">{item.date}</p>
                </div>
                <FiCheckCircle className="w-5 h-5 text-green-600" />
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="card">
          <div className="flex items-center space-x-2 mb-6">
            <FiBarChart3 className="w-6 h-6 text-green-600" />
            <h2 className="text-xl font-bold text-gray-900">Quick Actions</h2>
          </div>
          <div className="space-y-3">
            <a href="/upload" className="block w-full btn-primary text-center">
              Upload New Contract
            </a>
            <a href="/contracts" className="block w-full btn-secondary text-center">
              View All Contracts
            </a>
            <a href="/profile" className="block w-full btn-secondary text-center">
              Manage Profile
            </a>
          </div>
        </div>
      </div>

      {/* Tips */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-lg p-6">
        <div className="flex space-x-4">
          <FiClock className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" />
          <div>
            <h3 className="font-bold text-gray-900 mb-2">Pro Tips</h3>
            <ul className="space-y-1 text-sm text-gray-700">
              <li>• Upload contracts in PDF format for best results</li>
              <li>• Review risk assessments carefully before signing</li>
              <li>• Use tags to organize your contract library</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}
