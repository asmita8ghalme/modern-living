import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { Gem, Hammer, Hourglass, Leaf, Ruler, Sparkles } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import SmartImage from '../components/ui/SmartImage'

const img = (id: string, w = 1200) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=75`

function Fade({ children, delay = 0, className = '' }: { children: ReactNode; delay?: number; className?: string }) {
  const reduce = useReducedMotion()
  return (
    <motion.div
      className={className}
      initial={{ opacity: reduce ? 1 : 0, y: reduce ? 0 : 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

const pillars: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: Ruler, title: 'Purposeful design', text: 'Every line has a reason. We remove what is not needed and keep what makes a room feel calm.' },
  { icon: Hammer, title: 'Honest craftsmanship', text: 'Solid frames, careful joinery and finishing that you can feel the moment you sit down.' },
  { icon: Hourglass, title: 'Lasting comfort', text: 'Furniture should get better with use. We build for years of everyday living, not for a season.' },
]

const steps = [
  { n: '01', title: 'Listen', text: 'We start with how people actually live: the room, the routine and the way a space is used.' },
  { n: '02', title: 'Sketch', text: 'Simple, balanced shapes, drawn and redrawn until nothing feels forced.' },
  { n: '03', title: 'Prototype', text: 'We build, sit, lean and test, then change the details that do not feel right.' },
  { n: '04', title: 'Refine', text: 'Final materials, colours and finishes are chosen, checked and approved.' },
]

const materials: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: Gem, title: 'Premium materials', text: 'Solid wood, high-resilience foam, soft woven fabrics and brushed gold details.' },
  { icon: Leaf, title: 'Responsible sourcing', text: 'Timber from managed sources and packaging that uses less and wastes less.' },
  { icon: Sparkles, title: 'Made to be kept', text: 'Timeless shapes and repairable construction, so a piece stays in your home for years.' },
]

export default function About() {
  return (
    <>
      <section className="mx-auto grid max-w-7xl items-center gap-12 px-5 pb-20 pt-32 lg:grid-cols-2 lg:px-8">
        <Fade>
          <p className="text-sm text-gold-dark">About MODERN LIVING</p>
          <h1 className="mt-3 text-5xl leading-tight sm:text-6xl">Designed With Purpose. Made to Last.</h1>
          <p className="mt-6 max-w-xl text-lg text-charcoal/75">
            MODERN LIVING believes that furniture is more than just functionality. It is about creating beautiful spaces,
            expressing personality, and making everyday living extraordinary.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link to="/shop" className="btn-gold">Explore the collection</Link>
            <Link to="/contact" className="btn-outline">Talk to us</Link>
          </div>
        </Fade>
        <Fade delay={0.1}>
          <div className="aspect-[4/3] overflow-hidden rounded-3xl bg-beige shadow-lift">
            <SmartImage src={img('photo-1600210492486-724fe5c67fb0')} alt="A bright, calm living room with a sofa and plants" className="h-full w-full object-cover" />
          </div>
        </Fade>
      </section>

      <section className="bg-white/60 py-20">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <Fade className="max-w-2xl">
            <h2 className="text-4xl sm:text-5xl">Our philosophy</h2>
            <p className="mt-3 text-charcoal/70">Three ideas guide every piece we make.</p>
          </Fade>
          <ul className="mt-12 grid gap-6 md:grid-cols-3">
            {pillars.map(({ icon: Icon, title, text }, i) => (
              <li key={title}>
                <Fade delay={i * 0.08} className="h-full">
                  <div className="h-full rounded-2xl border border-beige bg-white p-7 shadow-soft">
                    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-beige/70 text-gold-dark">
                      <Icon size={22} />
                    </span>
                    <h3 className="mt-5 text-2xl">{title}</h3>
                    <p className="mt-2 text-charcoal/70">{text}</p>
                  </div>
                </Fade>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 lg:grid-cols-2 lg:px-8">
        <Fade>
          <div className="aspect-[4/5] overflow-hidden rounded-3xl bg-beige shadow-lift">
            <SmartImage src={img('photo-1555041469-a586c61ea9bc', 1000)} alt="A modern sofa with soft cushions" className="h-full w-full object-cover" />
          </div>
        </Fade>
        <Fade delay={0.1}>
          <h2 className="text-4xl sm:text-5xl">Quality craftsmanship</h2>
          <p className="mt-4 text-charcoal/75">
            A good piece of furniture is decided by what you cannot see: the frame, the joints, the foam inside the cushion.
            We spend our time there, so the parts you do see simply feel right.
          </p>
          <ul className="mt-6 space-y-3 text-charcoal/80">
            {['Solid, kiln-dried wood frames', 'High-resilience foam that keeps its shape', 'Hand-finished edges and gold details', 'Every piece checked before it ships'].map((t) => (
              <li key={t} className="flex gap-3">
                <span aria-hidden="true" className="mt-2 h-2 w-2 shrink-0 rounded-full bg-gold" />
                {t}
              </li>
            ))}
          </ul>
        </Fade>
      </section>

      <section className="bg-white/60 py-20">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <Fade className="max-w-2xl">
            <h2 className="text-4xl sm:text-5xl">Our design approach</h2>
            <p className="mt-3 text-charcoal/70">From the first idea to the finished piece, in four steps.</p>
          </Fade>
          <ol className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <li key={s.n}>
                <Fade delay={i * 0.08} className="h-full">
                  <div className="h-full rounded-2xl border border-beige bg-white p-7 shadow-soft">
                    <p className="font-serif text-4xl text-gold-dark">{s.n}</p>
                    <h3 className="mt-3 text-2xl">{s.title}</h3>
                    <p className="mt-2 text-charcoal/70">{s.text}</p>
                  </div>
                </Fade>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
        <Fade className="max-w-2xl">
          <h2 className="text-4xl sm:text-5xl">Materials and sustainability</h2>
          <p className="mt-3 text-charcoal/70">Beautiful things should also be kind to the places they come from.</p>
        </Fade>
        <ul className="mt-12 grid gap-6 md:grid-cols-3">
          {materials.map(({ icon: Icon, title, text }, i) => (
            <li key={title}>
              <Fade delay={i * 0.08} className="h-full">
                <div className="h-full rounded-2xl border border-beige bg-white p-7 shadow-soft">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-beige/70 text-gold-dark">
                    <Icon size={22} />
                  </span>
                  <h3 className="mt-5 text-2xl">{title}</h3>
                  <p className="mt-2 text-charcoal/70">{text}</p>
                </div>
              </Fade>
            </li>
          ))}
        </ul>
        <p className="mt-8 text-xs text-warmgrey">Sample brand copy for this demo store.</p>
      </section>

      <section className="bg-white/60">
        <Fade className="mx-auto max-w-3xl px-5 py-20 text-center">
          <h2 className="text-4xl sm:text-5xl">Bring Your Dream Home to Life.</h2>
          <p className="mx-auto mt-3 max-w-xl text-charcoal/75">Explore the collection, try pieces in 3D, and build a space that feels like you.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link to="/shop" className="btn-gold">Shop the collection</Link>
            <Link to="/#room-3d" className="btn-outline">Try the room visualizer</Link>
          </div>
        </Fade>
      </section>
    </>
  )
}