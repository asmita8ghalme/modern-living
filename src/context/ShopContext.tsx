import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import { getProduct } from '../data/products'

export interface CartLine {
  id: string
  color: string
  qty: number
}

interface ShopState {
  cart: CartLine[]
  wishlist: string[]
  cartCount: number
  wishlistCount: number
  subtotal: number
  drawerOpen: boolean
  openCart: () => void
  closeCart: () => void
  addToCart: (id: string, color: string, qty?: number) => void
  changeQty: (id: string, color: string, delta: number) => void
  removeFromCart: (id: string, color: string) => void
  clearCart: () => void
  toggleWishlist: (id: string) => void
}

const Ctx = createContext<ShopState | null>(null)

function load(key: string): unknown {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

function save(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    /* storage may be unavailable; the site still works for this visit */
  }
}

export function ShopProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartLine[]>(() => {
    const v = load('ml-cart')
    if (!Array.isArray(v)) return []
    return (v as CartLine[]).filter(
      (l) => l && typeof l.id === 'string' && typeof l.color === 'string' && typeof l.qty === 'number' && !!getProduct(l.id),
    )
  })
  const [wishlist, setWishlist] = useState<string[]>(() => {
    const v = load('ml-wishlist')
    if (!Array.isArray(v)) return []
    return (v as unknown[]).filter((x): x is string => typeof x === 'string' && !!getProduct(x))
  })
  const [drawerOpen, setDrawerOpen] = useState(false)

  useEffect(() => save('ml-cart', cart), [cart])
  useEffect(() => save('ml-wishlist', wishlist), [wishlist])

  const addToCart = useCallback((id: string, color: string, qty = 1) => {
    setCart((prev) => {
      const found = prev.find((l) => l.id === id && l.color === color)
      if (found) return prev.map((l) => (l === found ? { ...l, qty: Math.min(10, l.qty + qty) } : l))
      return [...prev, { id, color, qty: Math.min(10, qty) }]
    })
    setDrawerOpen(true)
  }, [])

  const changeQty = useCallback((id: string, color: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((l) => (l.id === id && l.color === color ? { ...l, qty: Math.min(10, l.qty + delta) } : l))
        .filter((l) => l.qty > 0),
    )
  }, [])

  const removeFromCart = useCallback((id: string, color: string) => {
    setCart((prev) => prev.filter((l) => !(l.id === id && l.color === color)))
  }, [])

  const clearCart = useCallback(() => setCart([]), [])

  const toggleWishlist = useCallback((id: string) => {
    setWishlist((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]))
  }, [])

  const openCart = useCallback(() => setDrawerOpen(true), [])
  const closeCart = useCallback(() => setDrawerOpen(false), [])

  const value = useMemo<ShopState>(() => {
    const cartCount = cart.reduce((n, l) => n + l.qty, 0)
    const subtotal = cart.reduce((sum, l) => sum + (getProduct(l.id)?.price ?? 0) * l.qty, 0)
    return {
      cart,
      wishlist,
      cartCount,
      wishlistCount: wishlist.length,
      subtotal,
      drawerOpen,
      openCart,
      closeCart,
      addToCart,
      changeQty,
      removeFromCart,
      clearCart,
      toggleWishlist,
    }
  }, [cart, wishlist, drawerOpen, openCart, closeCart, addToCart, changeQty, removeFromCart, clearCart, toggleWishlist])

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export function useShop(): ShopState {
  const v = useContext(Ctx)
  if (!v) throw new Error('useShop must be used inside ShopProvider')
  return v
}