"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"

interface User {
  id: string
  email: string | null
  walletAddress: string | null
  displayName: string | null
}

interface AuthContextType {
  user: User | null
  loading: boolean
  signInWithEmail: (email: string, password: string) => Promise<void>
  signUpWithEmail: (email: string, password: string) => Promise<void>
  signOut: () => Promise<void>
  connectWallet: (address: string) => void
}

const AuthContext = createContext<AuthContextType | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Check for stored session - only runs on client
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem("vibeforge_user")
      if (stored) {
        setUser(JSON.parse(stored))
      }
    }
    setLoading(false)
  }, [])

  const signInWithEmail = async (email: string, password: string) => {
    // Mock auth - replace with Firebase
    const mockUser: User = {
      id: crypto.randomUUID(),
      email,
      walletAddress: null,
      displayName: email.split("@")[0],
    }
    setUser(mockUser)
    if (typeof window !== "undefined") {
      localStorage.setItem("vibeforge_user", JSON.stringify(mockUser))
    }
  }

  const signUpWithEmail = async (email: string, password: string) => {
    await signInWithEmail(email, password)
  }

  const signOut = async () => {
    setUser(null)
    if (typeof window !== "undefined") {
      localStorage.removeItem("vibeforge_user")
    }
  }

  const connectWallet = (address: string) => {
    const updatedUser = user
      ? { ...user, walletAddress: address }
      : {
          id: crypto.randomUUID(),
          email: null,
          walletAddress: address,
          displayName: address.slice(0, 6) + "..." + address.slice(-4),
        }
    setUser(updatedUser)
    if (typeof window !== "undefined") {
      localStorage.setItem("vibeforge_user", JSON.stringify(updatedUser))
    }
  }

  return (
    <AuthContext.Provider value={{ user, loading, signInWithEmail, signUpWithEmail, signOut, connectWallet }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) throw new Error("useAuth must be used within AuthProvider")
  return context
}
