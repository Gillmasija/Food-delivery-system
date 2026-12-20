import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react'
import useCart from '../hooks/useCart'
import useOrders from '../hooks/useOrders'

const deliveryFeeFor = (subtotal) => subtotal >= 2000 ? 0 : 180
const money = (amount) => `KSh ${amount.toLocaleString()}`

export default function Checkout() {
  const { items, subtotal, clearCart } = useCart()
  const { placeOrder } = useOrders()
  const navigate = useNavigate()
  const [paymentMethod, setPaymentMethod] = useState('M-Pesa')
  if (!items.length) return <section className="container page-wrap"><div className="empty-state"><span className="empty-icon"><CheckCircle2 /></span><h2>Nothing to check out just yet</h2><p>Add something delicious to your cart first.</p><Link className="btn btn-primary" to="/menu">Browse the menu</Link></div></section>
  const deliveryFee = deliveryFeeFor(subtotal)
  const handleSubmit = (event) => {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const order = placeOrder({
      customer: { name: formData.get('name'), phone: formData.get('phone'), email: formData.get('email'), location: formData.get('location'), instructions: formData.get('instructions') },
      items: items.map((item) => ({ ...item })),
      subtotal,
      deliveryFee,
      total: subtotal + deliveryFee,
      paymentMethod,
    })
    clearCart()
    navigate(`/orders/${order.id}`)
  }
  return <section className="container page-wrap"><div className="page-intro"><span className="eyebrow">Almost there</span><h1>Delivery details</h1><p>Where should we bring all that goodness?</p></div><form className="checkout-layout" onSubmit={handleSubmit}><div className="checkout-form panel"><div className="form-section"><div className="form-section-heading"><span>01</span><div><h2>Your details</h2><p>We’ll use these to keep you updated.</p></div></div><div className="form-grid"><label className="field full-field">Full name<input name="name" autoComplete="name" placeholder="e.g. Wanjiku Mwangi" required minLength="2" /></label><label className="field">Phone number<input name="phone" type="tel" autoComplete="tel" placeholder="+254 7XX XXX XXX" required pattern="^(\\+254|0)[17][0-9]{8}$" title="Enter a valid Kenyan mobile number, e.g. 0712345678" /></label><label className="field">Email address<input name="email" type="email" autoComplete="email" placeholder="you@example.com" required /></label><label className="field full-field">Delivery location<input name="location" autoComplete="street-address" placeholder="Building, street, neighbourhood" required minLength="5" /></label><label className="field full-field">Delivery instructions <span className="optional">(optional)</span><textarea name="instructions" rows="3" placeholder="Gate code, landmarks or anything else we should know" /></label></div></div><div className="form-section payment-section"><div className="form-section-heading"><span>02</span><div><h2>How would you like to pay?</h2><p>Simulation only — no payment will be collected.</p></div></div><label className={`payment-option ${paymentMethod === 'M-Pesa' ? 'chosen' : ''}`}><input type="radio" name="payment" checked={paymentMethod === 'M-Pesa'} onChange={() => setPaymentMethod('M-Pesa')} /><span className="payment-symbol mpesa">M</span><span><strong>M-Pesa</strong><small>Pay on delivery · simulated</small></span><i /></label><label className={`payment-option ${paymentMethod === 'Cash on Delivery' ? 'chosen' : ''}`}><input type="radio" name="payment" checked={paymentMethod === 'Cash on Delivery'} onChange={() => setPaymentMethod('Cash on Delivery')} /><span className="payment-symbol cash">KSh</span><span><strong>Cash on delivery</strong><small>Pay your rider when your order arrives</small></span><i /></label></div></div><aside className="summary-card panel checkout-summary"><h2>Your order</h2><div className="checkout-order-items">{items.map((item) => <div key={item.id}><span>{item.quantity} × {item.name}</span><strong>{money(item.price * item.quantity)}</strong></div>)}</div><div className="summary-line"><span>Subtotal</span><strong>{money(subtotal)}</strong></div><div className="summary-line"><span>Delivery fee</span><strong>{deliveryFee ? money(deliveryFee) : 'Free'}</strong></div><div className="summary-total"><span>Total</span><strong>{money(subtotal + deliveryFee)}</strong></div><button className="btn btn-primary checkout-link" type="submit">Place my order <ArrowRight size={17} /></button><p className="secure-note">By placing your order, you agree to our demo delivery terms.</p><Link to="/cart" className="back-to-cart"><ArrowLeft size={15} /> Edit your cart</Link></aside></form></section>
}
