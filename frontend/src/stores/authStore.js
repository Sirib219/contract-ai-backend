import { create } from 'zustand'

export const useAuthStore = create((set) => ({
  user: JSON.parse(localStorage.getItem('user') || 'null'),
  token: localStorage.getItem('access_token'),
  isLoading: false,
  error: null,

  setUser: (user, token) => {
    localStorage.setItem('user', JSON.stringify(user))
    localStorage.setItem('access_token', token)
    set({ user, token, error: null })
  },

  clearAuth: () => {
    localStorage.removeItem('user')
    localStorage.removeItem('access_token')
    set({ user: null, token: null, error: null })
  },

  setError: (error) => set({ error }),
  setLoading: (isLoading) => set({ isLoading }),
}))

export const useContractStore = create((set) => ({
  contracts: [],
  selectedContract: null,
  analysis: null,
  risks: null,
  isLoading: false,
  error: null,

  setContracts: (contracts) => set({ contracts }),
  setSelectedContract: (contract) => set({ selectedContract: contract }),
  setAnalysis: (analysis) => set({ analysis }),
  setRisks: (risks) => set({ risks }),
  clearSelected: () => set({ selectedContract: null, analysis: null, risks: null }),
  setLoading: (isLoading) => set({ isLoading }),
  setError: (error) => set({ error }),
}))
