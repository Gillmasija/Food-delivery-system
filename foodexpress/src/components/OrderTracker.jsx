import { Check, ClipboardList, CookingPot, Bike, PackageCheck, Store } from 'lucide-react'
import { getOrderStatus } from '../utils/orderStatus'

const stages = [
  { title: 'Order placed', detail: 'We have your order', Icon: ClipboardList },
  { title: 'Accepted', detail: 'Restaurant confirmed', Icon: Store },
  { title: 'Preparing', detail: 'Freshly made for you', Icon: CookingPot },
  { title: 'On the way', detail: 'Rider is heading over', Icon: Bike },
  { title: 'Delivered', detail: 'Enjoy your meal!', Icon: PackageCheck },
]

export default function OrderTracker({ order }) {
  const active = getOrderStatus(order).index
  return <div className="order-tracker">{stages.map(({ title, detail, Icon }, index) => <div className={`tracker-step ${index <= active ? 'complete' : ''} ${index === active ? 'current' : ''}`} key={title}><span className="tracker-icon">{index < active ? <Check size={18} /> : <Icon size={18} />}</span><div><strong>{title}</strong><small>{index <= active ? detail : 'Coming up'}</small></div></div>)}</div>
}
