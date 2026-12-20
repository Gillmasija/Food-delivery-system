import { Link } from 'react-router-dom'
import { Clock3, MapPin, Star, ArrowUpRight } from 'lucide-react'

export default function RestaurantCard({ restaurant }) {
  return (
    <article className="restaurant-card">
      <Link to={`/restaurants/${restaurant.id}`} className="restaurant-photo"><img src={restaurant.image} alt={restaurant.name} loading="lazy" /><span className="restaurant-rating"><Star size={14} fill="currentColor" /> {restaurant.rating}</span></Link>
      <div className="restaurant-card-body">
        <div className="restaurant-card-title"><div><h3>{restaurant.name}</h3><p>{restaurant.category}</p></div><Link to={`/restaurants/${restaurant.id}`} className="round-arrow" aria-label={`View ${restaurant.name}`}><ArrowUpRight size={18} /></Link></div>
        <div className="restaurant-meta"><span><MapPin size={14} />{restaurant.location}</span><span><Clock3 size={14} />{restaurant.time}</span></div>
        <div className="restaurant-minimum">Min. order <strong>KSh {restaurant.minimum}</strong></div>
      </div>
    </article>
  )
}
