"use client"

import type React from "react"
import { createContext, useContext, useState, useEffect } from "react"

export interface User {
  id: string
  email: string
  firstName: string
  lastName: string
  createdAt: string
}

export interface Order {
  id: string
  userId: string
  items: Array<{
    id: string
    name: string
    price: number
    quantity: number
    image: string
  }>
  total: number
  status: "pending" | "processing" | "shipped" | "delivered" | "cancelled"
  createdAt: string
  shippingAddress: {
    street: string
    city: string
    state: string
    zipCode: string
    country: string
  }
}

interface AuthState {
  user: User | null
  isLoading: boolean
}

interface AuthContextType {
  user: User | null
  isLoading: boolean
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>
  signup: (
    email: string,
    password: string,
    firstName: string,
    lastName: string,
  ) => Promise<{ success: boolean; error?: string }>
  logout: () => void
  getUserOrders: () => Order[]
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

// Mock users data
const mockUsers: User[] = [
  {
    id: "1",
    email: "john@example.com",
    firstName: "John",
    lastName: "Doe",
    createdAt: "2024-01-15T10:00:00Z",
  },
  {
    id: "2",
    email: "jane@example.com",
    firstName: "Jane",
    lastName: "Smith",
    createdAt: "2024-02-20T14:30:00Z",
  },
]

// Mock orders data
const mockOrders: Order[] = [
  {
    id: "ORD-001",
    userId: "1",
    items: [
      {
        id: "1",
        name: "Wireless Bluetooth Headphones",
        price: 79.99,
        quantity: 1,
        image: "/wireless-bluetooth-headphones.jpg",
      },
      {
        id: "4",
        name: "Premium Cotton T-Shirt",
        price: 24.99,
        quantity: 2,
        image: "/premium-cotton-t-shirt-casual-wear.jpg",
      },
    ],
    total: 129.97,
    status: "delivered",
    createdAt: "2024-03-01T09:15:00Z",
    shippingAddress: {
      street: "123 Main St",
      city: "New York",
      state: "NY",
      zipCode: "10001",
      country: "USA",
    },
  },
  {
    id: "ORD-002",
    userId: "1",
    items: [
      {
        id: "2",
        name: "Smart Watch Series 5",
        price: 299.99,
        quantity: 1,
        image: "/modern-smartwatch-fitness-tracker.jpg",
      },
    ],
    total: 299.99,
    status: "shipped",
    createdAt: "2024-03-15T16:45:00Z",
    shippingAddress: {
      street: "123 Main St",
      city: "New York",
      state: "NY",
      zipCode: "10001",
      country: "USA",
    },
  },
]

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<AuthState>({
    user: null,
    isLoading: true,
  })

  // Load user from localStorage on mount
  useEffect(() => {
    const savedUser = localStorage.getItem("user")
    if (savedUser) {
      try {
        const user = JSON.parse(savedUser)
        setState({ user, isLoading: false })
      } catch (error) {
        console.error("Error loading user from localStorage:", error)
        setState({ user: null, isLoading: false })
      }
    } else {
      setState({ user: null, isLoading: false })
    }
  }, [])

  const login = async (email: string, password: string): Promise<{ success: boolean; error?: string }> => {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 1000))

    // Mock authentication logic
    const user = mockUsers.find((u) => u.email === email)

    if (!user) {
      return { success: false, error: "User not found" }
    }

    // In a real app, you'd verify the password hash
    if (password.length < 6) {
      return { success: false, error: "Invalid password" }
    }

    // Save user to localStorage and state
    localStorage.setItem("user", JSON.stringify(user))
    setState({ user, isLoading: false })

    return { success: true }
  }

  const signup = async (
    email: string,
    password: string,
    firstName: string,
    lastName: string,
  ): Promise<{ success: boolean; error?: string }> => {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 1000))

    // Check if user already exists
    const existingUser = mockUsers.find((u) => u.email === email)
    if (existingUser) {
      return { success: false, error: "User already exists with this email" }
    }

    // Create new user
    const newUser: User = {
      id: Date.now().toString(),
      email,
      firstName,
      lastName,
      createdAt: new Date().toISOString(),
    }

    // Add to mock users (in a real app, this would be saved to a database)
    mockUsers.push(newUser)

    // Save user to localStorage and state
    localStorage.setItem("user", JSON.stringify(newUser))
    setState({ user: newUser, isLoading: false })

    return { success: true }
  }

  const logout = () => {
    localStorage.removeItem("user")
    setState({ user: null, isLoading: false })
  }

  const getUserOrders = (): Order[] => {
    if (!state.user) return []
    return mockOrders.filter((order) => order.userId === state.user.id)
  }

  return (
    <AuthContext.Provider
      value={{
        user: state.user,
        isLoading: state.isLoading,
        login,
        signup,
        logout,
        getUserOrders,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
