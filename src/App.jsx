import { Link, Route, Routes, useNavigate } from 'react-router-dom'
import { useStore } from './store'
import { Home, Shop, Product, Wishlist } from './pages/Catalog'
import { Cart, Checkout, Confirmation } from './pages/Purchase'
import Account from './pages/Account'

export default function App() {
  const { count, user, dark, setDark } = useStore()
  const navigate = useNavigate()
  const search = e => {
    e.preventDefault()
    navigate('/shop?q=' + encodeURIComponent(new FormData(e.target).get('q')))
  }
  return (
    <>
      <header className="border-b border-slate-200 dark:border-slate-700">
        <nav className="mx-auto flex max-w-6xl flex-wrap items-center gap-4 p-4">
          <Link to="/" className="text-xl font-bold text-teal-700 dark:text-teal-400">ShopEase</Link>
          <form onSubmit={search} className="order-last w-full sm:order-none sm:w-64">
            <input name="q" className="field" placeholder="Search name or category" aria-label="Search products" />
          </form>
          <div className="ml-auto flex flex-wrap gap-4">
            <Link to="/">Home</Link><Link to="/shop">Shop</Link><Link to="/wishlist">Wishlist</Link>
            <Link to="/cart">Cart ({count})</Link>
            <Link to="/account">{user ? user.name : 'Log in'}</Link>
            <button onClick={() => setDark(!dark)}>{dark ? 'Light mode' : 'Dark mode'}</button>
          </div>
        </nav>
      </header>
      <main className="mx-auto max-w-6xl p-4">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/product/:id" element={<Product />} />
          <Route path="/wishlist" element={<Wishlist />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/confirmation" element={<Confirmation />} />
          <Route path="/account" element={<Account />} />
          <Route path="*" element={<p>Page not found. <Link to="/" className="underline">Go home</Link></p>} />
        </Routes>
      </main>
    </>
  )
}
