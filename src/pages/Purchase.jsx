import { Link, useLocation, useNavigate } from 'react-router-dom'
import { money, useStore } from '../store'

const Empty = () => <p>Your cart is empty. <Link to="/shop" className="underline">Browse products</Link></p>

export function Cart() {
  const { items, total, setQty } = useStore()
  if (!items.length) return <Empty />
  return (
    <div className="mx-auto max-w-2xl space-y-3">
      {items.map(i => (
        <div key={i.id} className="panel flex flex-wrap items-center gap-3">
          <span className="text-3xl">{i.icon}</span>
          <span className="flex-1">{i.name}<br />{money(i.price)}</span>
          <button className="btn" aria-label="Decrease quantity" onClick={() => setQty(i.id, i.qty - 1)}>−</button>
          <span>{i.qty}</span>
          <button className="btn" aria-label="Increase quantity" disabled={i.qty >= i.stock} onClick={() => setQty(i.id, i.qty + 1)}>+</button>
          <button className="underline" onClick={() => setQty(i.id, 0)}>Remove</button>
        </div>
      ))}
      <p className="text-xl font-semibold">Total: {money(total)}</p>
      <Link to="/checkout" className="btn inline-block">Go to checkout</Link>
    </div>
  )
}

export function Checkout() {
  const { items, total, user, placeOrder } = useStore()
  const navigate = useNavigate()
  if (!items.length) return <Empty />
  const submit = e => {
    e.preventDefault()
    const order = placeOrder(Object.fromEntries(new FormData(e.target)))
    navigate('/confirmation', { state: order })
  }
  return (
    <form onSubmit={submit} className="mx-auto max-w-md space-y-3">
      <h1 className="text-2xl font-semibold">Shipping details</h1>
      {!user && <p>Checking out as a guest. <Link to="/account" className="underline">Log in</Link> to keep order history.</p>}
      <input className="field" name="name" placeholder="Full name" defaultValue={user?.name} required />
      <input className="field" name="address" placeholder="Address" required />
      <input className="field" name="city" placeholder="City" required />
      <input className="field" name="pin" placeholder="PIN code" pattern="[0-9]{6}" title="6 digits" required />
      <input className="field" name="phone" placeholder="Mobile number" pattern="[0-9]{10}" title="10 digits" required />
      <p>Payment: cash on delivery (demo, no money is taken).</p>
      <button className="btn w-full">Place order for {money(total)}</button>
    </form>
  )
}

export function Confirmation() {
  const { state: order } = useLocation()
  if (!order) return <p>No recent order. <Link to="/shop" className="underline">Continue shopping</Link></p>
  return (
    <div className="panel mx-auto max-w-md">
      <h1 className="text-2xl font-semibold">Order placed</h1>
      <p>Order {order.id} for {money(order.total)} will be sent to {order.shipping.city}.</p>
      <Link to="/shop" className="underline">Continue shopping</Link>
    </div>
  )
}
