import { useMemo, useState } from 'react'
import { restaurants } from '../data/restaurantData'
import RestaurantCard from '../components/RestaurantCard'
import SearchBar from '../components/SearchBar'

const cuisines = ['All', 'Kenyan', 'Pizza', 'chicken', 'Healthy']

export default function Restaurants() {
  const [query, setQuery] = useState('')
  const [cuisine, setCuisine] = useState('All')
  const filtered = useMemo(() => restaurants.filter((restaurant) => {
    const matchesText = `${restaurant.name} ${restaurant.category} ${restaurant.location}`.toLowerCase().includes(query.toLowerCase())
    return matchesText && (cuisine === 'All' || restaurant.category.toLowerCase().includes(cuisine.toLowerCase()))
  }), [query, cuisine])
  return <section className="container page-wrap"><div className="page-intro"><span className="eyebrow">Nairobi, on a plate</span><h1>Find your next favourite</h1><p>Great local kitchens, right around the corner.</p></div><div className="listing-tools"><SearchBar value={query} onChange={setQuery} placeholder="Search restaurants, cuisines or neighbourhoods" /><div className="filter-chips">{cuisines.map((item) => <button key={item} onClick={() => setCuisine(item)} className={`filter-chip ${cuisine === item ? 'active' : ''}`}>{item === 'All' ? 'All spots' : item}</button>)}</div></div>{filtered.length ? <div className="grid restaurant-grid listing-grid">{filtered.map((restaurant) => <RestaurantCard key={restaurant.id} restaurant={restaurant} />)}</div> : <div className="empty-state"><h2>No kitchens found</h2><p>Try another search or choose a different cuisine.</p><button className="btn btn-outline" onClick={() => { setQuery(''); setCuisine('All') }}>Clear filters</button></div>}</section>
}
