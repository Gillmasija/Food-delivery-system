import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowRight, CheckCircle2, Clock3, MapPin, Phone } from 'lucide-react'
import useOrders from '../hooks/useOrders'
import { getOrderStatus } from '../utils/orderStatus'
import OrderTracker from '../components/OrderTracker'
import NotFound from './NotFound'

export default function OrderDetails() {
  const { id } = useParams()
  const { getOrder } = useOrders()
  const [tick, setTick] = useState(0)
  useEffect(() => {
    const timer = window.setInterval(() => setTick((value) => value + 1), 5000)
    return () => window.clearInterval(timer)
  }, [])
  const order = getOrder(id)
  if (!order) return <NotFound message="We couldn’t find that order." />
  const status = getOrderStatus(order)
  return <section className="container page-wrap order-detail-page" key={tick}><div className="order-success"><span><CheckCircle2 size={28} /></span><div><span className="eyebrow">Order #{order.id}</span><h1>{status.index === 4 ? 'Your meal has arrived!' : 'You made a delicious choice.'}</h1><p>{status.index === 4 ? 'Enjoy every bite. Thanks for ordering with us.' : 'Your order is in good hands. Here’s the latest.'}</p></div></div><div className="order-detail-grid"><div className="panel tracking-panel"><div className="tracking-title"><div><span className="eyebrow">Live order updates</span><h2>{status.label}</h2></div><span className={`status-pill status-${status.index}`}>{status.label}</span></div><OrderTracker order={order} /><div className="delivery-contact"><span><MapPin size={17} />Delivering to <strong>{order.customer.location}</strong></span><a href="tel:+254700123456"><Phone size={16} /> Need help?</a></div></div><aside className="panel order-summary-detail"><h2>Order summary</h2><div className="detail-order-lines">{order.items.map((item) => <div key={item.id}><span>{item.quantity} × {item.name}</span><strong>KSh {(item.price * item.quantity).toLocaleString()}</strong></div>)}</div><div className="summary-line"><span>Subtotal</span><strong>KSh {order.subtotal.toLocaleString()}</strong></div><div className="summary-line"><span>Delivery</span><strong>{order.deliveryFee ? `KSh ${order.deliveryFee}` : 'Free'}</strong></div><div className="summary-total"><span>Total paid</span><strong>KSh {order.total.toLocaleString()}</strong></div><div className="order-payment"><span>Payment method</span><strong>{order.paymentMethod} <small>(simulated)</small></strong></div><p className="order-date"><Clock3 size={14} /> Placed {new Date(order.createdAt).toLocaleString('en-KE', { dateStyle: 'medium', timeStyle: 'short' })}</p></aside></div><div className="order-detail-actions"><Link to="/orders" className="btn btn-outline">All my orders</Link><Link to="/menu" className="text-link">Order something else <ArrowRight size={16} /></Link></div></section>
}
