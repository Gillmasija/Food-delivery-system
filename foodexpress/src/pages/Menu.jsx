import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import FoodCard from '../components/FoodCard'
import SearchBar from '../components/SearchBar'
import CategoryCard from '../components/CategoryCard'
import { categories, foods } from '../data/foodData'
import { restaurants } from '../data/restaurantData'

export default function Menu() {
  const [params, setParams] = useSearchParams()
  const [query, setQuery] = useState(params.get('q') || '')
  const selected = params.get('category') || 'All'
  const filtered = useMemo(() => foods.filter((food) => {
    const restaurant = restaurants.find((item) => item.id === food.restaurantId)
    const matchesText = `${food.name} ${food.description} ${restaurant?.name || ''}`.toLowerCase().includes(query.toLowerCase())
    return matchesText && (selected === 'All' || food.category === selected)
  }), [query, selected])
  const selectCategory = (category) => {
    const next = new URLSearchParams(params)
    if (category === 'All') next.delete('category')
    else next.set('category', category)
    setParams(next)
  }
  return <section className="container page-wrap"><div className="page-intro"><span className="eyebrow">Fresh from the kitchen</span><h1>Good things on the menu</h1><p>Explore a little something for every kind of craving.</p></div><div className="listing-tools"><SearchBar value={query} onChange={setQuery} placeholder="Search dishes or restaurants" /><div className="category-filters">{categories.map((category) => <CategoryCard key={category.name} category={category} selected={selected === category.name} onClick={() => selectCategory(category.name)} />)}</div></div><div className="menu-results-heading"><h2>{selected === 'All' ? 'All the good stuff' : `${selected} favourites`}</h2><span>{filtered.length} {filtered.length === 1 ? 'dish' : 'dishes'}</span></div>{filtered.length ? <div className="grid food-grid listing-grid">{filtered.map((food) => <FoodCard key={food.id} food={food} />)}</div> : <div className="empty-state"><h2>No dishes found</h2><p>Try another search or category.</p><button className="btn btn-outline" onClick={() => { setQuery(''); selectCategory('All') }}>Show all meals</button></div>}</section>
}
