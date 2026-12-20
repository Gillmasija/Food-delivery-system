import { Link } from 'react-router-dom'
import { Camera, UsersRound, AtSign, MapPin, Phone, Mail } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-main">
        <div className="footer-about">
          <Link className="brand footer-brand" to="/"><span className="brand-mark"><span>F</span></span><span>Food<span>Express</span></span></Link>
          <p>Good food, good mood. Bringing Nairobi’s favourite flavours right to your door.</p>
          <div className="social-links"><a href="https://instagram.com" aria-label="Instagram"><Camera size={18} /></a><a href="https://facebook.com" aria-label="Facebook"><UsersRound size={18} /></a><a href="https://twitter.com" aria-label="Twitter"><AtSign size={18} /></a></div>
        </div>
        <div><h3>Explore</h3><Link to="/restaurants">Restaurants</Link><Link to="/menu">Popular meals</Link><Link to="/about">About FoodExpress</Link><Link to="/orders">Track an order</Link></div>
        <div><h3>Get in touch</h3><a href="tel:+254700123456"><Phone size={15} /> +254 700 123 456</a><a href="mailto:hello@foodexpress.co.ke"><Mail size={15} /> hello@foodexpress.co.ke</a><span><MapPin size={15} /> Westlands, Nairobi, Kenya</span></div>
        <div className="footer-promo"><span className="eyebrow">Good food is closer</span><h3>Your next favourite meal is one tap away.</h3><Link className="btn btn-primary" to="/restaurants">Order something tasty</Link></div>
      </div>
      <div className="footer-bottom"><div className="container">© {new Date().getFullYear()} FoodExpress Kenya. Made with care in Nairobi.</div></div>
    </footer>
  )
}
