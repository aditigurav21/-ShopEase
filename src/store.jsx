// Global state (Context API), persisted in localStorage.
import { createContext, useContext, useEffect, useState } from 'react'
import products from './products.json'

const Store = createContext(null)
export const useStore = () => useContext(Store)
export const money = n => '₹' + n.toLocaleString('en-IN')

function useSaved(key, initial) {
  const [value, setValue] = useState(() => {
    try { return JSON.parse(localStorage.getItem(key)) ?? initial } catch { return initial }
  })
  useEffect(() => localStorage.setItem(key, JSON.stringify(value)), [key, value])
  return [value, setValue]
}

// Demo-only hashing. A real store must authenticate on a server.
async function hash(text) {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text))
  return [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, '0')).join('')
}

export function StoreProvider({ children }) {
  const [cart, setCart] = useSaved('cart', {})          // { productId: quantity }
  const [wishlist, setWishlist] = useSaved('wishlist', [])
  const [users, setUsers] = useSaved('users', [])
  const [email, setEmail] = useSaved('session', null)
  const [orders, setOrders] = useSaved('orders', [])
  const [dark, setDark] = useSaved('dark', false)
  useEffect(() => { document.documentElement.classList.toggle('dark', dark) }, [dark])

  const user = users.find(u => u.email === email)
  const items = products.filter(p => cart[p.id]).map(p => ({ ...p, qty: cart[p.id] }))
  const total = items.reduce((sum, i) => sum + i.price * i.qty, 0)
  const count = items.reduce((sum, i) => sum + i.qty, 0)

  const setQty = (id, qty) => setCart(c => {
    const stock = products.find(p => p.id === id).stock
    const next = { ...c, [id]: Math.min(Math.max(qty, 0), stock) }
    if (!next[id]) delete next[id]
    return next
  })
  const toggleWish = id => setWishlist(w => w.includes(id) ? w.filter(x => x !== id) : [...w, id])

  async function signup(name, mail, password) {
    const id = mail.trim().toLowerCase()
    if (users.some(u => u.email === id)) throw new Error('This email already has an account. Log in instead.')
    const passwordHash = await hash(password)
    setUsers([...users, { name, email: id, passwordHash }])
    setEmail(id)
  }
  async function login(mail, password) {
    const id = mail.trim().toLowerCase()
    const passwordHash = await hash(password)
    if (!users.some(u => u.email === id && u.passwordHash === passwordHash)) throw new Error('Email or password is incorrect.')
    setEmail(id)
  }
  const logout = () => setEmail(null)
  const updateName = name => setUsers(users.map(u => u.email === email ? { ...u, name } : u))

  function placeOrder(shipping) {
    const order = { id: 'SE' + Date.now(), email: email ?? 'guest', items, total, shipping, date: new Date().toLocaleDateString('en-IN') }
    setOrders([order, ...orders])
    setCart({})
    return order
  }

  return (
    <Store.Provider value={{ products, items, total, count, cart, setQty, wishlist, toggleWish,
      user, signup, login, logout, updateName, orders, placeOrder, dark, setDark }}>
      {children}
    </Store.Provider>
  )
}
