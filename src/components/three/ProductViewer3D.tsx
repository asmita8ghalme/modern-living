import { Canvas } from '@react-three/fiber'
import { ContactShadows, Float, OrbitControls } from '@react-three/drei'
import { models } from './ProductShowcase'

type ModelKey = keyof typeof models

const config: Record<string, { kind: ModelKey; scale: number; wood: boolean }> = {
  'cloud-sofa': { kind: 'sofa', scale: 1, wood: false },
  'nordic-chair': { kind: 'chair', scale: 1.6, wood: false },
  'aura-coffee-table': { kind: 'coffee', scale: 1.3, wood: true },
  'comfort-bed': { kind: 'bed', scale: 0.85, wood: false },
  'haven-platform-bed': { kind: 'bed2', scale: 0.85, wood: false },
  'regal-canopy-bed': { kind: 'bed3', scale: 0.7, wood: false },
  'elite-dining-table': { kind: 'dining', scale: 1, wood: true },
  'orbit-round-dining-table': { kind: 'dining2', scale: 1, wood: true },
  'harvest-bench-table': { kind: 'dining3', scale: 1, wood: true },
  'lounge-chair': { kind: 'lounge', scale: 1.35, wood: false },
}

interface Props {
  productId: string
  hex: string
}

/** Rotating 3D model whose real colour follows the chosen swatch. */
export default function ProductViewer3D({ productId, hex }: Props) {
  const cfg = config[productId]
  if (!cfg) return null
  const Model = models[cfg.kind]
  const look = { color: hex, roughness: cfg.wood ? 0.85 : 0.95, metalness: 0 }

  return (
    <Canvas dpr={[1, 1.5]} camera={{ position: [4.2, 2.2, 5.6], fov: 40 }}>
      <ambientLight intensity={0.9} />
      <hemisphereLight args={['#ffffff', '#E8DFD2', 0.7]} />
      <directionalLight position={[5, 8, 5]} intensity={1.4} />
      <directionalLight position={[-6, 4, -4]} intensity={0.5} />
      <Float speed={1.4} rotationIntensity={0} floatIntensity={0.35} floatingRange={[-0.05, 0.08]}>
        <group position={[0, -0.6, 0]}>
          <group scale={cfg.scale}>
            <Model look={look} />
          </group>
        </group>
      </Float>
      <ContactShadows position={[0, -0.62, 0]} opacity={0.35} scale={9} blur={2.6} far={2.5} />
      <OrbitControls enablePan={false} minDistance={3} maxDistance={10} maxPolarAngle={Math.PI / 2.05} autoRotate autoRotateSpeed={2.2} />
    </Canvas>
  )
}