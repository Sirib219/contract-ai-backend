import React, { useState } from 'react'
import { FiMenu, FiX, FiLogOut, FiUser } from 'react-icons/fi'
import { useAuthStore } from '@/stores/authStore'
import { Link, useNavigate } from 'react-router-dom'

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const { user, clearAuth } = useAuthStore()
  const navigate = useNavigate()

  const handleLogout = () => {
    clearAuth()
    navigate('/login')
  }

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="container flex items-center justify-between h-16">
        <Link to="/" className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-blue-800 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-lg">CA</span>
          </div>
          <span className="text-xl font-bold text-gray-900">Contract AI</span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-8">
          <Link to="/dashboard" className="text-gray-600 hover:text-gray-900">
            Dashboard
          </Link>
          <Link to="/upload" className="text-gray-600 hover:text-gray-900">
            Upload Contract
          </Link>
          <Link to="/contracts" className="text-gray-600 hover:text-gray-900">
            My Contracts
          </Link>
        </div>

        {/* User Menu */}
        <div className="hidden md:flex items-center space-x-4">
          {user ? (
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-600">{user.email}</span>
              <Link
                to="/profile"
                className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg"
              >
                <FiUser size={20} />
              </Link>
              <button
                onClick={handleLogout}
                className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg"
              >
                <FiLogOut size={20} />
              </button>
            </div>
          ) : (
            <div className="space-x-4">
              <Link to="/login" className="text-gray-600 hover:text-gray-900">
                Login
              </Link>
              <Link to="/register" className="btn-primary text-sm">
                Register
              </Link>
            </div>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2 text-gray-600 hover:bg-gray-100 rounded-lg"
        >
          {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-gray-50 border-t border-gray-200">
          <div className="container py-4 space-y-3">
            <Link
              to="/dashboard"
              className="block px-4 py-2 text-gray-600 hover:bg-gray-200 rounded"
              onClick={() => setIsOpen(false)}
            >
              Dashboard
            </Link>
            <Link
              to="/upload"
              className="block px-4 py-2 text-gray-600 hover:bg-gray-200 rounded"
              onClick={() => setIsOpen(false)}
            >
              Upload Contract
            </Link>
            <Link
              to="/contracts"
              className="block px-4 py-2 text-gray-600 hover:bg-gray-200 rounded"
              onClick={() => setIsOpen(false)}
            >
              My Contracts
            </Link>
            {user ? (
              <>
                <Link
                  to="/profile"
                  className="block px-4 py-2 text-gray-600 hover:bg-gray-200 rounded"
                  onClick={() => setIsOpen(false)}
                >
                  Profile
                </Link>
                <button
                  onClick={() => {
                    handleLogout()
                    setIsOpen(false)
                  }}
                  className="w-full text-left px-4 py-2 text-gray-600 hover:bg-gray-200 rounded"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="block px-4 py-2 text-gray-600 hover:bg-gray-200 rounded"
                  onClick={() => setIsOpen(false)}
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="block px-4 py-2 text-gray-600 hover:bg-gray-200 rounded"
                  onClick={() => setIsOpen(false)}
                >
                  Register
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  )
}
