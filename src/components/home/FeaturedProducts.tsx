import { useState } from 'react'
import { products, type Product } from '../../data/products'
import ProductCard from '../product/ProductCard'
import QuickView from '../product/QuickView'

export default function FeaturedProducts() {
  const [quick, setQuick] = useState<Product | null>(null)

  return (
    <section id="featured" className="bg-white/60 py-24">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="max-w-xl">
          <h2 className="text-4xl sm:text-5xl">Featured furniture</h2>
          <p className="mt-3 text-charcoal/70">
            Pieces our customers reach for first. Prices are in INR. Ratings are demo content.
          </p>
        </div>
        <div className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} onQuickView={setQuick} />
          ))}
        </div>
      </div>
      <QuickView product={quick} onClose={() => setQuick(null)} />
    </section>
  )
}