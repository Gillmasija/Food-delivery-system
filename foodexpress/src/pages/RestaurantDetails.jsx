import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, Clock3, MapPin, Star } from 'lucide-react'
import { restaurants } from '../data/restaurantData'
import { foods } from '../data/foodData'
import FoodCard from '../components/FoodCard'
import NotFound from './NotFound'

export default function RestaurantDetails() {
  const { id } = useParams()
  const restaurant = restaurants.find((item) => item.id === id)
  if (!restaurant) return <NotFound />
  const menu = foods.filter((food) => food.restaurantId === restaurant.id)
  return <div className="container page-wrap"><Link to="/restaurants" className="back-link"><ArrowLeft size={17} /> Back to restaurants</Link><section className="restaurant-hero"><img src={restaurant.image} alt={restaurant.name} /><div className="restaurant-hero-copy"><span className="eyebrow">{restaurant.category}</span><h1>{restaurant.name}</h1><p>Serving Nairobi with fresh, flavour-packed favourites.</p><div className="restaurant-detail-meta"><span><MapPin size={16} />{restaurant.location}</span><span><Star size={16} fill="currentColor" />{restaurant.rating} rating</span><span><Clock3 size={16} />{restaurant.time}</span></div><small>Minimum order KSh {restaurant.minimum}</small></div></section><div className="section-heading menu-heading"><div><span className="eyebrow">Made fresh for you</span><h2>Our menu</h2></div></div>{menu.length ? <div className="grid food-grid">{menu.map((food) => <FoodCard key={food.id} food={food} />)}</div> : <div className="empty-state"><h2>Menu coming soon</h2></div>}</div>
}
