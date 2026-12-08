import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Star } from 'lucide-react'
import Reveal from '../ui/Reveal'

const reviews = [
  { name: 'Aarav M.', city: 'Pune', product: 'Cloud Sofa', stars: 5, text: 'Deeper and softer than I expected, and the colour matched the 3D preview closely. It makes the whole living room feel finished.' },
  { name: 'Neha K.', city: 'Mumbai', product: 'Comfort Bed', stars: 5, text: 'The headboard is beautiful and the bed feels solid. Assembly was simple and the delivery team was careful.' },
  { name: 'Rohan S.', city: 'Bengaluru', product: 'Elite Dining Table', stars: 4, text: 'A proper solid wood table that seats our family comfortably. The satin finish is easy to wipe clean.' },
  { name: 'Priya D.', city: 'Delhi', product: 'Nordic Chair', stars: 5, text: 'Light, comfortable and exactly the calm look I wanted for my reading corner. I am already planning a second one.' },
]

export default function Testimonials() {
  const [i, setI] = useState(0)
  const r = reviews[i]
  const go = (d: number) => setI((v) => (v + d + reviews.length) % reviews.length)

  return (
    <section id="testimonials" className="mx-auto max-w-4xl px-5 py-16 text-center sm:py-24 lg:px-8">
      <Reveal>
        <h2 className="text-4xl sm:text-5xl">Loved in homes like yours</h2>
        <p className="mt-3 inline-block rounded-full border border-gold/40 bg-gold/10 px-4 py-1.5 text-sm text-charcoal/80">
          Demo testimonials: fictional sample reviews, not real customers
        </p>
      </Reveal>

      <div className="mt-12 min-h-[260px]" aria-live="polite">
        <AnimatePresence mode="wait">
          <motion.figure
            key={i}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.35 }}
            className="rounded-3xl border border-beige bg-white p-8 shadow-soft sm:p-12"
          >
            <div className="flex justify-center gap-1" aria-label={`${r.stars} out of 5 stars`}>
              {[0, 1, 2, 3, 4].map((s) => (
                <Star key={s} size={18} className={s < r.stars ? 'fill-gold text-gold' : 'text-beige'} />
              ))}
            </div>
            <blockquote className="mt-6 font-serif text-2xl leading-relaxed sm:text-3xl">{r.text}</blockquote>
            <figcaption className="mt-6 text-charcoal/70">
              <span className="font-medium text-charcoal">{r.name}</span>, {r.city} &middot; {r.product}
            </figcaption>
          </motion.figure>
        </AnimatePresence>
      </div>

      <div className="mt-8 flex items-center justify-center gap-5">
        <button onClick={() => go(-1)} aria-label="Previous review" className="rounded-full border border-charcoal/20 bg-white p-3 transition hover:border-gold">
          <ChevronLeft size={18} />
        </button>
        <div className="flex gap-2">
          {reviews.map((rv, idx) => (
            <button
              key={rv.name}
              onClick={() => setI(idx)}
              aria-label={`Show review ${idx + 1}`}
              aria-current={idx === i}
              className={`h-2.5 rounded-full transition-all ${idx === i ? 'w-7 bg-gold' : 'w-2.5 bg-beige'}`}
            />
          ))}
        </div>
        <button onClick={() => go(1)} aria-label="Next review" className="rounded-full border border-charcoal/20 bg-white p-3 transition hover:border-gold">
          <ChevronRight size={18} />
        </button>
      </div>
    </section>
  )
}