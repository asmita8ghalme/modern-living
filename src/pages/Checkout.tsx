import { useState } from 'react'
import type { FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { CheckCircle2 } from 'lucide-react'
import { formatPrice, getProduct } from '../data/products'
import { useShop } from '../context/ShopContext'
import SmartImage from '../components/ui/SmartImage'

type Field = 'name' | 'email' | 'phone' | 'address' | 'city' | 'state' | 'pin'
type Form = Record<Field, string>

const empty: Form = { name: '', email: '', phone: '', address: '', city: '', state: '', pin: '' }

const fields: { key: Field; label: string; type: string; auto: string; wide?: boolean }[] = [
  { key: 'name', label: 'Full name', type: 'text', auto: 'name', wide: true },
  { key: 'email', label: 'Email', type: 'email', auto: 'email' },
  { key: 'phone', label: 'Phone (10 digits)', type: 'tel', auto: 'tel' },
  { key: 'address', label: 'Shipping address', type: 'text', auto: 'street-address', wide: true },
  { key: 'city', label: 'City', type: 'text', auto: 'address-level2' },
  { key: 'state', label: 'State', type: 'text', auto: 'address-level1' },
  { key: 'pin', label: 'PIN code (6 digits)', type: 'text', auto: 'postal-code' },
]

function validate(f: Form): Partial<Form> {
  const e: Partial<Form> = {}
  if (f.name.trim().length < 2) e.name = 'Please enter your full name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim())) e.email = 'Please enter a valid email address.'
  if (!/^\d{10}$/.test(f.phone.replace(/[\s-]/g, ''))) e.phone = 'Please enter a 10-digit phone number.'
  if (f.address.trim().length < 5) e.address = 'Please enter your full address.'
  if (f.city.trim().length < 2) e.city = 'Please enter your city.'
  if (f.state.trim().length < 2) e.state = 'Please enter your state.'
  if (!/^\d{6}$/.test(f.pin.trim())) e.pin = 'Please enter a 6-digit PIN code.'
  return e
}

interface Placed {
  id: string
  name: string
  city: string
  total: number
  lines: { name: string; color: string; qty: number; price: number }[]
}

export default function Checkout() {
  const { cart, subtotal, clearCart } = useShop()
  const [form, setForm] = useState<Form>(empty)
  const [errors, setErrors] = useState<Partial<Form>>({})
  const [placed, setPlaced] = useState<Placed | null>(null)

  const lines = cart
    .map((l) => {
      const p = getProduct(l.id)
      return p ? { product: p, color: l.color, qty: l.qty } : null
    })
    .filter((x): x is NonNullable<typeof x> => x !== null)

  const submit = (e: FormEvent) => {
    e.preventDefault()
    const found = validate(form)
    setErrors(found)
    if (Object.keys(found).length > 0) return
    setPlaced({
      id: 'ML-' + Date.now().toString().slice(-7),
      name: form.name.trim(),
      city: form.city.trim(),
      total: subtotal,
      lines: lines.map((l) => ({ name: l.product.name, color: l.color, qty: l.qty, price: l.product.price })),
    })
    clearCart()
    window.scrollTo(0, 0)
  }

  if (placed) {
    return (
      <section className="mx-auto max-w-2xl px-5 pb-24 pt-32 text-center lg:px-8">
        <CheckCircle2 size={48} className="mx-auto text-gold-dark" />
        <h1 className="mt-5 text-4xl sm:text-5xl">Thank you, {placed.name.split(' ')[0]}</h1>
        <p className="mt-3 text-charcoal/75">
          Your demo order <strong>{placed.id}</strong> is confirmed for delivery to {placed.city}.
        </p>
        <div className="mt-8 rounded-2xl border border-beige bg-white p-6 text-left">
          <ul className="divide-y divide-beige">
            {placed.lines.map((l) => (
              <li key={`${l.name}-${l.color}`} className="flex justify-between gap-4 py-3">
                <span>
                  {l.name} <span className="text-warmgrey">({l.color}) x {l.qty}</span>
                </span>
                <span>{formatPrice(l.price * l.qty)}</span>
              </li>
            ))}
          </ul>
          <p className="mt-4 flex justify-between text-lg font-medium">
            <span>Total</span>
            <span>{formatPrice(placed.total)}</span>
          </p>
        </div>
        <p className="mt-5 text-sm text-warmgrey">
          This is a demo store. No payment was taken, no real order was placed and no email was sent.
        </p>
        <Link to="/shop" className="btn-gold mt-8">Continue shopping</Link>
      </section>
    )
  }

  if (lines.length === 0) {
    return (
      <section className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center px-5 pt-24 text-center">
        <h1 className="text-4xl">Your bag is empty</h1>
        <p className="mt-3 text-charcoal/70">Add a piece you love before checking out.</p>
        <Link to="/shop" className="btn-gold mt-6">Go to shop</Link>
      </section>
    )
  }

  const input = (bad: boolean) =>
    `mt-1.5 w-full rounded-xl border bg-white px-4 py-3 outline-none focus:border-gold ${bad ? 'border-red-400' : 'border-charcoal/20'}`

  return (
    <section className="mx-auto max-w-7xl px-5 pb-24 pt-32 lg:px-8">
      <h1 className="text-4xl sm:text-5xl">Checkout</h1>
      <p className="mt-2 rounded-xl border border-gold/40 bg-gold/10 px-4 py-3 text-sm text-charcoal/80">
        Demo checkout: no payment is taken and no card details are collected.
      </p>

      <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_400px]">
        <form onSubmit={submit} noValidate className="grid gap-5 sm:grid-cols-2">
          <h2 className="text-2xl sm:col-span-2">Customer and shipping details</h2>
          {fields.map((f) => (
            <div key={f.key} className={f.wide ? 'sm:col-span-2' : ''}>
              <label htmlFor={`co-${f.key}`} className="text-sm">{f.label}</label>
              <input
                id={`co-${f.key}`}
                type={f.type}
                autoComplete={f.auto}
                value={form[f.key]}
                onChange={(e) => setForm({ ...form, [f.key]: e.target.value })}
                aria-invalid={!!errors[f.key]}
                aria-describedby={errors[f.key] ? `co-${f.key}-err` : undefined}
                className={input(!!errors[f.key])}
              />
              {errors[f.key] && (
                <p id={`co-${f.key}-err`} className="mt-1 text-sm text-red-600">{errors[f.key]}</p>
              )}
            </div>
          ))}
          <div className="sm:col-span-2">
            <p className="text-sm text-charcoal/70">Payment: pay on delivery (demo). Nothing is charged.</p>
            <button type="submit" className="btn-gold mt-4 w-full sm:w-auto">Place Order (demo)</button>
          </div>
        </form>

        <aside className="h-fit rounded-2xl border border-beige bg-white p-6 shadow-soft">
          <h2 className="text-2xl">Order summary</h2>
          <ul className="mt-4 space-y-4">
            {lines.map((l) => (
              <li key={`${l.product.id}-${l.color}`} className="flex gap-3">
                <div className="h-16 w-16 shrink-0 overflow-hidden rounded-lg bg-beige">
                  <SmartImage src={l.product.image} alt={l.product.name} className="h-full w-full object-cover" />
                </div>
                <div className="flex-1 text-sm">
                  <p className="font-serif text-base leading-snug">{l.product.name}</p>
                  <p className="text-warmgrey">{l.color} x {l.qty}</p>
                </div>
                <p className="text-sm">{formatPrice(l.product.price * l.qty)}</p>
              </li>
            ))}
          </ul>
          <div className="mt-5 space-y-2 border-t border-beige pt-4 text-sm">
            <p className="flex justify-between"><span>Subtotal</span><span>{formatPrice(subtotal)}</span></p>
            <p className="flex justify-between"><span>Shipping</span><span>Free (demo)</span></p>
            <p className="flex justify-between pt-2 text-lg font-medium"><span>Total</span><span>{formatPrice(subtotal)}</span></p>
          </div>
        </aside>
      </div>
    </section>
  )
}