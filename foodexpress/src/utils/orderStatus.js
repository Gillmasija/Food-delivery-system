const statusNames = ['Order placed', 'Restaurant accepted order', 'Food is being prepared', 'Rider picked up order', 'Order delivered']

export function getOrderStatus(order) {
  const elapsed = Math.max(0, Date.now() - new Date(order.createdAt).getTime())
  const index = Math.min(statusNames.length - 1, Math.floor(elapsed / 30000))
  return { index, label: statusNames[index] }
}
