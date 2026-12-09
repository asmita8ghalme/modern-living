import { Canvas } from '@react-three/fiber'
import { ContactShadows, Float, OrbitControls } from '@react-three/drei'
import { models } from './ProductShowcase'
import { extraModels } from './ProductModels'

interface Look {
  color: string
  roughness: number
  metalness: number
}
type ModelFn = (props: { look: Look }) => JSX.Element

const all: Record<string, ModelFn> = { ...models, ...extraModels }

interface Cfg {
  kind: string
  scale: number
  wood: boolean
}

const config: Record<string, Cfg> = {
  // Living Room
  'cloud-sofa': { kind: 'sofa', scale: 1, wood: false },
  'nordic-chair': { kind: 'chair', scale: 1.6, wood: false },
  'aura-coffee-table': { kind: 'coffee', scale: 1.3, wood: true },
  'lounge-chair': { kind: 'lounge', scale: 1.35, wood: false },
  'haven-loveseat': { kind: 'sofa', scale: 0.8, wood: false },
  'cove-side-table': { kind: 'coffee', scale: 0.95, wood: true },
  // Bedroom
  'comfort-bed': { kind: 'bed', scale: 0.85, wood: false },
  'haven-platform-bed': { kind: 'bed2', scale: 0.85, wood: false },
  'regal-canopy-bed': { kind: 'bed3', scale: 0.7, wood: false },
  'serene-queen-bed': { kind: 'bed', scale: 0.8, wood: false },
  'drift-low-bed': { kind: 'bed2', scale: 0.8, wood: false },
  'majestic-king-bed': { kind: 'bed3', scale: 0.65, wood: false },
  // Dining Room
  'elite-dining-table': { kind: 'dining', scale: 1, wood: true },
  'orbit-round-dining-table': { kind: 'dining2', scale: 1, wood: true },
  'harvest-bench-table': { kind: 'dining3', scale: 1, wood: true },
  'classic-six-seater': { kind: 'dining', scale: 0.9, wood: true },
  'bistro-round-table': { kind: 'dining2', scale: 0.85, wood: true },
  'farmhouse-family-table': { kind: 'dining3', scale: 0.9, wood: true },
  // Office Furniture
  'oakline-work-desk': { kind: 'desk', scale: 0.95, wood: true },
  'ergo-office-chair': { kind: 'officechair', scale: 1.4, wood: false },
  'studio-compact-desk': { kind: 'desk', scale: 0.8, wood: true },
  'executive-desk': { kind: 'desk', scale: 1.05, wood: true },
  'mesh-task-chair': { kind: 'officechair', scale: 1.3, wood: false },
  'boardroom-executive-chair': { kind: 'officechair', scale: 1.5, wood: false },
  // Lighting
  'aurelia-floor-lamp': { kind: 'floorlamp', scale: 0.85, wood: false },
  'luna-table-lamp': { kind: 'tablelamp', scale: 1.6, wood: false },
  'arc-floor-lamp': { kind: 'floorlamp', scale: 0.8, wood: false },
  'halo-table-lamp': { kind: 'tablelamp', scale: 1.5, wood: false },
  'bedside-lamp': { kind: 'tablelamp', scale: 1.7, wood: false },
  'reading-floor-lamp': { kind: 'floorlamp', scale: 0.9, wood: false },
  // Home Decor
  'serene-vase-set': { kind: 'vases', scale: 1.4, wood: false },
  'woven-area-rug': { kind: 'rug', scale: 1.1, wood: false },
  'terra-vase-set': { kind: 'vases', scale: 1.4, wood: false },
  'cloud-shag-rug': { kind: 'rug', scale: 1.1, wood: false },
  'accent-vase-trio': { kind: 'vases', scale: 1.3, wood: false },
  'runner-rug': { kind: 'rug', scale: 1.0, wood: false },
}

interface Props {
  productId: string
  hex: string
}

/** Rotating 3D model whose real colour follows the chosen swatch. */
export default function ProductViewer3D({ productId, hex }: Props) {
  const cfg = config[productId]
  const Model = cfg ? all[cfg.kind] : undefined
  if (!cfg || !Model) return null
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