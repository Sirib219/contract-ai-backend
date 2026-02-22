import React from 'react'
import { FiArrowRight, FiBarChart3, FiShield, FiZap } from 'react-icons/fi'
import { Link } from 'react-router-dom'
import { useAuthStore } from '@/stores/authStore'

export function HomePage() {
  const { user } = useAuthStore()

  if (user) {
    return null // Redirect to dashboard
  }

  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <div className="relative">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 to-indigo-600/10 rounded-3xl" />
        <div className="relative container py-20 text-center space-y-6">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900">
            AI-Powered Contract Analysis
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Instantly analyze contracts, identify risks, and get actionable insights with our advanced AI engine
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Link to="/register" className="btn-primary px-8 py-3 text-lg">
              Get Started
            </Link>
            <Link to="/login" className="btn-secondary px-8 py-3 text-lg">
              Sign In
            </Link>
          </div>
        </div>
      </div>

      {/* Features */}
      <div className="space-y-12">
        <div className="text-center space-y-4">
          <h2 className="text-4xl font-bold text-gray-900">Why Choose Contract AI?</h2>
          <p className="text-gray-600 text-lg">Powerful features designed for modern contract management</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Feature 1 */}
          <div className="card text-center space-y-4 hover:shadow-lg transition-shadow">
            <div className="w-16 h-16 bg-blue-100 rounded-lg flex items-center justify-center mx-auto">
              <FiBarChart3 className="w-8 h-8 text-blue-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900">Instant Analysis</h3>
            <p className="text-gray-600">
              Get AI-powered risk assessment in seconds. No more spending hours reviewing contracts.
            </p>
          </div>

          {/* Feature 2 */}
          <div className="card text-center space-y-4 hover:shadow-lg transition-shadow">
            <div className="w-16 h-16 bg-green-100 rounded-lg flex items-center justify-center mx-auto">
              <FiShield className="w-8 h-8 text-green-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900">Risk Detection</h3>
            <p className="text-gray-600">
              Identify 25+ different types of contract risks across 10 categories automatically.
            </p>
          </div>

          {/* Feature 3 */}
          <div className="card text-center space-y-4 hover:shadow-lg transition-shadow">
            <div className="w-16 h-16 bg-purple-100 rounded-lg flex items-center justify-center mx-auto">
              <FiZap className="w-8 h-8 text-purple-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900">Smart Insights</h3>
            <p className="text-gray-600">
              Get actionable recommendations and mitigation strategies for each detected risk.
            </p>
          </div>
        </div>
      </div>

      {/* How It Works */}
      <div className="space-y-12">
        <div className="text-center space-y-4">
          <h2 className="text-4xl font-bold text-gray-900">How It Works</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {[
            { num: '1', title: 'Upload', desc: 'Upload your PDF contract' },
            { num: '2', title: 'Analyze', desc: 'AI analyzes the document' },
            { num: '3', title: 'Review', desc: 'See the risk assessment' },
            { num: '4', title: 'Act', desc: 'Get recommendations' },
          ].map((step) => (
            <div key={step.num} className="relative">
              <div className="card text-center space-y-3">
                <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center mx-auto">
                  <span className="text-white font-bold text-xl">{step.num}</span>
                </div>
                <h4 className="font-bold text-gray-900">{step.title}</h4>
                <p className="text-sm text-gray-600">{step.desc}</p>
              </div>
              {step.num !== '4' && (
                <FiArrowRight className="hidden md:block absolute -right-6 top-1/2 -translate-y-1/2 text-gray-400" size={24} />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl p-12 text-center text-white space-y-4">
        <h2 className="text-4xl font-bold">Ready to transform your contract management?</h2>
        <p className="text-lg opacity-90">
          Join hundreds of professionals who trust Contract AI
        </p>
        <Link to="/register" className="inline-block bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50">
          Start Free Trial
        </Link>
      </div>
    </div>
  )
}
