import { lazy, Suspense, useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Heart, ShoppingBag, Star, X } from 'lucide-react'
import { formatPrice, type Product } from '../../data/products'
import { useShop } from '../../context/ShopContext'
import SmartImage from '../ui/SmartImage'

const ProductViewer3D = lazy(() => import('../three/ProductViewer3D'))

interface Props {
  product: Product | null
  onClose: () => void
}

function Body({ product, onClose }: { product: Product; onClose: () => void }) {
  const { addToCart, toggleWishlist, wishlist } = useShop()
  const [colorName, setColorName] = useState(product.colors[0].name)
  const [view, setView] = useState<'3d' | 'photo'>('3d')
  const liked = wishlist.includes(product.id)
  const color = product.colors.find((c) => c.name === colorName) ?? product.colors[0]

  const tab = (active: boolean) =>
    `rounded-full px-4 py-1.5 text-sm transition ${active ? 'bg-gold text-white' : 'bg-white/90 hover:bg-white'}`

  return (
    <motion.div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-charcoal/25 p-4 backdrop-blur-sm"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label={`Quick view: ${product.name}`}
        onClick={(e) => e.stopPropagation()}
        initial={{ y: 24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 24, opacity: 0 }}
        transition={{ duration: 0.3 }}
        className="relative grid max-h-[90vh] w-full max-w-4xl overflow-auto rounded-3xl bg-white shadow-lift md:grid-cols-2"
      >
        <button onClick={onClose} aria-label="Close quick view" className="absolute right-3 top-3 z-10 rounded-full bg-white/90 p-2 shadow-soft">
          <X size={18} />
        </button>

        <div className="relative h-72 bg-gradient-to-b from-white to-beige/60 md:h-auto md:min-h-[460px]">
          {view === '3d' ? (
            <Suspense fallback={<div className="flex h-full items-center justify-center text-sm text-warmgrey">Loading 3D...</div>}>
              <ProductViewer3D productId={product.id} hex={color.hex} />
            </Suspense>
          ) : (
            <SmartImage src={product.image} alt={product.name} className="h-full w-full object-cover" />
          )}
          <div className="absolute bottom-3 left-3 flex gap-2" role="group" aria-label="Preview type">
            <button onClick={() => setView('3d')} aria-pressed={view === '3d'} className={tab(view === '3d')}>3D</button>
            <button onClick={() => setView('photo')} aria-pressed={view === 'photo'} className={tab(view === 'photo')}>Photo</button>
          </div>
        </div>

        <div className="p-7 md:p-9">
          <p className="text-sm text-warmgrey">{product.category}</p>
          <h2 className="mt-1 text-3xl leading-tight">{product.name}</h2>
          <p className="mt-3 flex items-center gap-1 text-sm text-charcoal/70">
            <Star size={14} className="fill-gold text-gold" />
            {product.rating.toFixed(1)} <span className="text-warmgrey">(demo rating)</span>
          </p>
          <p className="mt-3 text-2xl text-gold-dark">{formatPrice(product.price)}</p>
          <p className="mt-4 text-charcoal/70">{product.description}</p>

          <p className="mt-6 font-serif text-lg">Colour: {colorName}</p>
          <div className="mt-2 flex gap-3">
            {product.colors.map((c) => (
              <button
                key={c.name}
                aria-label={c.name}
                aria-pressed={c.name === colorName}
                onClick={() => setColorName(c.name)}
                style={{ backgroundColor: c.hex }}
                className={`h-9 w-9 rounded-full border-2 transition ${
                  c.name === colorName ? 'scale-110 border-gold' : 'border-white shadow-soft'
                }`}
              />
            ))}
          </div>
          <p className="mt-3 text-sm text-warmgrey">Drag the 3D model to rotate it. The photo shows the original colour.</p>

          <div className="mt-8 flex gap-3">
            <button
              onClick={() => {
                addToCart(product.id, colorName)
                onClose()
              }}
              className="btn-gold flex-1 gap-2"
            >
              <ShoppingBag size={16} /> Add to Cart
            </button>
            <button
              onClick={() => toggleWishlist(product.id)}
              aria-pressed={liked}
              aria-label={liked ? 'Remove from wishlist' : 'Add to wishlist'}
              className="btn-outline px-4"
            >
              <Heart size={18} fill={liked ? 'currentColor' : 'none'} />
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default function QuickView({ product, onClose }: Props) {
  useEffect(() => {
    if (!product) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [product, onClose])

  return <AnimatePresence>{product && <Body key={product.id} product={product} onClose={onClose} />}</AnimatePresence>
}