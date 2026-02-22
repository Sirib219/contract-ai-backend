import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { FiSearch, FiFilter, FiFile, FiTrash2 } from 'react-icons/fi'
import { RiskBadge } from '@/components/StatCards'
import { LoadingSpinner } from '@/components/LoadingSpinner'
import { contractAPI } from '@/services/api'

export function ContractsPage() {
  const [contracts, setContracts] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [filterRisk, setFilterRisk] = useState('all')

  useEffect(() => {
    loadContracts()
  }, [])

  const loadContracts = async () => {
    try {
      setLoading(true)
      // Mock data for demonstration
      setContracts([
        {
          id: 1,
          title: 'Service Agreement',
          risk_score: 35,
          risk_level: 'LOW',
          created_at: new Date(),
        },
        {
          id: 2,
          title: 'NDA Agreement',
          risk_score: 62,
          risk_level: 'MEDIUM',
          created_at: new Date(Date.now() - 86400000),
        },
        {
          id: 3,
          title: 'Employment Contract',
          risk_score: 78,
          risk_level: 'HIGH',
          created_at: new Date(Date.now() - 172800000),
        },
      ])
    } finally {
      setLoading(false)
    }
  }

  const filteredContracts = contracts.filter((contract) => {
    const matchesSearch =
      contract.title.toLowerCase().includes(search.toLowerCase())
    const matchesFilter =
      filterRisk === 'all' ||
      contract.risk_level.toLowerCase() === filterRisk.toLowerCase()
    return matchesSearch && matchesFilter
  })

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <LoadingSpinner size="lg" />
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-bold text-gray-900 mb-2">My Contracts</h1>
        <p className="text-gray-600">Manage and review your contracts</p>
      </div>

      {/* Filters */}
      <div className="flex flex-col md:flex-row gap-4">
        <div className="flex-1 relative">
          <FiSearch className="absolute left-3 top-3 text-gray-400" size={20} />
          <input
            type="text"
            placeholder="Search contracts..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="input-field pl-10"
          />
        </div>
        <div className="flex items-center space-x-2">
          <FiFilter size={20} className="text-gray-400" />
          <select
            value={filterRisk}
            onChange={(e) => setFilterRisk(e.target.value)}
            className="input-field"
          >
            <option value="all">All Risk Levels</option>
            <option value="low">Low Risk</option>
            <option value="medium">Medium Risk</option>
            <option value="high">High Risk</option>
            <option value="critical">Critical Risk</option>
          </select>
        </div>
      </div>

      {/* Contracts Table */}
      <div className="card overflow-x-auto">
        {filteredContracts.length > 0 ? (
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 font-semibold text-gray-900">
                  Contract
                </th>
                <th className="text-left py-3 px-4 font-semibold text-gray-900">
                  Risk Score
                </th>
                <th className="text-left py-3 px-4 font-semibold text-gray-900">
                  Risk Level
                </th>
                <th className="text-left py-3 px-4 font-semibold text-gray-900">
                  Date
                </th>
                <th className="text-left py-3 px-4 font-semibold text-gray-900">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredContracts.map((contract) => (
                <tr
                  key={contract.id}
                  className="border-b border-gray-100 hover:bg-gray-50"
                >
                  <td className="py-3 px-4">
                    <div className="flex items-center space-x-2">
                      <FiFile className="text-gray-400" />
                      <span className="font-medium text-gray-900">
                        {contract.title}
                      </span>
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <span className="font-semibold text-gray-900">
                      {contract.risk_score}%
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <RiskBadge level={contract.risk_level} />
                  </td>
                  <td className="py-3 px-4 text-gray-600">
                    {new Date(contract.created_at).toLocaleDateString()}
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center space-x-2">
                      <Link
                        to={`/contracts/${contract.id}`}
                        className="btn-secondary text-sm px-3 py-1"
                      >
                        View
                      </Link>
                      <button className="p-2 text-gray-400 hover:text-red-600">
                        <FiTrash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <div className="text-center py-12">
            <FiFile className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-600 mb-4">No contracts found</p>
            <Link to="/upload" className="btn-primary">
              Upload Your First Contract
            </Link>
          </div>
        )}
      </div>
    </div>
  )
}
