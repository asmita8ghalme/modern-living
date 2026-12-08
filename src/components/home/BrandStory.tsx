import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import SmartImage from '../ui/SmartImage'
import Reveal from '../ui/Reveal'

const pillars = [
  { title: 'Our story', text: 'Modern Living began with a simple idea: a home should feel calm, personal and beautifully put together.' },
  { title: 'Craftsmanship', text: 'Every frame, joint and seam is finished with care and checked before it leaves the workshop.' },
  { title: 'Premium materials', text: 'Solid wood, high-resilience foam and soft woven fabrics, chosen to last for years.' },
  { title: 'Sustainability', text: 'Responsibly sourced timber and timeless designs that never need replacing.' },
]

const img = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1000&q=75`

export default function BrandStory() {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const up = useTransform(scrollYProgress, [0, 1], reduce ? ['0%', '0%'] : ['6%', '-6%'])
  const down = useTransform(scrollYProgress, [0, 1], reduce ? ['0%', '0%'] : ['-6%', '6%'])

  return (
    <section id="story" ref={ref} className="mx-auto max-w-7xl scroll-mt-20 px-5 py-16 sm:py-24 lg:px-8">
      <div className="grid items-center gap-14 lg:grid-cols-2">
        <div className="grid grid-cols-2 gap-4">
          <div className="relative mt-10 aspect-[3/4] overflow-hidden rounded-3xl bg-beige shadow-lift">
            <motion.div style={{ y: up }} className="absolute inset-x-0 -bottom-[8%] -top-[8%]">
              <SmartImage src={img('photo-1600210492486-724fe5c67fb0')} alt="Bright living room with a sofa" className="h-full w-full object-cover" />
            </motion.div>
          </div>
          <div className="relative aspect-[3/4] overflow-hidden rounded-3xl bg-beige shadow-lift">
            <motion.div style={{ y: down }} className="absolute inset-x-0 -bottom-[8%] -top-[8%]">
              <SmartImage src={img('photo-1555041469-a586c61ea9bc')} alt="Modern sofa in a calm interior" className="h-full w-full object-cover" />
            </motion.div>
          </div>
        </div>

        <div>
          <Reveal>
            <p className="text-sm text-gold-dark">About MODERN LIVING</p>
            <h2 className="mt-3 text-4xl leading-tight sm:text-5xl">Designed With Purpose. Made to Last.</h2>
            <p className="mt-6 text-lg text-charcoal/75">
              MODERN LIVING believes that furniture is more than just functionality. It is about creating beautiful spaces, expressing
              personality, and making everyday living extraordinary.
            </p>
          </Reveal>
          <dl className="mt-10 grid gap-7 sm:grid-cols-2">
            {pillars.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.08}>
                <dt className="font-serif text-2xl">{p.title}</dt>
                <dd className="mt-1.5 text-charcoal/70">{p.text}</dd>
              </Reveal>
            ))}
          </dl>
          <p className="mt-8 text-xs text-warmgrey">Sample brand copy for this demo store.</p>
        </div>
      </div>
    </section>
  )
}