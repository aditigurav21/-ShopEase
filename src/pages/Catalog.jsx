import { Link, useParams, useSearchParams } from 'react-router-dom'
import { money, useStore } from '../store'

// Placeholder artwork; swap for real product photos.
const Picture = ({ p, size = 'h-40 text-7xl' }) => (
  <div role="img" aria-label={p.name} className={`flex items-center justify-center rounded-md bg-teal-50 dark:bg-slate-700 ${size}`}>{p.icon}</div>
)

function Card({ p }) {
  const { cart, setQty, wishlist, toggleWish } = useStore()
  return (
    <article className="panel flex flex-col gap-2">
      <Link to={`/product/${p.id}`}><Picture p={p} /><h3 className="mt-2 font-semibold">{p.name}</h3></Link>
      <p className="text-sm">{p.description}</p>
      <p>{money(p.price)}, rated {p.rating} ★</p>
      <p className="text-sm">{p.stock ? 'In stock' : 'Out of stock'}</p>
      <button className="btn mt-auto" disabled={(cart[p.id] ?? 0) >= p.stock} onClick={() => setQty(p.id, (cart[p.id] ?? 0) + 1)}>Add to cart</button>
      <button className="text-sm underline" onClick={() => toggleWish(p.id)}>{wishlist.includes(p.id) ? 'Remove from wishlist' : 'Save to wishlist'}</button>
    </article>
  )
}

const Grid = ({ list, empty }) => list.length
  ? <div className="grid-products">{list.map(p => <Card key={p.id} p={p} />)}</div>
  : <p>{empty}</p>

export function Home() {
  const { products } = useStore()
  return (
    <>
      <section className="my-8">
        <h1 className="mb-3 text-4xl font-bold">Everyday things, fairly priced.</h1>
        <Link to="/shop" className="btn inline-block">Browse all products</Link>
      </section>
      <h2 className="mb-4 text-2xl font-semibold">Featured products</h2>
      <Grid list={products.filter(p => p.rating >= 4.3)} />
    </>
  )
}

export function Shop() {
  const { products } = useStore()
  const [params, setParams] = useSearchParams()
  const get = (k, d = '') => params.get(k) ?? d
  const set = (k, v) => { const next = new URLSearchParams(params); next.set(k, v); setParams(next) }
  const q = get('q').toLowerCase(), cat = get('cat'), max = Number(get('max')) || Infinity
  const min = Number(get('rating')), sort = get('sort')
  const list = products
    .filter(p => (p.name + ' ' + p.category).toLowerCase().includes(q) && (!cat || p.category === cat) && p.price <= max && p.rating >= min)
    .sort((a, b) => sort === 'low' ? a.price - b.price : sort === 'high' ? b.price - a.price : sort === 'rating' ? b.rating - a.rating : 0)
  const select = (key, label, options) => (
    <select className="field sm:w-48" aria-label={label} value={get(key)} onChange={e => set(key, e.target.value)}>
      <option value="">{label}</option>
      {options.map(([v, t]) => <option key={v} value={v}>{t}</option>)}
    </select>
  )
  return (
    <>
      <div className="mb-4 flex flex-col gap-2 sm:flex-row">
        {select('cat', 'All categories', [...new Set(products.map(p => p.category))].map(c => [c, c]))}
        {select('max', 'Any price', [[1000, 'Up to ₹1,000'], [2500, 'Up to ₹2,500'], [4000, 'Up to ₹4,000']])}
        {select('rating', 'Any rating', [[4, '4 ★ and up'], [4.5, '4.5 ★ and up']])}
        {select('sort', 'Sort: default', [['low', 'Price: low to high'], ['high', 'Price: high to low'], ['rating', 'Top rated']])}
      </div>
      <Grid list={list} empty="No products match. Clear a filter or search for something else." />
    </>
  )
}

export function Product() {
  const { id } = useParams()
  const { products } = useStore()
  const p = products.find(x => x.id === Number(id))
  if (!p) return <p>Product not found.</p>
  return (
    <div className="grid gap-6 md:grid-cols-2">
      <Picture p={p} size="h-80 text-9xl" />
      <div><p className="mb-3">Category: {p.category}. Units available: {p.stock}.</p><Card p={p} /></div>
    </div>
  )
}

export function Wishlist() {
  const { products, wishlist } = useStore()
  return <Grid list={products.filter(p => wishlist.includes(p.id))} empty="Your wishlist is empty. Save products from the shop." />
}
