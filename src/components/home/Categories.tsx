import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { categories } from '../../data/categories'
import SmartImage from '../ui/SmartImage'

export default function Categories() {
  return (
    <section id="collections" className="mx-auto max-w-7xl scroll-mt-20 px-5 py-24 lg:px-8">
      <div className="max-w-xl">
        <h2 className="text-4xl sm:text-5xl">Shop by room</h2>
        <p className="mt-3 text-charcoal/70">
          Start with the space you want to change. Every piece is designed to work with the rest.
        </p>
      </div>

      <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((c) => (
          <li key={c.slug}>
            <Link
              to={`/shop?category=${c.slug}`}
              className="group relative block aspect-[4/5] overflow-hidden rounded-2xl bg-beige shadow-soft"
            >
              <SmartImage
                src={c.image}
                alt={`${c.title} furniture`}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-white via-white/90 to-transparent p-6 pt-20">
                <h3 className="text-2xl">{c.title}</h3>
                <p className="mt-1 flex items-center justify-between text-sm text-charcoal/70">
                  {c.blurb}
                  <span className="flex items-center gap-1 text-gold-dark transition-transform group-hover:translate-x-0.5">
                    Explore <ArrowUpRight size={16} />
                  </span>
                </p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}