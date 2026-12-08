import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Search, X } from 'lucide-react'
import { categories } from '../data/categories'
import { products, type Product } from '../data/products'
import ProductCard from '../components/product/ProductCard'
import QuickView from '../components/product/QuickView'

const ranges = [
  { id: 'all', label: 'Any price', min: 0, max: Infinity },
  { id: 'u25', label: 'Under \u20B925,000', min: 0, max: 25000 },
  { id: '25-50', label: '\u20B925,000 - \u20B950,000', min: 25000, max: 50000 },
  { id: '50-75', label: '\u20B950,000 - \u20B975,000', min: 50000, max: 75000 },
  { id: '75+', label: '\u20B975,000 and above', min: 75000, max: Infinity },
]

type Sort = 'popular' | 'low' | 'high'

export default function Shop() {
  const [params, setParams] = useSearchParams()
  const [q, setQ] = useState('')
  const [rangeId, setRangeId] = useState('all')
  const [sort, setSort] = useState<Sort>('popular')
  const [quick, setQuick] = useState<Product | null>(null)

  const categorySlug = params.get('category') ?? 'all'
  const activeCategory = categories.find((c) => c.slug === categorySlug)

  const setCategory = (slug: string) => {
    const next = new URLSearchParams(params)
    if (slug === 'all') next.delete('category')
    else next.set('category', slug)
    setParams(next)
  }

  const results = useMemo(() => {
    const range = ranges.find((r) => r.id === rangeId) ?? ranges[0]
    const term = q.trim().toLowerCase()
    const list = products.filter((p) => {
      if (activeCategory && p.category !== activeCategory.title) return false
      if (p.price < range.min || p.price >= range.max) return false
      if (term && !`${p.name} ${p.category} ${p.description}`.toLowerCase().includes(term)) return false
      return true
    })
    if (sort === 'low') list.sort((a, b) => a.price - b.price)
    else if (sort === 'high') list.sort((a, b) => b.price - a.price)
    else list.sort((a, b) => b.reviews - a.reviews)
    return list
  }, [q, rangeId, sort, activeCategory])

  const filtersOn = q !== '' || rangeId !== 'all' || categorySlug !== 'all'
  const clear = () => {
    setQ('')
    setRangeId('all')
    setCategory('all')
  }

  const chip = (active: boolean) =>
    `shrink-0 rounded-full border px-4 py-2 text-sm transition ${
      active ? 'border-gold bg-gold text-white' : 'border-charcoal/20 bg-white hover:border-gold'
    }`
  const field = 'rounded-full border border-charcoal/20 bg-white px-4 py-2.5 text-sm outline-none focus:border-gold'

  return (
    <section className="mx-auto max-w-7xl px-5 pb-24 pt-32 lg:px-8">
      <h1 className="text-4xl sm:text-5xl">{activeCategory ? activeCategory.title : 'Shop all furniture'}</h1>
      <p className="mt-3 max-w-xl text-charcoal/70">Search, filter and sort the collection. Prices are in INR.</p>

      <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center">
        <div className="relative flex-1">
          <label htmlFor="shop-search" className="sr-only">Search products</label>
          <Search size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-warmgrey" />
          <input
            id="shop-search"
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search sofas, chairs, tables..."
            className={`${field} w-full pl-11`}
          />
        </div>
        <div className="flex flex-wrap gap-3">
          <label className="sr-only" htmlFor="shop-price">Price range</label>
          <select id="shop-price" value={rangeId} onChange={(e) => setRangeId(e.target.value)} className={field}>
            {ranges.map((r) => (
              <option key={r.id} value={r.id}>{r.label}</option>
            ))}
          </select>
          <label className="sr-only" htmlFor="shop-sort">Sort by</label>
          <select id="shop-sort" value={sort} onChange={(e) => setSort(e.target.value as Sort)} className={field}>
            <option value="popular">Most popular</option>
            <option value="low">Price: Low to High</option>
            <option value="high">Price: High to Low</option>
          </select>
        </div>
      </div>

      <div className="mt-5 flex gap-2 overflow-x-auto pb-2" role="group" aria-label="Categories">
        <button aria-pressed={categorySlug === 'all'} onClick={() => setCategory('all')} className={chip(categorySlug === 'all')}>
          All
        </button>
        {categories.map((c) => (
          <button key={c.slug} aria-pressed={categorySlug === c.slug} onClick={() => setCategory(c.slug)} className={chip(categorySlug === c.slug)}>
            {c.title}
          </button>
        ))}
      </div>

      <div className="mt-6 flex items-center justify-between text-sm text-charcoal/70">
        <p aria-live="polite">{results.length} {results.length === 1 ? 'product' : 'products'}</p>
        {filtersOn && (
          <button onClick={clear} className="flex items-center gap-1 text-gold-dark hover:underline">
            <X size={14} /> Clear filters
          </button>
        )}
      </div>

      {results.length === 0 ? (
        <div className="mt-12 max-w-md">
          <p className="font-serif text-2xl">No products match.</p>
          <p className="mt-2 text-charcoal/70">
            Try a different search, price range or category. Some categories do not have products yet in this demo.
          </p>
          <button onClick={clear} className="btn-gold mt-6">Show all furniture</button>
        </div>
      ) : (
        <div className="mt-6 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((p) => (
            <ProductCard key={p.id} product={p} onQuickView={setQuick} />
          ))}
        </div>
      )}

      <QuickView product={quick} onClose={() => setQuick(null)} />
    </section>
  )
}