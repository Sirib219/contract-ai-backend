import React from 'react'
import { FiAlertCircle, FiCheckCircle, FiXCircle } from 'react-icons/fi'

export function Alert({ type = 'info', title, message, onClose }) {
  const colors = {
    info: 'bg-blue-50 border-blue-200 text-blue-800',
    success: 'bg-green-50 border-green-200 text-green-800',
    error: 'bg-red-50 border-red-200 text-red-800',
    warning: 'bg-yellow-50 border-yellow-200 text-yellow-800',
  }

  const icons = {
    info: <FiAlertCircle className="w-5 h-5" />,
    success: <FiCheckCircle className="w-5 h-5" />,
    error: <FiXCircle className="w-5 h-5" />,
    warning: <FiAlertCircle className="w-5 h-5" />,
  }

  return (
    <div className={`border rounded-lg p-4 flex items-start space-x-3 ${colors[type]}`}>
      <div className="flex-shrink-0">{icons[type]}</div>
      <div className="flex-1">
        {title && <h3 className="font-semibold mb-1">{title}</h3>}
        <p className="text-sm">{message}</p>
      </div>
      {onClose && (
        <button
          onClick={onClose}
          className="flex-shrink-0 text-lg font-semibold"
        >
          ×
        </button>
      )}
    </div>
  )
}
