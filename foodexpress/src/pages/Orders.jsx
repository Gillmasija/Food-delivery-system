import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ClipboardList, Clock3 } from 'lucide-react'
import useOrders from '../hooks/useOrders'
import { getOrderStatus } from '../utils/orderStatus'

export default function Orders() {
  const { orders } = useOrders()
  const [, setTick] = useState(0)
  useEffect(() => {
    const timer = window.setInterval(() => setTick((tick) => tick + 1), 5000)
    return () => window.clearInterval(timer)
  }, [])
  return <section className="container page-wrap"><div className="page-intro"><span className="eyebrow">Your FoodExpress history</span><h1>My orders</h1><p>All your delicious decisions, in one place.</p></div>{orders.length ? <div className="orders-list">{orders.map((order) => { const status = getOrderStatus(order); return <article className="order-list-card panel" key={order.id}><div className="order-list-head"><div><span className="eyebrow">Order #{order.id}</span><h2>{order.items.map((item) => item.name).join(', ')}</h2><p><Clock3 size={14} /> {new Date(order.createdAt).toLocaleString('en-KE', { dateStyle: 'medium', timeStyle: 'short' })}</p></div><span className={`status-pill status-${status.index}`}>{status.label}</span></div><div className="order-list-bottom"><span>{order.items.reduce((sum, item) => sum + item.quantity, 0)} items · {order.paymentMethod}</span><strong>KSh {order.total.toLocaleString()}</strong><Link to={`/orders/${order.id}`} className="text-link">View order <ArrowRight size={15} /></Link></div></article> })}</div> : <div className="empty-state"><span className="empty-icon"><ClipboardList /></span><h2>No orders just yet</h2><p>Once you place your first order, you’ll find it here.</p><Link className="btn btn-primary" to="/restaurants">Discover restaurants <ArrowRight size={17} /></Link></div>}</section>
}
