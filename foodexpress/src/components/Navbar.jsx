import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { Search, ShoppingBag, Menu, X, MapPin, Utensils } from 'lucide-react'
import useCart from '../hooks/useCart'

export default function Navbar() {
  const [query, setQuery] = useState('')
  const [open, setOpen] = useState(false)
  const navigate = useNavigate()
  const { itemCount } = useCart()

  const search = (event) => {
    event.preventDefault()
    navigate(`/menu${query.trim() ? `?q=${encodeURIComponent(query.trim())}` : ''}`)
    setOpen(false)
  }

  return (
    <header className="site-header">
      <div className="nav-top container">
        <Link className="brand" to="/" aria-label="FoodExpress home">
          <span className="brand-mark"><Utensils size={21} /></span>
          <span>Food<span>Express</span></span>
        </Link>
        <div className="delivery-area"><MapPin size={16} /><span>Delivering to</span><strong>Nairobi, Kenya</strong></div>
        <form className="nav-search" onSubmit={search}>
          <Search size={18} />
          <input aria-label="Search meals" placeholder="Search meals or restaurants" value={query} onChange={(event) => setQuery(event.target.value)} />
          <button type="submit">Search</button>
        </form>
        <Link className="cart-button" to="/cart" aria-label={`Cart with ${itemCount} items`}>
          <ShoppingBag size={21} /><span className="cart-label">Your cart</span>
          {itemCount > 0 && <span className="cart-count">{itemCount}</span>}
        </Link>
        <button className="mobile-toggle" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      </div>
      <nav className={`nav-links ${open ? 'is-open' : ''}`}>
        <div className="container nav-links-inner">
          <NavLink to="/" end onClick={() => setOpen(false)}>Home</NavLink>
          <NavLink to="/restaurants" onClick={() => setOpen(false)}>Restaurants</NavLink>
          <NavLink to="/about" onClick={() => setOpen(false)}>About us</NavLink>
          <NavLink to="/contact" onClick={() => setOpen(false)}>Contact</NavLink>
          <NavLink to="/orders" onClick={() => setOpen(false)}>My orders</NavLink>
          <form className="mobile-search" onSubmit={search}><input aria-label="Search meals" placeholder="Search meals..." value={query} onChange={(event) => setQuery(event.target.value)} /><button aria-label="Submit search"><Search size={18} /></button></form>
        </div>
      </nav>
    </header>
  )
}
