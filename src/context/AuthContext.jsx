
import React, { createContext, useContext, useState } from 'react'

const AuthContext = createContext()

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('loggedInUser')
    return savedUser ? JSON.parse(savedUser) : null
  })

  const login = (userData) => {
    const userInfo = {
      id: userData.id,
      name: userData.name,
      email: userData.email,
    }

    localStorage.setItem('loggedInUser', JSON.stringify(userInfo))
    setUser(userInfo)
  }

  const logout = () => {
    localStorage.removeItem('loggedInUser')
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}
