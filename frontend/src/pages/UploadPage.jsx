import React, { useEffect, useState } from 'react'
import { FiUploadCloud, FiFileText, FiCheckCircle, FiAlertCircle } from 'react-icons/fi'
import { contractAPI } from '@/services/api'
import { Alert } from '@/components/Alert'
import { LoadingSpinner } from '@/components/LoadingSpinner'

export function UploadPage() {
  const [file, setFile] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)
  const [dragActive, setDragActive] = useState(false)

  const handleDrag = (e) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(e.type !== 'dragleave')
  }

  const handleDrop = (e) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)

    const droppedFile = e.dataTransfer.files[0]
    if (droppedFile?.type === 'application/pdf') {
      setFile(droppedFile)
      setError('')
    } else {
      setError('Please drop a PDF file')
    }
  }

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0]
    if (selectedFile?.type === 'application/pdf') {
      setFile(selectedFile)
      setError('')
    } else {
      setError('Please select a PDF file')
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!file) {
      setError('Please select a file')
      return
    }

    setLoading(true)
    setError('')

    try {
      const formData = new FormData()
      formData.append('file', file)

      await contractAPI.uploadContract(formData)
      setSuccess(true)
      setFile(null)
      setTimeout(() => setSuccess(false), 5000)
    } catch (err) {
      setError(err.response?.data?.detail || 'Upload failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-2xl">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">Upload Contract</h1>
        <p className="text-gray-600">
          Upload a PDF contract for AI-powered analysis
        </p>
      </div>

      {/* Alerts */}
      {error && (
        <Alert
          type="error"
          title="Upload Error"
          message={error}
          onClose={() => setError('')}
          className="mb-6"
        />
      )}

      {success && (
        <Alert
          type="success"
          title="Success"
          message="Contract uploaded successfully. It's now being analyzed."
          onClose={() => setSuccess(false)}
          className="mb-6"
        />
      )}

      {/* Upload Area */}
      <div className="card">
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Drag and Drop Area */}
          <div
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
            className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors ${
              dragActive
                ? 'border-blue-500 bg-blue-50'
                : 'border-gray-300 hover:border-gray-400'
            }`}
          >
            <FiUploadCloud className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Drag and drop your PDF here
            </h3>
            <p className="text-gray-600 mb-4">or click to select a file</p>
            <input
              type="file"
              accept=".pdf"
              onChange={handleFileChange}
              className="hidden"
              id="file-input"
            />
            <label
              htmlFor="file-input"
              className="inline-block btn-secondary cursor-pointer"
            >
              Select File
            </label>
          </div>

          {/* Selected File */}
          {file && (
            <div className="flex items-center space-x-3 p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <FiFileText className="w-8 h-8 text-blue-600" />
              <div className="flex-1">
                <p className="font-medium text-gray-900">{file.name}</p>
                <p className="text-sm text-gray-600">
                  {(file.size / 1024 / 1024).toFixed(2)} MB
                </p>
              </div>
              <button
                type="button"
                onClick={() => setFile(null)}
                className="text-gray-400 hover:text-gray-600"
              >
                ✕
              </button>
            </div>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            disabled={!file || loading}
            className="w-full btn-primary py-3 font-semibold disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
          >
            {loading ? (
              <>
                <LoadingSpinner size="sm" />
                <span>Uploading...</span>
              </>
            ) : (
              <>
                <FiUploadCloud size={20} />
                <span>Upload Contract</span>
              </>
            )}
          </button>
        </form>
      </div>

      {/* Information */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="card">
          <div className="flex items-start space-x-3">
            <FiCheckCircle className="w-6 h-6 text-green-600 mt-1" />
            <div>
              <h3 className="font-semibold text-gray-900 mb-1">Instant Analysis</h3>
              <p className="text-sm text-gray-600">
                Get AI-powered risk assessment in seconds
              </p>
            </div>
          </div>
        </div>
        <div className="card">
          <div className="flex items-start space-x-3">
            <FiAlertCircle className="w-6 h-6 text-orange-600 mt-1" />
            <div>
              <h3 className="font-semibold text-gray-900 mb-1">Risk Detection</h3>
              <p className="text-sm text-gray-600">
                Identify potential issues and liabilities
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
