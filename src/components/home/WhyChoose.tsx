import { Armchair, BadgeCheck, Gem, Hammer, Hourglass, Truck } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import Reveal from '../ui/Reveal'

const cards: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: Gem, title: 'Premium Materials', text: 'Solid wood, soft woven fabrics and brushed gold details.' },
  { icon: Hammer, title: 'Exceptional Craftsmanship', text: 'Careful joinery and finishing on every single piece.' },
  { icon: Hourglass, title: 'Timeless Designs', text: 'Calm, modern shapes that stay beautiful for years.' },
  { icon: Armchair, title: 'Comfortable Living', text: 'Deep cushions and thoughtful proportions for everyday ease.' },
  { icon: BadgeCheck, title: 'Quality Assurance', text: 'Each item is inspected before it is packed and shipped.' },
  { icon: Truck, title: 'Reliable Delivery', text: 'Careful packing and tracked delivery to your door.' },
]

export default function WhyChoose() {
  return (
    <section id="why" className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 className="text-4xl sm:text-5xl">Why choose MODERN LIVING</h2>
          <p className="mt-3 text-charcoal/70">Six reasons our customers make us the heart of their home.</p>
        </Reveal>
        <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {cards.map(({ icon: Icon, title, text }, i) => (
            <li key={title}>
              <Reveal delay={(i % 3) * 0.08} className="h-full">
                <div className="group h-full rounded-2xl border border-beige bg-white p-7 shadow-soft transition duration-300 hover:-translate-y-1 hover:shadow-lift">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-beige/70 text-gold-dark transition group-hover:bg-gold group-hover:text-white">
                    <Icon size={22} />
                  </span>
                  <h3 className="mt-5 text-2xl leading-snug">{title}</h3>
                  <p className="mt-2 text-charcoal/70">{text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}