import { createContext, useContext, useState } from 'react'
import { currentUser, type User } from '@/mock/auth.ts'

export interface AuthState {
  isAuthenticated: boolean
  user: User | null
}

interface AuthContextValue extends AuthState {
  login: () => void
  logout: () => void
}

export const AuthContext = createContext<AuthContextValue>({
  isAuthenticated: false,
  user: null,
  login: () => {},
  logout: () => {},
})

export function useAuth() {
  return useContext(AuthContext)
}

const AUTH_STORAGE_KEY = 'auth.isAuthenticated'

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(
    () => localStorage.getItem(AUTH_STORAGE_KEY) === 'true'
  )

  function login() {
    localStorage.setItem(AUTH_STORAGE_KEY, 'true')
    setIsAuthenticated(true)
  }

  function logout() {
    localStorage.setItem(AUTH_STORAGE_KEY, 'false')
    setIsAuthenticated(false)
  }

  return (
    <AuthContext.Provider
      value={{
        isAuthenticated,
        user: isAuthenticated ? currentUser : null,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}
