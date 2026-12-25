
import React, {
  createContext,
  useContext,
  useEffect,
  useState
} from 'react'

import { useAuth } from './AuthContext'

const CartContext = createContext()

export function CartProvider({ children }) {
  const { user } = useAuth()
  const userId = user?.id ? String(user.id) : null

  const [cartData, setCartData] = useState({
    userId: null,
    items: []
  })

  useEffect(() => {
    if (!userId) {
      setCartData({ userId: null, items: [] })
      return
    }

    const saved = localStorage.getItem(`cart_${userId}`)

    setCartData({
      userId,
      items: saved ? JSON.parse(saved) : []
    })
  }, [userId])

  const cart =
    cartData.userId === userId ? cartData.items : []

  useEffect(() => {
    if (!userId || cartData.userId !== userId) return

    localStorage.setItem(
      `cart_${userId}`,
      JSON.stringify(cartData.items)
    )
  }, [cartData, userId])

  const addToCart = (product) => {
    if (!userId) return

    setCartData((prev) => {
      const items = prev.userId === userId ? prev.items : []

      const existingProduct = items.find(
        (item) => String(item.id) === String(product.id)
      )

      if (existingProduct) {
        return {
          userId,
          items: items.map((item) =>
            String(item.id) === String(product.id)
              ? { ...item, quantity: item.quantity + 1 }
              : item
          )
        }
      }

      return {
        userId,
        items: [...items, { ...product, quantity: 1 }]
      }
    })
  }

  const removeFromCart = (id) => {
    if (!userId) return

    setCartData((prev) => ({
      userId,
      items: prev.items.filter(
        (item) => String(item.id) !== String(id)
      )
    }))
  }

  const increaseQuantity = (id) => {
    if (!userId) return

    setCartData((prev) => ({
      userId,
      items: prev.items.map((item) =>
        String(item.id) === String(id)
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    }))
  }

  const decreaseQuantity = (id) => {
    if (!userId) return

    setCartData((prev) => ({
      userId,
      items: prev.items
        .map((item) =>
          String(item.id) === String(id)
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    }))
  }

  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  )

  const cartTotal = cart.reduce(
    (total, item) => total + Number(item.price) * item.quantity,
    0
  )

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        increaseQuantity,
        decreaseQuantity,
        cartCount,
        cartTotal
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  return useContext(CartContext)
}
