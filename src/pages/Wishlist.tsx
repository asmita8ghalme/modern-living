import { useState } from 'react'
import { Link } from 'react-router-dom'
import { getProduct, type Product } from '../data/products'
import { useShop } from '../context/ShopContext'
import ProductCard from '../components/product/ProductCard'
import QuickView from '../components/product/QuickView'

export default function Wishlist() {
  const { wishlist } = useShop()
  const [quick, setQuick] = useState<Product | null>(null)
  const items = wishlist.map((id) => getProduct(id)).filter((p): p is Product => !!p)

  return (
    <section className="mx-auto max-w-7xl px-5 pb-24 pt-32 lg:px-8">
      <h1 className="text-4xl sm:text-5xl">Your wishlist</h1>
      {items.length === 0 ? (
        <div className="mt-10 max-w-md">
          <p className="text-charcoal/70">Nothing saved yet. Tap the heart on any product to keep it here.</p>
          <Link to="/#featured" className="btn-gold mt-6">See featured furniture</Link>
        </div>
      ) : (
        <div className="mt-10 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((p) => (
            <ProductCard key={p.id} product={p} onQuickView={setQuick} />
          ))}
        </div>
      )}
      <QuickView product={quick} onClose={() => setQuick(null)} />
    </section>
  )
}