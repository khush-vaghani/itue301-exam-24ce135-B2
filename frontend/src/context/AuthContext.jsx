import { createContext, useContext, useState } from 'react'

const AuthContext = createContext(null)

// Temporary development authentication. Replace with the Task 2 API integration.
const developmentUsers = {
  'customer@example.com': { password: 'customer123', role: 'customer', name: 'SwiftParcel Customer' },
  'agent@example.com': { password: 'agent123', role: 'agent', name: 'Delivery Agent' },
}

export function AuthProvider({ children }) {
  const [customer, setCustomer] = useState(null)
  const [token, setToken] = useState(null)
  const [role, setRole] = useState(null)

  const login = (email, password) => {
    const user = developmentUsers[email.trim().toLowerCase()]

    if (!user || user.password !== password) {
      return { success: false, message: 'Use one of the temporary development accounts.' }
    }

    setCustomer({ email: email.trim().toLowerCase(), name: user.name })
    setToken(`development-token-${user.role}`)
    setRole(user.role)
    return { success: true }
  }

  const logout = () => {
    setCustomer(null)
    setToken(null)
    setRole(null)
  }

  return (
    <AuthContext.Provider value={{ customer, token, role, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}
