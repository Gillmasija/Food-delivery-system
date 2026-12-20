import { Plus, Star } from 'lucide-react'
import { restaurants } from '../data/restaurantData'
import useCart from '../hooks/useCart'

export default function FoodCard({ food }) {
  const { addItem } = useCart()
  const restaurant = restaurants.find((item) => item.id === food.restaurantId)
  return (
    <article className="food-card">
      <div className="food-image-wrap"><img src={food.image} alt={food.name} loading="lazy" />{food.popular && <span className="food-tag">Popular</span>}</div>
      <div className="food-card-body">
        <div className="food-title-row"><h3>{food.name}</h3><span className="food-rating"><Star size={13} fill="currentColor" /> 4.8</span></div>
        <p>{food.description}</p>
        <span className="food-restaurant">{restaurant?.name || 'FoodExpress kitchen'}</span>
        <div className="food-card-bottom"><strong>KSh {food.price.toLocaleString()}</strong><button className="add-button" onClick={() => addItem(food)} aria-label={`Add ${food.name} to cart`}><Plus size={19} /><span>Add</span></button></div>
      </div>
    </article>
  )
}
