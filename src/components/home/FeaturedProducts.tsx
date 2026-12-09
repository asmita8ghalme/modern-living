import { useState } from 'react'
import { Link } from 'react-router-dom'
import { getProduct, type Product } from '../../data/products'
import ProductCard from '../product/ProductCard'
import QuickView from '../product/QuickView'

const ids = ['cloud-sofa', 'nordic-chair', 'aura-coffee-table', 'comfort-bed', 'elite-dining-table', 'lounge-chair']

export default function FeaturedProducts() {
  const [quick, setQuick] = useState<Product | null>(null)
  const featured = ids.map((id) => getProduct(id)).filter((p): p is Product => !!p)

  return (
    <section id="featured" className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="max-w-xl">
          <h2 className="text-4xl sm:text-5xl">Featured furniture</h2>
          <p className="mt-3 text-charcoal/70">
            Pieces our customers reach for first. Prices are in INR. Ratings are demo content.
          </p>
        </div>
        <div className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((p) => (
            <ProductCard key={p.id} product={p} onQuickView={setQuick} />
          ))}
        </div>
        <div className="mt-12 text-center">
          <Link to="/shop" className="btn-outline">View all furniture</Link>
        </div>
      </div>
      <QuickView product={quick} onClose={() => setQuick(null)} />
    </section>
  )
}