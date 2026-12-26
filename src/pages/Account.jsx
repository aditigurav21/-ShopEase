import { useState } from 'react'
import { money, useStore } from '../store'

export default function Account() {
  const { user, signup, login, logout, updateName, orders } = useStore()
  const [isNew, setNew] = useState(false)
  const [message, setMessage] = useState('')

  async function submit(e) {
    e.preventDefault()
    const f = Object.fromEntries(new FormData(e.target))
    try {
      await (isNew ? signup(f.name, f.email, f.password) : login(f.email, f.password))
      setMessage('')
    } catch (err) { setMessage(err.message) }
  }

  if (!user) return (
    <form key="auth" onSubmit={submit} className="mx-auto max-w-sm space-y-3">
      <h1 className="text-2xl font-semibold">{isNew ? 'Create account' : 'Log in'}</h1>
      {isNew && <input className="field" name="name" placeholder="Name" required />}
      <input className="field" name="email" type="email" placeholder="Email" required />
      <input className="field" name="password" type="password" placeholder="Password (6+ characters)" minLength="6" required />
      {message && <p role="alert" className="text-red-600">{message}</p>}
      <button className="btn w-full">{isNew ? 'Sign up' : 'Log in'}</button>
      <button type="button" className="underline" onClick={() => { setNew(!isNew); setMessage('') }}>{isNew ? 'I have an account' : 'Create an account'}</button>
    </form>
  )

  const mine = orders.filter(o => o.email === user.email)
  return (
    <div className="mx-auto max-w-2xl space-y-4">
      <form key="profile" className="panel space-y-2" onSubmit={e => { e.preventDefault(); updateName(new FormData(e.target).get('name')); setMessage('Profile saved.') }}>
        <p>{user.email}</p>
        <input className="field" name="name" defaultValue={user.name} aria-label="Name" required />
        <button className="btn">Save profile</button> <button type="button" className="underline" onClick={logout}>Log out</button>
        {message && <p role="status">{message}</p>}
      </form>
      <h2 className="text-xl font-semibold">Past orders</h2>
      {!mine.length && <p>No orders yet.</p>}
      {mine.map(o => (
        <div key={o.id} className="panel">
          <p className="font-medium">{o.id}, {o.date}, {money(o.total)}</p>
          <p className="text-sm">{o.items.map(i => `${i.name} × ${i.qty}`).join(', ')}</p>
        </div>
      ))}
    </div>
  )
}
