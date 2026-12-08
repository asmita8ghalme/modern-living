import { Link } from 'react-router-dom'

/** Temporary page for routes that arrive in the next update. */
export default function ComingNext() {
  return (
    <section className="mx-auto flex min-h-[70vh] max-w-2xl flex-col items-center justify-center px-5 pt-24 text-center">
      <h1 className="text-4xl sm:text-5xl">This page is coming in the next update</h1>
      <p className="mt-4 text-charcoal/70">The shop, cart, wishlist and other pages are built in the next stages.</p>
      <Link to="/" className="btn-gold mt-8">Back to home</Link>
    </section>
  )
}