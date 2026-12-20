import { Link } from 'react-router-dom'
import { ArrowLeft, Search } from 'lucide-react'

export default function NotFound({ message = 'This page seems to have wandered off.' }) {
  return <section className="container not-found"><span className="empty-icon"><Search /></span><span className="eyebrow">404 · Lost in the menu</span><h1>{message}</h1><p>Let’s get you back to something delicious.</p><Link className="btn btn-primary" to="/"><ArrowLeft size={17} /> Back home</Link></section>
}
