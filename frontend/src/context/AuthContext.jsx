import { createContext, useContext, useState } from 'react'
import { apiRequest } from '../services/api'

const AuthContext = createContext(null)
const STORAGE_KEY = 'swiftparcel-auth'

export function AuthProvider({ children }) {
  const [auth, setAuth] = useState(() => {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {} } catch { return {} }
  })

  const login = async (email, password) => {
    const data = await apiRequest('/auth/login', { method: 'POST', body: JSON.stringify({ email, password }) })
    const nextAuth = { customer: data.customer, token: data.token, role: data.customer.role }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(nextAuth))
    setAuth(nextAuth)
    return nextAuth
  }

  const register = (details) => apiRequest('/auth/register', { method: 'POST', body: JSON.stringify(details) })

  const logout = () => {
    localStorage.removeItem(STORAGE_KEY)
    setAuth({})
  }

  return <AuthContext.Provider value={{ customer: auth.customer || null, token: auth.token || null, role: auth.role || null, login, register, logout }}>{children}</AuthContext.Provider>
}

export function useAuth() { return useContext(AuthContext) }
