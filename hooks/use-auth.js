"use client"

import { useState, useEffect, useContext, createContext } from "react"
import { fetchCurrentUser, loginUser, registerUser, logoutUser } from "@/lib/api"

const AuthContext = createContext()

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const initAuth = async () => {
      try {
        if (typeof window === "undefined") {
          setLoading(false)
          return
        }

        const token = localStorage.getItem("token")
        if (token) {
          try {
            const currentUser = await fetchCurrentUser()
            setUser(currentUser)
          } catch (error) {
            console.error("Error fetching current user:", error)
            localStorage.removeItem("token")
            localStorage.removeItem("user")
          }
        }
      } catch (error) {
        console.error("Error initializing auth:", error)
      } finally {
        setLoading(false)
      }
    }

    initAuth()
  }, [])

  const login = async (email, password) => {
    try {
      const response = await loginUser(email, password)
      localStorage.setItem("token", response.token)
      setUser(response.user)
      return response
    } catch (error) {
      throw error
    }
  }

  const register = async (email, password, name) => {
    try {
      const response = await registerUser(email, password, name)
      localStorage.setItem("token", response.token)
      setUser(response.user)
      return response
    } catch (error) {
      throw error
    }
  }

  const logout = async () => {
    try {
      await logoutUser()
    } catch (error) {
      console.error("Error during logout:", error)
    } finally {
      localStorage.removeItem("token")
      setUser(null)
    }
  }

  const value = {
    user,
    loading,
    login,
    register,
    logout,
    isAuthenticated: !!user,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
