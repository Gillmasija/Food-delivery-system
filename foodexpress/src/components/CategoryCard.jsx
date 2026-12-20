export default function CategoryCard({ category, selected, onClick }) {
  return <button className={`category-chip ${selected ? 'selected' : ''}`} onClick={onClick}><span>{category.emoji}</span>{category.name}</button>
}
