import { useRef, useState } from 'react'
import type { FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { CheckCircle2 } from 'lucide-react'
import SmartImage from '../ui/SmartImage'
import Reveal from '../ui/Reveal'

const bg = 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1800&q=75'

export default function FinalCta() {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], reduce ? ['0%', '0%'] : ['-8%', '8%'])

  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [done, setDone] = useState(false)

  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.')
      return
    }
    setError('')
    setDone(true)
  }

  return (
    <section id="newsletter" ref={ref} className="relative isolate scroll-mt-20 overflow-hidden bg-beige">
      <motion.div style={{ y }} className="absolute inset-x-0 -bottom-[10%] -top-[10%] -z-10">
        <SmartImage src={bg} alt="" className="h-full w-full object-cover" />
      </motion.div>
      <div className="absolute inset-0 -z-10 bg-ivory/85" />

      <Reveal className="mx-auto max-w-3xl px-5 py-20 text-center sm:py-28">
        <h2 className="text-4xl leading-tight sm:text-5xl lg:text-6xl">Bring Your Dream Home to Life.</h2>
        <p className="mx-auto mt-4 max-w-xl text-lg text-charcoal/75">
          Explore the collection, try pieces in 3D, and build a space that feels like you.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link to="/shop" className="btn-gold">Shop the collection</Link>
          <Link to="/#room-3d" className="btn-outline bg-white/60">Try the room visualizer</Link>
        </div>

        <div className="mx-auto mt-14 max-w-xl rounded-3xl border border-beige bg-white/90 p-7 shadow-soft">
          <h3 className="text-2xl">Stay inspired</h3>
          <p className="mt-1 text-sm text-charcoal/70">Design ideas, new arrivals and private offers, once a month.</p>
          {done ? (
            <p role="status" className="mt-5 inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/10 px-5 py-2.5">
              <CheckCircle2 size={18} className="text-gold-dark" />
              Thank you! You are on the list (demo).
            </p>
          ) : (
            <form onSubmit={submit} noValidate className="mt-5 flex flex-col gap-3 sm:flex-row">
              <div className="flex-1 text-left">
                <label htmlFor="nl-email" className="sr-only">Email address</label>
                <input
                  id="nl-email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email address"
                  aria-invalid={!!error}
                  aria-describedby={error ? 'nl-err' : undefined}
                  className={`w-full rounded-full border bg-white px-6 py-3.5 outline-none focus:border-gold ${error ? 'border-red-400' : 'border-charcoal/20'}`}
                />
                {error && <p id="nl-err" className="mt-2 pl-4 text-sm text-red-600">{error}</p>}
              </div>
              <button type="submit" className="btn-gold sm:self-start">Subscribe</button>
            </form>
          )}
          <p className="mt-3 text-xs text-warmgrey">Demo form: your email is not stored or sent anywhere.</p>
        </div>
      </Reveal>
    </section>
  )
}