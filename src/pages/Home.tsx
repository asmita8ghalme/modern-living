import { lazy, Suspense } from 'react'
import Hero from '../components/home/Hero'
import Categories from '../components/home/Categories'
import FeaturedProducts from '../components/home/FeaturedProducts'
import BrandStory from '../components/home/BrandStory'
import WhyChoose from '../components/home/WhyChoose'
import Testimonials from '../components/home/Testimonials'
import FinalCta from '../components/home/FinalCta'
import Reveal from '../components/ui/Reveal'

const ProductShowcase = lazy(() => import('../components/three/ProductShowcase'))
const RoomVisualizer = lazy(() => import('../components/three/RoomVisualizer'))

function Loading() {
  return (
    <div className="mx-auto max-w-7xl px-5 py-16 lg:px-8" aria-hidden="true">
      <div className="h-[420px] animate-pulse rounded-3xl bg-beige/50 sm:h-[560px]" />
    </div>
  )
}

export default function Home() {
  return (
    <>
      <Hero />
      <div className="bg-white/70">
        <Categories />
      </div>
      <FeaturedProducts />
      <div className="bg-white/70">
        <BrandStory />
      </div>
      <Reveal>
        <Suspense fallback={<Loading />}>
          <ProductShowcase />
        </Suspense>
      </Reveal>
      <Reveal>
        <Suspense fallback={<Loading />}>
          <RoomVisualizer />
        </Suspense>
      </Reveal>
      <WhyChoose />
      <div className="bg-white/70">
        <Testimonials />
      </div>
      <FinalCta />
    </>
  )
}