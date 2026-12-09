import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Eye, Heart, ShoppingBag, Star } from 'lucide-react'
import { useReducedMotion } from 'framer-motion'
import { formatPrice, type Product } from '../../data/products'
import { useShop } from '../../context/ShopContext'
import SmartImage from '../ui/SmartImage'

interface Props {
  product: Product
  onQuickView?: (p: Product) => void
}

export default function ProductCard({ product, onQuickView }: Props) {
  const { addToCart, toggleWishlist, wishlist } = useShop()
  const reduce = useReducedMotion()
  const [colorName, setColorName] = useState(product.colors[0].name)
  const [tilt, setTilt] = useState({ x: 0, y: 0 })
  const liked = wishlist.includes(product.id)

        {console.log(product.image)}


  return (
    <article
      onMouseMove={(e) => {
        if (reduce) return
        const r = e.currentTarget.getBoundingClientRect()
        setTilt({
          x: ((e.clientY - r.top) / r.height - 0.5) * -7,
          y: ((e.clientX - r.left) / r.width - 0.5) * 7,
        })
      }}
      onMouseLeave={() => setTilt({ x: 0, y: 0 })}
      style={{
        transform: `perspective(900px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
        transition: 'transform 0.2s ease-out',
      }}
      className="group overflow-hidden rounded-2xl border border-beige bg-white shadow-soft hover:shadow-lift"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-beige">
        <SmartImage
          src={product.image}
          alt={product.name}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <button
          onClick={() => toggleWishlist(product.id)}
          aria-pressed={liked}
          aria-label={liked ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
          className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 shadow-soft transition hover:scale-110"
        >
          <Heart size={18} className={liked ? 'text-gold-dark' : 'text-charcoal'} fill={liked ? 'currentColor' : 'none'} />
        </button>
        {onQuickView && (
          <button
            onClick={() => onQuickView(product)}
            className="absolute inset-x-3 bottom-3 flex items-center justify-center gap-2 rounded-full bg-white/95 py-2.5 text-sm shadow-soft transition focus-visible:opacity-100 md:opacity-0 md:group-hover:opacity-100"
          >
            <Eye size={16} /> Quick View &amp; 3D
          </button>
        )}
      </div>

      <div className="p-5">
        <p className="text-sm text-warmgrey">{product.category}</p>
        <h3 className="mt-1 text-xl leading-snug"><Link to={`/product/${product.id}`} className="hover:text-gold-dark">{product.name}</Link></h3>
        <p className="mt-2 flex items-center gap-1 text-sm text-charcoal/70">
          <Star size={14} className="fill-gold text-gold" />
          {product.rating.toFixed(1)} <span className="text-warmgrey">(demo rating)</span>
        </p>
        <p className="mt-2 text-lg font-medium text-gold-dark">{formatPrice(product.price)}</p>

        <div className="mt-3 flex flex-wrap items-center gap-2" role="group" aria-label="Colour options">
          {product.colors.map((c) => (
            <button
              key={c.name}
              aria-label={c.name}
              aria-pressed={c.name === colorName}
              onClick={() => setColorName(c.name)}
              style={{ backgroundColor: c.hex }}
              className={`h-6 w-6 rounded-full border-2 transition ${
                c.name === colorName ? 'scale-110 border-gold' : 'border-white shadow-soft'
              }`}
            />
          ))}
          <span className="ml-1 text-sm text-warmgrey">{colorName}</span>
        </div>
        {onQuickView && (
          <button onClick={() => onQuickView(product)} className="mt-2 text-sm text-gold-dark hover:underline">
            See this colour in 3D
          </button>
        )}

        <button onClick={() => addToCart(product.id, colorName)} className="btn-gold mt-4 w-full gap-2">
          <ShoppingBag size={16} /> Add to Cart
        </button>
      </div>
    </article>
  )
}