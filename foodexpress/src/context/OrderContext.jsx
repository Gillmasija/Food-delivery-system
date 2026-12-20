import { useEffect, useState } from 'react'
import OrderContext from './OrderContextValue'

function loadOrders() {
  try {
    const orders = JSON.parse(localStorage.getItem('foodexpress-orders') || '[]')
    return Array.isArray(orders) ? orders : []
  } catch {
    return []
  }
}

export function OrderProvider({ children }) {
  const [orders, setOrders] = useState(loadOrders)
  useEffect(() => {
    localStorage.setItem('foodexpress-orders', JSON.stringify(orders))
  }, [orders])
  const placeOrder = (order) => {
    const savedOrder = { ...order, id: `FE-${Date.now().toString().slice(-8)}`, createdAt: new Date().toISOString() }
    setOrders((current) => [savedOrder, ...current])
    return savedOrder
  }
  const getOrder = (id) => orders.find((order) => order.id === id)
  return <OrderContext.Provider value={{ orders, placeOrder, getOrder }}>{children}</OrderContext.Provider>
}
