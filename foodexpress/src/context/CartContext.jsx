import { useEffect, useMemo, useState } from 'react'
import CartContext from './CartContextValue'

function getStoredCart() {
  try {
    const stored = JSON.parse(localStorage.getItem('foodexpress-cart') || '[]')
    return Array.isArray(stored) ? stored : []
  } catch {
    return []
  }
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(getStoredCart)

  useEffect(() => {
    localStorage.setItem('foodexpress-cart', JSON.stringify(items))
  }, [items])

  const addItem = (food) => setItems((current) => {
    const found = current.find((item) => item.id === food.id)
    return found
      ? current.map((item) => item.id === food.id ? { ...item, quantity: item.quantity + 1 } : item)
      : [...current, { ...food, quantity: 1 }]
  })
  const updateQuantity = (id, quantity) => setItems((current) => quantity < 1
    ? current.filter((item) => item.id !== id)
    : current.map((item) => item.id === id ? { ...item, quantity } : item))
  const removeItem = (id) => setItems((current) => current.filter((item) => item.id !== id))
  const clearCart = () => setItems([])
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0)
  const value = useMemo(() => ({ items, addItem, updateQuantity, removeItem, clearCart, subtotal, itemCount }), [items, subtotal, itemCount])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

