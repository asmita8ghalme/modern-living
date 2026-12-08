import { useState } from 'react'
import type { FormEvent } from 'react'
import { CheckCircle2, Clock, Mail, MapPin, Phone } from 'lucide-react'

type Key = 'name' | 'email' | 'phone' | 'subject' | 'message'
type Form = Record<Key, string>

const empty: Form = { name: '', email: '', phone: '', subject: '', message: '' }

const subjects = ['Product question', 'Order support', 'Custom furniture', 'Delivery and returns', 'Something else']

function validate(f: Form): Partial<Form> {
  const e: Partial<Form> = {}
  if (f.name.trim().length < 2) e.name = 'Please enter your full name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim())) e.email = 'Please enter a valid email address.'
  const digits = f.phone.replace(/[\s-]/g, '').replace(/^\+?91/, '')
  if (f.phone.trim() !== '' && !/^\d{10}$/.test(digits)) e.phone = 'Please enter a 10-digit phone number, or leave it empty.'
  if (f.subject === '') e.subject = 'Please choose a subject.'
  if (f.message.trim().length < 10) e.message = 'Please write at least 10 characters.'
  return e
}

const details = [
  { icon: Mail, title: 'Email', lines: ['hello@modernliving.example'] },
  { icon: Phone, title: 'Phone', lines: ['+91 00000 00000'] },
  { icon: Clock, title: 'Opening hours', lines: ['Mon - Sat: 10:00 - 19:00', 'Sunday: 11:00 - 17:00'] },
]

export default function Contact() {
  const [form, setForm] = useState<Form>(empty)
  const [errors, setErrors] = useState<Partial<Form>>({})
  const [sentTo, setSentTo] = useState<string | null>(null)

  const set = (k: Key, v: string) => setForm((f) => ({ ...f, [k]: v }))

  const submit = (e: FormEvent) => {
    e.preventDefault()
    const found = validate(form)
    setErrors(found)
    if (Object.keys(found).length > 0) return
    setSentTo(form.name.trim().split(' ')[0])
    setForm(empty)
  }

  const input = (bad: boolean) =>
    `mt-1.5 w-full rounded-xl border bg-white px-4 py-3 outline-none transition focus:border-gold ${bad ? 'border-red-400' : 'border-charcoal/20'}`

  const err = (k: Key) =>
    errors[k] ? (
      <p id={`ct-${k}-err`} className="mt-1 text-sm text-red-600">
        {errors[k]}
      </p>
    ) : null

  return (
    <section className="mx-auto max-w-7xl px-5 pb-24 pt-32 lg:px-8">
      <div className="max-w-2xl">
        <h1 className="text-4xl sm:text-5xl">Contact us</h1>
        <p className="mt-3 text-lg text-charcoal/75">
          Questions about a piece, an order or a custom design? Send us a message and we will help.
        </p>
      </div>

      <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_380px]">
        <div className="rounded-3xl border border-beige bg-white p-7 shadow-soft sm:p-10">
          {sentTo ? (
            <div role="status" className="py-10 text-center">
              <CheckCircle2 size={44} className="mx-auto text-gold-dark" />
              <h2 className="mt-4 text-3xl">Thank you, {sentTo}</h2>
              <p className="mx-auto mt-2 max-w-md text-charcoal/75">
                Your message looks good. This is a demo form, so it was not sent anywhere and nothing was stored.
              </p>
              <button onClick={() => setSentTo(null)} className="btn-outline mt-6">Send another message</button>
            </div>
          ) : (
            <form onSubmit={submit} noValidate className="grid gap-5 sm:grid-cols-2">
              <p className="rounded-xl border border-gold/40 bg-gold/10 px-4 py-3 text-sm text-charcoal/80 sm:col-span-2">
                Demo form: nothing is sent or stored, because this site has no backend yet.
              </p>

              <div>
                <label htmlFor="ct-name" className="text-sm">Full name</label>
                <input id="ct-name" type="text" autoComplete="name" value={form.name} onChange={(e) => set('name', e.target.value)}
                  aria-invalid={!!errors.name} aria-describedby={errors.name ? 'ct-name-err' : undefined} className={input(!!errors.name)} />
                {err('name')}
              </div>

              <div>
                <label htmlFor="ct-email" className="text-sm">Email</label>
                <input id="ct-email" type="email" autoComplete="email" value={form.email} onChange={(e) => set('email', e.target.value)}
                  aria-invalid={!!errors.email} aria-describedby={errors.email ? 'ct-email-err' : undefined} className={input(!!errors.email)} />
                {err('email')}
              </div>

              <div>
                <label htmlFor="ct-phone" className="text-sm">Phone (optional)</label>
                <input id="ct-phone" type="tel" autoComplete="tel" value={form.phone} onChange={(e) => set('phone', e.target.value)}
                  aria-invalid={!!errors.phone} aria-describedby={errors.phone ? 'ct-phone-err' : undefined} className={input(!!errors.phone)} />
                {err('phone')}
              </div>

              <div>
                <label htmlFor="ct-subject" className="text-sm">Subject</label>
                <select id="ct-subject" value={form.subject} onChange={(e) => set('subject', e.target.value)}
                  aria-invalid={!!errors.subject} aria-describedby={errors.subject ? 'ct-subject-err' : undefined} className={input(!!errors.subject)}>
                  <option value="">Choose a subject</option>
                  {subjects.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
                {err('subject')}
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="ct-message" className="text-sm">Message</label>
                <textarea id="ct-message" rows={6} maxLength={1000} value={form.message} onChange={(e) => set('message', e.target.value)}
                  aria-invalid={!!errors.message} aria-describedby={errors.message ? 'ct-message-err' : undefined} className={input(!!errors.message)} />
                <div className="flex justify-between">
                  <div>{err('message')}</div>
                  <p className="mt-1 text-xs text-warmgrey">{form.message.length}/1000</p>
                </div>
              </div>

              <div className="sm:col-span-2">
                <button type="submit" className="btn-gold w-full sm:w-auto">Send message</button>
              </div>
            </form>
          )}
        </div>

        <aside className="space-y-5">
          {details.map(({ icon: Icon, title, lines }) => (
            <div key={title} className="flex gap-4 rounded-2xl border border-beige bg-white p-5 shadow-soft">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-beige/70 text-gold-dark">
                <Icon size={20} />
              </span>
              <div>
                <p className="font-serif text-xl">{title}</p>
                {lines.map((l) => (
                  <p key={l} className="text-charcoal/75">{l}</p>
                ))}
              </div>
            </div>
          ))}

          <div className="rounded-2xl border border-beige bg-white p-5 shadow-soft">
            <div className="flex gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-beige/70 text-gold-dark">
                <MapPin size={20} />
              </span>
              <div>
                <p className="font-serif text-xl">Our showroom</p>
                <p className="text-charcoal/75">Showroom address will be added here.</p>
                <p className="text-charcoal/75">Pune, Maharashtra</p>
              </div>
            </div>
            <div className="mt-4 flex h-36 items-center justify-center rounded-xl bg-gradient-to-br from-beige to-ivory text-sm text-warmgrey">
              Map placeholder
            </div>
          </div>
          <p className="text-xs text-warmgrey">Contact details shown are sample placeholders for this demo store.</p>
        </aside>
      </div>
    </section>
  )
}