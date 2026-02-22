import React from 'react'
import { FiTrendingUp, FiAlertTriangle, FiCheckCircle, FiZap } from 'react-icons/fi'

export function RiskBadge({ level }) {
  const config = {
    CRITICAL: { color: 'bg-red-100 text-red-800', icon: FiAlertTriangle },
    HIGH: { color: 'bg-orange-100 text-orange-800', icon: FiTrendingUp },
    MEDIUM: { color: 'bg-yellow-100 text-yellow-800', icon: FiZap },
    LOW: { color: 'bg-green-100 text-green-800', icon: FiCheckCircle },
    INFO: { color: 'bg-blue-100 text-blue-800', icon: FiCheckCircle },
  }

  const cfg = config[level] || config.INFO
  const Icon = cfg.icon

  return (
    <span className={`inline-flex items-center space-x-1 px-3 py-1 rounded-full text-sm font-medium ${cfg.color}`}>
      <Icon size={16} />
      <span>{level}</span>
    </span>
  )
}

export function ContractStats({ stats }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
      <div className="card">
        <div className="text-3xl font-bold text-blue-600">{stats.totalContracts || 0}</div>
        <p className="text-gray-600 text-sm mt-1">Total Contracts</p>
      </div>
      <div className="card">
        <div className="text-3xl font-bold text-green-600">{stats.processed || 0}</div>
        <p className="text-gray-600 text-sm mt-1">Processed</p>
      </div>
      <div className="card">
        <div className="text-3xl font-bold text-yellow-600">{stats.avgRisk || 0}%</div>
        <p className="text-gray-600 text-sm mt-1">Avg Risk Score</p>
      </div>
      <div className="card">
        <div className="text-3xl font-bold text-purple-600">{stats.saved || 0}h</div>
        <p className="text-gray-600 text-sm mt-1">Time Saved</p>
      </div>
    </div>
  )
}
