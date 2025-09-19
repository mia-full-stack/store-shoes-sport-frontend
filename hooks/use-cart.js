"use client"

import { createContext, useContext, useState, useEffect } from "react"
import { addToCart as apiAddToCart, fetchCart, updateCartItem, removeFromCart } from "@/lib/api"

const CartContext = createContext()

function generateSessionId() {
  return `session-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
}

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState([])
  const [loading, setLoading] = useState(false)
  const [sessionId, setSessionId] = useState("")
  const [isClient, setIsClient] = useState(false)

  useEffect(() => {
    setIsClient(true)
  }, [])

  useEffect(() => {
    if (!isClient) return

    let storedSessionId = localStorage.getItem("cart-session-id")
    if (!storedSessionId) {
      storedSessionId = generateSessionId()
      localStorage.setItem("cart-session-id", storedSessionId)
    }
    setSessionId(storedSessionId)
  }, [isClient])

  useEffect(() => {
    if (sessionId) {
      loadCart()
    }
  }, [sessionId])

  const loadCart = async () => {
    if (!sessionId) return

    try {
      setLoading(true)
      const response = await fetchCart(sessionId)
      setCartItems(response.items || [])
    } catch (error) {
      console.error("Failed to load cart:", error)
      setCartItems([])
    } finally {
      setLoading(false)
    }
  }

  const addToCart = async (productId, quantity, size, color) => {
    if (!sessionId) return

    try {
      console.log("[v0] Adding to cart:", { productId, quantity, size, color })
      await apiAddToCart(sessionId, productId, quantity, size, color)
      await loadCart() // Reload cart to get updated data
      console.log("[v0] Successfully added to cart")
    } catch (error) {
      console.error("Failed to add to cart:", error)
    }
  }

  const updateQuantity = async (itemId, quantity) => {
    try {
      await updateCartItem(itemId, quantity)
      await loadCart()
    } catch (error) {
      console.error("Failed to update cart:", error)
    }
  }

  const removeItem = async (itemId) => {
    try {
      await removeFromCart(itemId)
      await loadCart()
    } catch (error) {
      console.error("Failed to remove from cart:", error)
    }
  }

  const getTotalPrice = () => {
    return cartItems.reduce((total, item) => {
      return total + (item.product?.price || 0) * item.quantity
    }, 0)
  }

  const getTotalItems = () => {
    return cartItems.reduce((total, item) => total + item.quantity, 0)
  }

  return (
    <CartContext.Provider
      value={{
        cartItems,
        loading,
        sessionId,
        addToCart,
        updateQuantity,
        removeItem,
        getTotalPrice,
        getTotalItems,
        loadCart,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const context = useContext(CartContext)
  if (!context) {
    throw new Error("useCart must be used within a CartProvider")
  }
  return context
}
