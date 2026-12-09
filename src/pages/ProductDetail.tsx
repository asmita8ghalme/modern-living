import { lazy, Suspense, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Heart, Minus, Plus, ShoppingBag, Star } from 'lucide-react'
import { formatPrice, getProduct, products, type Product } from '../data/products'
import { useShop } from '../context/ShopContext'
import ProductCard from '../components/product/ProductCard'
import SmartImage from '../components/ui/SmartImage'

const ProductViewer3D = lazy(() => import('../components/three/ProductViewer3D'))

const details: Record<string, { materials: string[]; care: string }> = {
  'cloud-sofa': {
    materials: ['Solid kiln-dried wood frame', 'High-resilience foam cushions', 'Soft woven upholstery', 'Brushed gold metal legs'],
    care: 'Vacuum gently and spot clean with a damp cloth. Avoid direct sunlight.',
  },
  'nordic-chair': {
    materials: ['Solid oak frame', 'Padded seat and back', 'Soft woven upholstery'],
    care: 'Wipe the frame with a dry cloth and spot clean the upholstery.',
  },
  'aura-coffee-table': {
    materials: ['Engineered wood top with oak veneer', 'Lower shelf in matching veneer', 'Brushed gold metal legs'],
    care: 'Wipe with a soft, slightly damp cloth. Use coasters for hot items.',
  },
  'comfort-bed': {
    materials: ['Solid wood frame', 'Padded upholstered headboard', 'Brushed gold metal feet'],
    care: 'Vacuum the upholstery and spot clean. Mattress sold separately.',
  },
  'elite-dining-table': {
    materials: ['Solid wood top with satin finish', 'Tapered solid wood legs'],
    care: 'Wipe spills at once with a soft cloth. Use placemats for hot dishes.',
  },
  'haven-platform-bed': {
    materials: ['Solid wood platform frame', 'Slatted headboard', 'Soft woven upholstery'],
    care: 'Vacuum the upholstery and spot clean. Mattress sold separately.',
  },
  'regal-canopy-bed': {
    materials: ['Solid wood frame', 'Padded upholstered headboard', 'Brushed gold metal posts'],
    care: 'Vacuum the upholstery and wipe the posts with a dry cloth. Mattress sold separately.',
  },
  'orbit-round-dining-table': {
    materials: ['Solid wood top with satin finish', 'Pedestal base in matching wood'],
    care: 'Wipe spills at once with a soft cloth. Use placemats for hot dishes.',
  },
  'harvest-bench-table': {
    materials: ['Solid wood top', 'Trestle legs in matching wood', 'Bench included'],
    care: 'Wipe with a soft, slightly damp cloth. Use placemats for hot dishes.',
  },
  'oakline-work-desk': {
    materials: ['Engineered wood top with oak veneer', 'Integrated two-drawer unit', 'Brushed gold metal handles'],
    care: 'Wipe with a soft, slightly damp cloth. Avoid harsh cleaners.',
  },
  'ergo-office-chair': {
    materials: ['Padded seat and back', 'Soft woven upholstery', 'Five-star base with smooth-rolling castors'],
    care: 'Vacuum gently and spot clean the upholstery.',
  },
  'aurelia-floor-lamp': {
    materials: ['Brushed gold metal pole and base', 'Soft fabric-style shade'],
    care: 'Dust with a dry cloth. Use a bulb that fits the lamp rating.',
  },
  'luna-table-lamp': {
    materials: ['Ceramic-style base', 'Brushed gold metal details', 'Soft fabric-style shade'],
    care: 'Dust with a dry cloth. Use a bulb that fits the lamp rating.',
  },
  'serene-vase-set': {
    materials: ['Three sculpted vases', 'Solid wood tray'],
    care: 'Wipe clean with a soft cloth. Not for hot liquids.',
  },
  'woven-area-rug': {
    materials: ['Soft woven fibres', 'Low-pile finish'],
    care: 'Vacuum regularly and spot clean spills straight away.',
  },
  'lounge-chair': {
    materials: ['Solid wood frame', 'High-resilience foam padding', 'Soft woven upholstery', 'Brushed gold metal legs'],
    care: 'Vacuum gently and spot clean with a damp cloth.',
  },
}

const categoryInfo: Record<string, { materials: string[]; care: string }> = {
  'Living Room': { materials: ['Solid wood frame', 'High-resilience foam padding', 'Soft woven upholstery'], care: 'Vacuum gently and spot clean with a damp cloth.' },
  Bedroom: { materials: ['Solid wood frame', 'Padded or slatted headboard', 'Brushed gold metal details'], care: 'Vacuum the upholstery and spot clean. Mattress sold separately.' },
  'Dining Room': { materials: ['Solid wood construction', 'Satin finish', 'Matching legs and frame'], care: 'Wipe spills at once with a soft cloth. Use placemats for hot dishes.' },
  'Office Furniture': { materials: ['Engineered wood and metal', 'Smooth, durable finish', 'Padded seating where shown'], care: 'Wipe with a soft, slightly damp cloth. Avoid harsh cleaners.' },
  Lighting: { materials: ['Brushed gold metal', 'Soft fabric-style shade'], care: 'Dust with a dry cloth. Use a bulb that fits the lamp rating.' },
  'Home Decor': { materials: ['Hand-finished surfaces', 'Natural, soft-toned materials'], care: 'Wipe clean with a soft cloth.' },
}

function Detail({ product }: { product: Product }) {
  const { addToCart, toggleWishlist, wishlist } = useShop()
  const [colorName, setColorName] = useState(product.colors[0].name)
  const [qty, setQty] = useState(1)
  const [view, setView] = useState<'3d' | 'photo'>('3d')
  const liked = wishlist.includes(product.id)
  const color = product.colors.find((c) => c.name === colorName) ?? product.colors[0]
  const info = details[product.id] ?? categoryInfo[product.category]
  const related = [
    ...products.filter((p) => p.id !== product.id && p.category === product.category),
    ...products.filter((p) => p.id !== product.id && p.category !== product.category),
  ].slice(0, 3)

  const thumb = (active: boolean) =>
    `flex h-20 w-24 items-center justify-center overflow-hidden rounded-xl border-2 text-sm transition ${
      active ? 'border-gold bg-white' : 'border-beige bg-white/70 hover:border-gold/60'
    }`

  return (
    <section className="mx-auto max-w-7xl px-5 pb-24 pt-32 lg:px-8">
      <nav aria-label="Breadcrumb" className="text-sm text-warmgrey">
        <Link to="/" className="hover:text-gold-dark">Home</Link> / <Link to="/shop" className="hover:text-gold-dark">Shop</Link> /{' '}
        <span className="text-charcoal">{product.name}</span>
      </nav>

      <div className="mt-8 grid gap-10 lg:grid-cols-2">
        <div>
          <div className="relative h-[360px] overflow-hidden rounded-3xl border border-beige bg-gradient-to-b from-white to-beige/60 shadow-soft sm:h-[520px]">
            {view === '3d' ? (
              <Suspense fallback={<div className="flex h-full items-center justify-center text-sm text-warmgrey">Loading 3D...</div>}>
                <ProductViewer3D productId={product.id} hex={color.hex} />
              </Suspense>
            ) : (
              <SmartImage src={product.image} alt={product.name} className="h-full w-full object-cover" />
            )}
          </div>
          <div className="mt-4 flex gap-3" role="group" aria-label="Gallery">
            <button onClick={() => setView('3d')} aria-pressed={view === '3d'} className={thumb(view === '3d')}>
              3D view
            </button>
            <button onClick={() => setView('photo')} aria-pressed={view === 'photo'} className={thumb(view === 'photo')}>
              <SmartImage src={product.image} alt={`${product.name} photo`} className="h-full w-full object-cover" />
            </button>
          </div>
          <p className="mt-3 text-sm text-warmgrey">Drag the 3D view to rotate it. The photo shows the original colour.</p>
        </div>

        <div>
          <p className="text-sm text-warmgrey">{product.category}</p>
          <h1 className="mt-1 text-4xl leading-tight sm:text-5xl">{product.name}</h1>
          <p className="mt-3 flex items-center gap-1 text-sm text-charcoal/70">
            <Star size={14} className="fill-gold text-gold" />
            {product.rating.toFixed(1)} <span className="text-warmgrey">(demo rating, {product.reviews} demo reviews)</span>
          </p>
          <p className="mt-4 text-3xl text-gold-dark">{formatPrice(product.price)}</p>
          <p className="mt-5 text-charcoal/75">{product.description}</p>

          <p className="mt-7 font-serif text-xl">Colour: {colorName}</p>
          <div className="mt-3 flex gap-3" role="group" aria-label="Colour options">
            {product.colors.map((c) => (
              <button
                key={c.name}
                aria-label={c.name}
                aria-pressed={c.name === colorName}
                onClick={() => setColorName(c.name)}
                style={{ backgroundColor: c.hex }}
                className={`h-10 w-10 rounded-full border-2 transition ${
                  c.name === colorName ? 'scale-110 border-gold' : 'border-white shadow-soft'
                }`}
              />
            ))}
          </div>

          <p className="mt-7 font-serif text-xl">Quantity</p>
          <div className="mt-3 inline-flex items-center rounded-full border border-charcoal/20 bg-white">
            <button onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Decrease quantity" className="p-3">
              <Minus size={16} />
            </button>
            <span className="w-8 text-center" aria-live="polite">{qty}</span>
            <button onClick={() => setQty((q) => Math.min(10, q + 1))} aria-label="Increase quantity" className="p-3">
              <Plus size={16} />
            </button>
          </div>

          <div className="mt-8 flex gap-3">
            <button onClick={() => addToCart(product.id, colorName, qty)} className="btn-gold flex-1 gap-2">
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

          {info && (
            <div className="mt-10 rounded-2xl border border-beige bg-white p-6">
              <h2 className="text-2xl">Materials</h2>
              <ul className="mt-3 list-disc space-y-1 pl-5 text-charcoal/75">
                {info.materials.map((m) => (
                  <li key={m}>{m}</li>
                ))}
              </ul>
              <h2 className="mt-6 text-2xl">Care</h2>
              <p className="mt-2 text-charcoal/75">{info.care}</p>
              <p className="mt-4 text-xs text-warmgrey">Sample product details for this demo store.</p>
            </div>
          )}
        </div>
      </div>

      <div className="mt-24">
        <h2 className="text-3xl sm:text-4xl">You may also like</h2>
        <div className="mt-8 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default function ProductDetail() {
  const { id } = useParams()
  const product = id ? getProduct(id) : undefined

  if (!product) {
    return (
      <section className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center px-5 pt-24 text-center">
        <h1 className="text-4xl">Product not found</h1>
        <p className="mt-3 text-charcoal/70">We could not find that piece.</p>
        <Link to="/shop" className="btn-gold mt-6">Back to shop</Link>
      </section>
    )
  }
  return <Detail key={product.id} product={product} />
}