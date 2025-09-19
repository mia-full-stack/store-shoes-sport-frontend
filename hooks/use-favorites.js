"use client"

import { useState, useEffect, useCallback } from "react"

export function useFavorites() {
  const [favorites, setFavorites] = useState([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    const savedFavorites = localStorage.getItem("favorites")
    if (savedFavorites) {
      try {
        setFavorites(JSON.parse(savedFavorites))
      } catch (error) {
        console.error("Error parsing favorites from localStorage:", error)
        setFavorites([])
      }
    }
  }, [])

  const saveFavorites = useCallback((newFavorites) => {
    setFavorites(newFavorites)
    localStorage.setItem("favorites", JSON.stringify(newFavorites))
  }, [])

  const addFavorite = useCallback(
    async (productId) => {
      try {
        setLoading(true)
        const newFavorites = [...favorites, { productId, addedAt: new Date().toISOString() }]
        saveFavorites(newFavorites)
        return true
      } catch (error) {
        console.error("Error adding to favorites:", error)
        throw error
      } finally {
        setLoading(false)
      }
    },
    [favorites, saveFavorites],
  )

  const removeFavorite = useCallback(
    async (productId) => {
      try {
        setLoading(true)
        const newFavorites = favorites.filter((fav) => fav.productId !== productId)
        saveFavorites(newFavorites)
        return true
      } catch (error) {
        console.error("Error removing from favorites:", error)
        throw error
      } finally {
        setLoading(false)
      }
    },
    [favorites, saveFavorites],
  )

  const toggleFavorite = useCallback(
    async (productId) => {
      const isFavorite = favorites.some((fav) => fav.productId === productId)

      if (isFavorite) {
        await removeFavorite(productId)
      } else {
        await addFavorite(productId)
      }
    },
    [favorites, addFavorite, removeFavorite],
  )

  const isFavorite = useCallback(
    (productId) => {
      return favorites.some((fav) => fav.productId === productId)
    },
    [favorites],
  )

  return {
    favorites,
    loading,
    addFavorite,
    removeFavorite,
    toggleFavorite,
    isFavorite,
  }
}
