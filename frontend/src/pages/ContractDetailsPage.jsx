import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { FiDownload, FiShare2, FiAlertTriangle, FiTrendingUp } from 'react-icons/fi'
import { RiskBadge } from '@/components/StatCards'
import { LoadingSpinner } from '@/components/LoadingSpinner'
import { contractAPI } from '@/services/api'
import { Alert } from '@/components/Alert'

export function ContractDetailsPage() {
  const { id } = useParams()
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [contract, setContract] = useState(null)
  const [risks, setRisks] = useState(null)

  useEffect(() => {
    loadContractData()
  }, [id])

  const loadContractData = async () => {
    try {
      setLoading(true)
      const [contractRes, riskRes] = await Promise.all([
        contractAPI.getContract(id),
        contractAPI.getDetailedRisk(id),
      ])
      setContract(contractRes.data)
      setRisks(riskRes.data)
    } catch (err) {
      setError(err.response?.data?.detail || 'Failed to load contract')
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <LoadingSpinner size="lg" />
      </div>
    )
  }

  if (error) {
    return <Alert type="error" title="Error" message={error} />
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-4xl font-bold text-gray-900 mb-2">{contract?.title}</h1>
          <p className="text-gray-600">Uploaded on {new Date(contract?.created_at).toLocaleDateString()}</p>
        </div>
        <div className="flex space-x-3">
          <button className="btn-secondary">
            <FiDownload size={20} />
          </button>
          <button className="btn-secondary">
            <FiShare2 size={20} />
          </button>
        </div>
      </div>

      {/* Risk Summary */}
      {risks && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Overall Risk */}
          <div className="card">
            <div className="flex items-start justify-between mb-4">
              <div>
                <p className="text-gray-600 text-sm mb-1">Overall Risk Score</p>
                <div className="text-4xl font-bold text-gray-900">{risks.risk_score}%</div>
              </div>
              <div>
                <RiskBadge level={risks.risk_level} />
              </div>
            </div>
            <div className="bg-gray-200 h-2 rounded-full overflow-hidden">
              <div
                style={{ width: `${risks.risk_score}%` }}
                className={`h-full ${
                  risks.risk_score > 70
                    ? 'bg-red-600'
                    : risks.risk_score > 40
                    ? 'bg-yellow-600'
                    : 'bg-green-600'
                }`}
              />
            </div>
          </div>

          {/* Risk Categories */}
          <div className="card">
            <h3 className="font-bold text-gray-900 mb-4">Risk Categories</h3>
            <div className="space-y-2">
              {Object.entries(risks.risk_categories || {}).slice(0, 5).map(([category, count]) => (
                <div key={category} className="flex items-center justify-between">
                  <span className="text-gray-600">{category}</span>
                  <span className="font-semibold text-gray-900">{count} issue{count !== 1 ? 's' : ''}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Identified Risks */}
      <div className="card">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Identified Risks</h2>
        
        {risks?.detected_risks && risks.detected_risks.length > 0 ? (
          <div className="space-y-4">
            {risks.detected_risks.map((risk, idx) => (
              <div
                key={idx}
                className={`border-l-4 p-4 rounded-lg ${
                  risk.severity === 'CRITICAL'
                    ? 'border-red-600 bg-red-50'
                    : risk.severity === 'HIGH'
                    ? 'border-orange-600 bg-orange-50'
                    : risk.severity === 'MEDIUM'
                    ? 'border-yellow-600 bg-yellow-50'
                    : 'border-green-600 bg-green-50'
                }`}
              >
                <div className="flex items-start justify-between mb-2">
                  <h4 className="font-semibold text-gray-900">{risk.category}</h4>
                  <RiskBadge level={risk.severity} />
                </div>
                <p className="text-gray-700 mb-3">{risk.description}</p>
                <div className="bg-white bg-opacity-60 p-3 rounded mb-3 border-l-4 border-gray-300">
                  <p className="text-sm text-gray-600 italic">"{risk.matched_text}"</p>
                </div>
                {risk.mitigation && (
                  <div className="flex items-start space-x-2">
                    <FiTrendingUp className="w-5 h-5 text-blue-600 mt-1 flex-shrink-0" />
                    <div>
                      <p className="text-sm font-medium text-gray-900">Mitigation:</p>
                      <p className="text-sm text-gray-700">{risk.mitigation}</p>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8">
            <FiAlertTriangle className="w-12 h-12 text-green-600 mx-auto mb-3" />
            <p className="text-gray-600">No major risks detected in this contract</p>
          </div>
        )}
      </div>

      {/* Recommendations */}
      {risks?.recommendations && (
        <div className="card">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Recommendations</h2>
          <ul className="space-y-3">
            {risks.recommendations.map((rec, idx) => (
              <li key={idx} className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0" />
                <span className="text-gray-700">{rec}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}
