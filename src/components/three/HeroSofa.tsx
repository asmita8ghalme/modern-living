import { useEffect, useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { ContactShadows, Float } from '@react-three/drei'
import type { Group } from 'three'
import { useReducedMotion } from 'framer-motion'
import { models } from './ProductShowcase'

const Sofa = models.sofa
const look = { color: '#D8CBB8', roughness: 0.95, metalness: 0 }

function Scene({ reduce, mobile }: { reduce: boolean; mobile: boolean }) {
  const spin = useRef<Group>(null)
  const mouse = useRef({ x: 0, y: 0 })

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1
      mouse.current.y = (e.clientY / window.innerHeight) * 2 - 1
    }
    window.addEventListener('mousemove', onMove, { passive: true })
    return () => window.removeEventListener('mousemove', onMove)
  }, [])

  useFrame((state, dt) => {
    if (reduce) return
    if (spin.current) spin.current.rotation.y += dt * 0.35
    const k = 1 - Math.exp(-dt * 3)
    const cam = state.camera
    cam.position.x += (4.6 + mouse.current.x * 1.2 - cam.position.x) * k
    cam.position.y += (2.6 - mouse.current.y * 0.7 - cam.position.y) * k
    cam.lookAt(0, 0.4, 0)
  })

  return (
    <>
      <ambientLight intensity={0.95} />
      <hemisphereLight args={['#ffffff', '#E8DFD2', 0.7]} />
      <directionalLight position={[5, 8, 5]} intensity={1.4} />
      <directionalLight position={[-6, 4, -4]} intensity={0.5} />
      <Float speed={reduce ? 0 : 1.4} rotationIntensity={0} floatIntensity={0.35} floatingRange={[-0.05, 0.08]}>
        <group position={[0, -0.6, 0]}>
          <group ref={spin} rotation={[0, 0.6, 0]}>
            <Sofa look={look} />
          </group>
        </group>
      </Float>
      <ContactShadows position={[0, -0.62, 0]} opacity={0.35} scale={9} blur={2.6} far={2.5} resolution={mobile ? 256 : 512} />
    </>
  )
}

export default function HeroSofa() {
  const reduce = useReducedMotion() ?? false
  const [mobile] = useState(() => window.matchMedia('(max-width: 767px)').matches)
  return (
    <Canvas dpr={[1, mobile ? 1.25 : 1.75]} camera={{ position: [4.6, 2.6, 6.2], fov: 38 }}>
      <Scene reduce={reduce} mobile={mobile} />
    </Canvas>
  )
}