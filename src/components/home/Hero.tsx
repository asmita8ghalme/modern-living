import { lazy, Suspense, useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { heroImage } from '../../data/categories'
import SmartImage from '../ui/SmartImage'

const HeroSofa = lazy(() => import('../three/HeroSofa'))

const lines = ['Furniture That', 'Defines Your Space.']

export default function Hero() {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', reduce ? '0%' : '18%'])

  return (
    <section ref={ref} className="relative flex min-h-screen items-center overflow-hidden bg-ivory">
      <motion.div style={{ y }} className="absolute inset-0 -top-10 h-[115%]">
        <SmartImage src={heroImage} alt="" className="h-full w-full object-cover" />
      </motion.div>
      {/* Ivory wash keeps the text readable and the whole hero light */}
      <div className="absolute inset-0 bg-gradient-to-r from-ivory via-ivory/85 to-ivory/65" />

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-4 px-5 pb-12 pt-28 lg:grid-cols-2 lg:px-8 lg:pt-32">
        <div>
          <h1 className="text-5xl leading-[1.05] sm:text-6xl lg:text-7xl">
            {lines.map((line, i) => (
              <span key={line} className="block overflow-hidden pb-1">
                <motion.span
                  className="block"
                  initial={{ y: reduce ? 0 : '110%' }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.9, delay: 0.15 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7, duration: 0.8 }}
            className="mt-6 max-w-md text-lg text-charcoal/75"
          >
            Thoughtfully crafted furniture for beautiful living.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: reduce ? 0 : 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.7 }}
            className="mt-9 flex flex-wrap gap-4"
          >
            <Link to="/#collections" className="btn-gold">Explore Collection</Link>
            <Link to="/about" className="btn-outline bg-white/60">Discover Our Story</Link>
          </motion.div>
        </div>

        <div role="img" aria-label="A 3D sofa slowly rotating" className="relative h-[320px] sm:h-[420px] lg:h-[560px]">
          <div aria-hidden="true" className="absolute inset-6 rounded-full bg-gradient-to-b from-white/80 to-beige/50 blur-2xl" />
          <Suspense fallback={null}>
            <HeroSofa />
          </Suspense>
        </div>
      </div>
    </section>
  )
}