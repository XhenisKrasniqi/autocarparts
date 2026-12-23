
import React, {
  createContext,
  useContext,
  useEffect,
  useState
} from 'react'

import { useAuth } from './AuthContext'

const FavoritesContext = createContext()

export function FavoritesProvider({ children }) {
  const { user } = useAuth()

  const userId = user?.id ? String(user.id) : null

  const [favoriteData, setFavoriteData] = useState(() => {
    if (!userId) {
      return { userId: null, items: [] }
    }

    const saved = localStorage.getItem(`favorites_${userId}`)

    return {
      userId,
      items: saved ? JSON.parse(saved) : []
    }
  })

  // Ngarko Favorites për përdoruesin aktual
  useEffect(() => {
    if (!userId) {
      setFavoriteData({ userId: null, items: [] })
      return
    }

    const saved = localStorage.getItem(`favorites_${userId}`)

    setFavoriteData({
      userId,
      items: saved ? JSON.parse(saved) : []
    })
  }, [userId])

  const favorites =
    favoriteData.userId === userId ? favoriteData.items : []

  // Ruaj Favorites vetëm për përdoruesin përkatës
  useEffect(() => {
    if (!userId || favoriteData.userId !== userId) return

    localStorage.setItem(
      `favorites_${userId}`,
      JSON.stringify(favoriteData.items)
    )
  }, [favoriteData, userId])

  const addToFavorites = (product) => {
    if (!userId) return

    setFavoriteData((prev) => {
      const currentItems =
        prev.userId === userId ? prev.items : []

      const alreadyExists = currentItems.some(
        (item) => String(item.id) === String(product.id)
      )

      if (alreadyExists) return prev

      return {
        userId,
        items: [...currentItems, product]
      }
    })
  }

  const removeFromFavorites = (id) => {
    if (!userId) return

    setFavoriteData((prev) => ({
      userId,
      items: prev.items.filter(
        (item) => String(item.id) !== String(id)
      )
    }))
  }

  const isFavorite = (id) => {
    return favorites.some(
      (item) => String(item.id) === String(id)
    )
  }

  return (
    <FavoritesContext.Provider
      value={{
        favorites,
        addToFavorites,
        removeFromFavorites,
        isFavorite
      }}
    >
      {children}
    </FavoritesContext.Provider>
  )
}

export function useFavorites() {
  return useContext(FavoritesContext)
}
