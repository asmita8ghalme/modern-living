import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Heart, Menu, Search, ShoppingBag, X } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import { useShop } from '../../context/ShopContext'

const links = [
  { label: 'Home', to: '/' },
  { label: 'Shop', to: '/shop' },
  { label: 'Collections', to: '/#collections' },
  { label: '3D Studio', to: '/#showcase-3d' },
  { label: 'Living Room', to: '/shop?category=living-room' },
  { label: 'Bedroom', to: '/shop?category=bedroom' },
  { label: 'About Us', to: '/about' },
  { label: 'Contact', to: '/contact' },
]

function Badge({ n }: { n: number }) {
  if (n <= 0) return null
  return (
    <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-gold px-1 text-[10px] font-medium text-white">
      {n}
    </span>
  )
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const location = useLocation()
  const { cartCount, wishlistCount, openCart } = useShop()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => setOpen(false), [location.pathname, location.hash])

  const solid = scrolled || open
  const icon = 'relative rounded-full p-2 transition hover:bg-beige/70 hover:text-gold-dark'

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        solid ? 'border-b border-beige bg-ivory/90 py-3 shadow-soft backdrop-blur-md' : 'bg-transparent py-5'
      }`}
    >
      <nav aria-label="Main" className="mx-auto flex max-w-7xl items-center justify-between px-5 lg:px-8">
        <Link to="/" className="font-serif text-2xl font-semibold tracking-[0.18em]">
          MODERN LIVING
        </Link>

        <ul className="hidden items-center gap-6 text-sm lg:flex">
          {links.map((l) => (
            <li key={l.label}>
              <Link to={l.to} className="group relative py-1 text-charcoal/80 transition hover:text-charcoal">
                {l.label}
                <span className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-gold transition-transform duration-300 group-hover:scale-x-100" />
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-1">
          <Link to="/shop" aria-label="Search products" className={icon}>
            <Search size={20} />
          </Link>
          <Link to="/wishlist" aria-label={`Wishlist, ${wishlistCount} items`} className={icon}>
            <Heart size={20} />
            <Badge n={wishlistCount} />
          </Link>
          <button onClick={openCart} aria-label={`Shopping bag, ${cartCount} items`} className={icon}>
            <ShoppingBag size={20} />
            <Badge n={cartCount} />
          </button>
          <button
            className={`${icon} lg:hidden`}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.ul
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden px-5 lg:hidden"
          >
            {links.map((l) => (
              <li key={l.label} className="border-t border-beige">
                <Link to={l.to} className="block py-3.5 font-serif text-xl">
                  {l.label}
                </Link>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </header>
  )
}