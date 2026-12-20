import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, Clock3, MapPin, ShieldCheck, Star, Truck } from 'lucide-react'
import FoodCard from '../components/FoodCard'
import RestaurantCard from '../components/RestaurantCard'
import { categories, foods } from '../data/foodData'
import { restaurants } from '../data/restaurantData'

export default function Home() {
  return (
    <>
      <section className="hero-section">
        <div className="container hero-content">
          <div className="hero-copy">
            <div className="hero-location"><MapPin size={15} /> Nairobi’s favourite food, delivered</div>
            <h1>Delicious Food<br /><span>Delivered</span><br />To Your Door.</h1>
            <p>Your city, served fresh. Discover the best local kitchens and get the good stuff delivered to your door.</p>
            <div className="hero-actions"><Link to="/restaurants" className="btn btn-primary">Explore restaurants <ArrowRight size={18} /></Link><Link to="/menu" className="hero-text-link">Browse the menu <ArrowUpRight size={16} /></Link></div>
            <div className="hero-proof"><div className="avatar-stack"><span>👩🏽</span><span>👨🏾</span><span>👩🏿</span><span>😊</span></div><div><div className="hero-stars"><Star size={14} fill="currentColor" /> 4.9 <span>(2,400+ happy foodies)</span></div><small>Loved by hungry Nairobians</small></div></div>
          </div>
          <div className="hero-visual">
            <img className="hero-food" src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=1100&q=90" alt="Freshly prepared colourful meal bowl" />
            <div className="hero-float float-delivery"><span className="float-icon"><Truck size={20} /></span><div><strong>At your door</strong><small>In about 30 minutes</small></div></div>
            <div className="hero-float float-fresh"><span>🥗</span><strong>Always fresh</strong></div>
            <div className="hero-image-note">Made with love in Nairobi <span>♥</span></div>
          </div>
          <div className="hero-bottom-note"><span className="hero-squiggle">✳</span> Hungry? We’ve got you.</div>
        </div>
      </section>

      <section className="category-section">
        <div className="container">
          <div className="section-heading"><div><span className="eyebrow">What are you craving?</span><h2>Find your kind of delicious</h2></div><Link className="text-link" to="/menu">See all meals <ArrowRight size={16} /></Link></div>
          <div className="home-categories">{categories.slice(1).map((category, index) => <Link className={`home-category category-color-${index}`} key={category.name} to={`/menu?category=${encodeURIComponent(category.name)}`}><span>{category.emoji}</span><strong>{category.name}</strong><small>Explore favourites</small></Link>)}</div>
        </div>
      </section>

      <section className="section soft-section">
        <div className="container">
          <div className="section-heading"><div><span className="eyebrow">Good things nearby</span><h2>Restaurants worth the craving</h2><p>Local favourites, ready to make your day.</p></div><Link className="text-link" to="/restaurants">Explore all <ArrowRight size={16} /></Link></div>
          <div className="grid restaurant-grid">{restaurants.filter((restaurant) => restaurant.featured).map((restaurant) => <RestaurantCard key={restaurant.id} restaurant={restaurant} />)}</div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-heading"><div><span className="eyebrow">The people’s picks</span><h2>Popular right now</h2><p>Big flavour. Little wait. Excellent choice.</p></div><Link className="text-link" to="/menu">All dishes <ArrowRight size={16} /></Link></div>
          <div className="grid food-grid">{foods.filter((food) => food.popular).map((food) => <FoodCard key={food.id} food={food} />)}</div>
        </div>
      </section>

      <section className="container offer-band">
        <div className="offer-copy"><span className="offer-sticker">A little treat</span><span className="eyebrow">Your first order, sorted</span><h2>Take 20% off<br />your first feast.</h2><p>Fresh flavours and a little something off the bill. Use code <strong>FIRSTBITE</strong> at checkout.</p><Link to="/restaurants" className="btn btn-primary">Find your first bite <ArrowRight size={17} /></Link><small>*Promo is a demo offer; no code redemption required.</small></div>
        <div className="offer-image"><img src="https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=85" alt="A table filled with fresh colourful food" /><div className="offer-badge">20%<small>OFF</small></div></div>
      </section>

      <section className="section why-section">
        <div className="container">
          <div className="center-heading"><span className="eyebrow">Your neighbourhood, delivered</span><h2>More than a meal run</h2><p>FoodExpress makes every order feel easy, warm and worth it.</p></div>
          <div className="benefit-grid"><div><span className="benefit-icon"><Clock3 /></span><h3>On your time</h3><p>Thoughtful delivery estimates so you can plan your next bite.</p></div><div><span className="benefit-icon"><ShieldCheck /></span><h3>Good food, handled well</h3><p>From the kitchen to your doorstep, care comes standard.</p></div><div><span className="benefit-icon"><MapPin /></span><h3>Made for Nairobi</h3><p>Local kitchens and familiar favourites from across the city.</p></div></div>
        </div>
      </section>

      <section className="section testimonials">
        <div className="container">
          <div className="center-heading"><span className="eyebrow">Don’t just take our word</span><h2>Love at first bite</h2></div>
          <div className="testimonial-grid"><article><div className="testimonial-stars">★★★★★</div><p>“The pilau was just like home, and it arrived still warm. This is my new Friday ritual.”</p><div className="testimonial-person"><span>👩🏽</span><div><strong>Wanjiku M.</strong><small>Kilimani, Nairobi</small></div></div></article><article><div className="testimonial-stars">★★★★★</div><p>“Finally, one place for my favourite local spots. Ordering for the whole office is a breeze.”</p><div className="testimonial-person"><span>👨🏾</span><div><strong>Brian K.</strong><small>Westlands, Nairobi</small></div></div></article><article><div className="testimonial-stars">★★★★★</div><p>“Fast, friendly, and the burger was incredible. I love supporting the neighbourhood kitchens.”</p><div className="testimonial-person"><span>👩🏿</span><div><strong>Amina N.</strong><small>Ngara, Nairobi</small></div></div></article></div>
        </div>
      </section>
    </>
  )
}
