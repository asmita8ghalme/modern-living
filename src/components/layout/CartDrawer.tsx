import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react'
import { formatPrice, getProduct } from '../../data/products'
import { useShop } from '../../context/ShopContext'
import SmartImage from '../ui/SmartImage'

export default function CartDrawer() {
  const { cart, drawerOpen, closeCart, changeQty, removeFromCart, subtotal, cartCount } = useShop()

  useEffect(() => {
    if (!drawerOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeCart()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [drawerOpen, closeCart])

  return (
    <>
      <AnimatePresence>
        {drawerOpen && (
          <motion.div
            key="bg"
            className="fixed inset-0 z-[60] bg-charcoal/25 backdrop-blur-[2px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
          />
        )}
      </AnimatePresence>
      <AnimatePresence>
        {drawerOpen && (
          <motion.aside
            key="panel"
            role="dialog"
            aria-modal="true"
            aria-label="Shopping bag"
            className="fixed right-0 top-0 z-[70] flex h-full w-full max-w-md flex-col bg-ivory shadow-lift"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex items-center justify-between border-b border-beige px-6 py-5">
              <h2 className="text-2xl">Your bag ({cartCount})</h2>
              <button onClick={closeCart} aria-label="Close bag" className="rounded-full p-2 hover:bg-beige/70">
                <X size={20} />
              </button>
            </div>

            {cart.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
                <ShoppingBag size={36} className="text-warmgrey" />
                <p className="mt-4 font-serif text-2xl">Your bag is empty</p>
                <p className="mt-1 text-charcoal/70">Add a piece you love and it will appear here.</p>
                <Link to="/#collections" onClick={closeCart} className="btn-gold mt-6">Browse collections</Link>
              </div>
            ) : (
              <>
                <ul className="flex-1 space-y-5 overflow-y-auto px-6 py-6">
                  {cart.map((l) => {
                    const p = getProduct(l.id)
                    if (!p) return null
                    return (
                      <li key={`${l.id}-${l.color}`} className="flex gap-4">
                        <div className="h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-beige">
                          <SmartImage src={p.image} alt={p.name} className="h-full w-full object-cover" />
                        </div>
                        <div className="flex-1">
                          <p className="font-serif text-lg leading-snug">{p.name}</p>
                          <p className="text-sm text-warmgrey">{l.color}</p>
                          <p className="mt-1 text-gold-dark">{formatPrice(p.price)}</p>
                          <div className="mt-2 flex items-center gap-3">
                            <div className="flex items-center rounded-full border border-charcoal/20 bg-white">
                              <button onClick={() => changeQty(l.id, l.color, -1)} aria-label="Decrease quantity" className="p-2"><Minus size={14} /></button>
                              <span className="w-6 text-center text-sm">{l.qty}</span>
                              <button onClick={() => changeQty(l.id, l.color, 1)} aria-label="Increase quantity" className="p-2"><Plus size={14} /></button>
                            </div>
                            <button onClick={() => removeFromCart(l.id, l.color)} aria-label={`Remove ${p.name}`} className="p-2 text-warmgrey hover:text-gold-dark">
                              <Trash2 size={16} />
                            </button>
                          </div>
                        </div>
                      </li>
                    )
                  })}
                </ul>
                <div className="border-t border-beige bg-white px-6 py-5">
                  <div className="flex items-center justify-between text-lg">
                    <span>Subtotal</span>
                    <span className="font-medium">{formatPrice(subtotal)}</span>
                  </div>
                  <p className="mt-1 text-sm text-warmgrey">Shipping and taxes are calculated at checkout (demo).</p>
                  <Link to="/checkout" onClick={closeCart} className="btn-gold mt-4 w-full">Checkout (demo)</Link>
                </div>
              </>
            )}
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  )
}