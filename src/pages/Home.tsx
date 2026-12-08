import { lazy, Suspense } from 'react'
import Hero from '../components/home/Hero'
import Categories from '../components/home/Categories'
import FeaturedProducts from '../components/home/FeaturedProducts'

const ProductShowcase = lazy(() => import('../components/three/ProductShowcase'))
const RoomVisualizer = lazy(() => import('../components/three/RoomVisualizer'))

export default function Home() {
  return (
    <>
      <Hero />
      <Categories />
      <FeaturedProducts />
      <Suspense fallback={<div className="h-[600px]" aria-hidden="true" />}>
        <ProductShowcase />
      </Suspense>
      <Suspense fallback={<div className="h-[600px]" aria-hidden="true" />}>
        <RoomVisualizer />
      </Suspense>
    </>
  )
}