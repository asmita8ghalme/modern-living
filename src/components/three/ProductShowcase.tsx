import { BedPro, DiningPro, BedPlatform, BedCanopy, DiningRound, DiningBench } from './ProductModels'
import { useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { ContactShadows, Float, OrbitControls, RoundedBox } from '@react-three/drei'
import { useReducedMotion } from 'framer-motion'
import { Pause, Play } from 'lucide-react'

type V3 = [number, number, number]
type Kind = 'sofa' | 'chair' | 'coffee' | 'bed' | 'dining' | 'lounge' | 'bed2' | 'bed3' | 'dining2' | 'dining3'
type PaletteName = 'fabric' | 'wood'

interface Look {
  color: string
  roughness: number
  metalness: number
}
interface Swatch {
  name: string
  hex: string
}
interface Finish {
  name: string
  roughness: number
  metalness: number
}
interface Item {
  id: string
  name: string
  price: number
  kind: Kind
  palette: PaletteName
  scale: number
}

const items: Item[] = [
  { id: 'sofa', name: 'Cloud Sofa', price: 89999, kind: 'sofa', palette: 'fabric', scale: 1 },
  { id: 'chair', name: 'Nordic Chair', price: 24999, kind: 'chair', palette: 'fabric', scale: 1.6 },
  { id: 'coffee', name: 'Aura Coffee Table', price: 19999, kind: 'coffee', palette: 'wood', scale: 1.3 },
  { id: 'bed', name: 'Comfort Bed', price: 74999, kind: 'bed', palette: 'fabric', scale: 0.85 },
  { id: 'dining', name: 'Elite Dining Table', price: 59999, kind: 'dining', palette: 'wood', scale: 1 },
  { id: 'lounge', name: 'Lounge Chair', price: 32999, kind: 'lounge', palette: 'fabric', scale: 1.35 },
  { id: 'bed2', name: 'Haven Platform Bed', price: 54999, kind: 'bed2', palette: 'fabric', scale: 0.85 },
  { id: 'bed3', name: 'Regal Canopy Bed', price: 98999, kind: 'bed3', palette: 'fabric', scale: 0.7 },
  { id: 'dining2', name: 'Orbit Round Dining Table', price: 44999, kind: 'dining2', palette: 'wood', scale: 1 },
  { id: 'dining3', name: 'Harvest Bench Table', price: 69999, kind: 'dining3', palette: 'wood', scale: 1 },
]

const palettes: Record<PaletteName, { colors: Swatch[]; finishes: Finish[] }> = {
  fabric: {
    colors: [
      { name: 'Sand', hex: '#D8CBB8' },
      { name: 'Sage', hex: '#9CAF9A' },
      { name: 'Stone', hex: '#B8B2AA' },
      { name: 'Clay', hex: '#C98F7A' },
      { name: 'Mist', hex: '#8FA3B8' },
      { name: 'Coral', hex: '#E8745C' },
      { name: 'Teal', hex: '#2A9D8F' },
      { name: 'Mustard', hex: '#E9B44C' },
      { name: 'Rose', hex: '#D9708A' },
      { name: 'Royal Blue', hex: '#3F6FD1' },
    ],
    finishes: [
      { name: 'Fabric', roughness: 0.95, metalness: 0 },
      { name: 'Velvet', roughness: 0.6, metalness: 0 },
      { name: 'Leather', roughness: 0.35, metalness: 0.08 },
    ],
  },
  wood: {
    colors: [
      { name: 'Oak', hex: '#C9A878' },
      { name: 'Walnut', hex: '#8A6445' },
      { name: 'Birch', hex: '#E3D3B5' },
      { name: 'Whitewash', hex: '#EFE9DF' },
      { name: 'Teal', hex: '#2A9D8F' },
      { name: 'Coral', hex: '#E8745C' },
      { name: 'Mustard', hex: '#E9B44C' },
    ],
    finishes: [
      { name: 'Matte', roughness: 0.85, metalness: 0 },
      { name: 'Satin', roughness: 0.5, metalness: 0.02 },
      { name: 'Gloss', roughness: 0.2, metalness: 0.05 },
    ],
  },
}

const white: Look = { color: '#F4F0EA', roughness: 0.9, metalness: 0 }
const oak: Look = { color: '#C9A878', roughness: 0.6, metalness: 0 }

function Gold() {
  return <meshStandardMaterial color="#C6A574" metalness={0.8} roughness={0.3} />
}

function Leg({ x, z, h = 0.24, r = 0.06, look }: { x: number; z: number; h?: number; r?: number; look?: Look }) {
  return (
    <mesh position={[x, h / 2, z]}>
      <cylinderGeometry args={[r, r * 0.75, h, 16]} />
      {look ? <meshStandardMaterial color={look.color} roughness={look.roughness} metalness={look.metalness} /> : <Gold />}
    </mesh>
  )
}

function Block({ size, pos, rot, look, radius = 0.1 }: { size: V3; pos: V3; rot?: V3; look: Look; radius?: number }) {
  const r = Math.min(radius, Math.min(...size) / 2 - 0.005)
  return (
    <RoundedBox args={size} radius={r} smoothness={4} position={pos} rotation={rot}>
      <meshStandardMaterial color={look.color} roughness={look.roughness} metalness={look.metalness} />
    </RoundedBox>
  )
}

interface ModelProps {
  look: Look
}

function Sofa({ look }: ModelProps) {
  return (
    <group>
      {([[-1.35, -0.5], [1.35, -0.5], [-1.35, 0.5], [1.35, 0.5]] as const).map(([x, z]) => (
        <Leg key={`${x}${z}`} x={x} z={z} />
      ))}
      <Block size={[3, 0.45, 1.4]} pos={[0, 0.5, 0]} look={look} />
      {[-0.7, 0.7].map((x) => (
        <Block key={`s${x}`} size={[1.3, 0.28, 1.1]} pos={[x, 0.88, 0.1]} look={look} />
      ))}
      <Block size={[3.8, 0.95, 0.4]} pos={[0, 1.2, -0.5]} look={look} radius={0.12} />
      {[-0.7, 0.7].map((x) => (
        <Block key={`b${x}`} size={[1.3, 0.7, 0.3]} pos={[x, 1.2, -0.2]} look={look} radius={0.12} />
      ))}
      {[-1.7, 1.7].map((x) => (
        <Block key={`a${x}`} size={[0.4, 0.85, 1.4]} pos={[x, 0.95, 0]} look={look} radius={0.12} />
      ))}
    </group>
  )
}

function Chair({ look }: ModelProps) {
  return (
    <group>
      {([[-0.38, -0.38], [0.38, -0.38], [-0.38, 0.38], [0.38, 0.38]] as const).map(([x, z]) => (
        <Leg key={`${x}${z}`} x={x} z={z} h={0.85} r={0.045} look={oak} />
      ))}
      <Block size={[1, 0.14, 1]} pos={[0, 0.9, 0]} look={look} radius={0.06} />
      <Block size={[1, 0.8, 0.12]} pos={[0, 1.35, -0.46]} rot={[-0.12, 0, 0]} look={look} radius={0.05} />
    </group>
  )
}

function Coffee({ look }: ModelProps) {
  return (
    <group>
      {([[0.8, 0], [-0.4, 0.69], [-0.4, -0.69]] as const).map(([x, z]) => (
        <Leg key={`${x}${z}`} x={x} z={z} h={0.72} r={0.04} />
      ))}
      <mesh position={[0, 0.72, 0]}>
        <cylinderGeometry args={[1.1, 1.1, 0.08, 48]} />
        <meshStandardMaterial color={look.color} roughness={look.roughness} metalness={look.metalness} />
      </mesh>
      <mesh position={[0, 0.3, 0]}>
        <cylinderGeometry args={[0.8, 0.8, 0.05, 48]} />
        <meshStandardMaterial color={look.color} roughness={look.roughness} metalness={look.metalness} />
      </mesh>
    </group>
  )
}

function Bed({ look }: ModelProps) {
  return (
    <group>
      {([[-1.1, -1.4], [1.1, -1.4], [-1.1, 1.4], [1.1, 1.4]] as const).map(([x, z]) => (
        <Leg key={`${x}${z}`} x={x} z={z} h={0.15} r={0.05} />
      ))}
      <Block size={[2.4, 0.3, 3.1]} pos={[0, 0.3, 0]} look={look} />
      <Block size={[2.2, 0.3, 2.9]} pos={[0, 0.6, 0.05]} look={white} />
      <Block size={[2.26, 0.07, 1.5]} pos={[0, 0.78, 0.7]} look={look} radius={0.03} />
      <Block size={[2.6, 1.5, 0.2]} pos={[0, 0.9, -1.55]} look={look} radius={0.08} />
      {[-0.55, 0.55].map((x) => (
        <Block key={`p${x}`} size={[0.9, 0.2, 0.5]} pos={[x, 0.85, -1.1]} look={white} radius={0.08} />
      ))}
    </group>
  )
}

function Dining({ look }: ModelProps) {
  return (
    <group>
      {([[-1.3, -0.65], [1.3, -0.65], [-1.3, 0.65], [1.3, 0.65]] as const).map(([x, z]) => (
        <Leg key={`${x}${z}`} x={x} z={z} h={0.94} r={0.07} look={look} />
      ))}
      <Block size={[3, 0.12, 1.6]} pos={[0, 1, 0]} look={look} radius={0.05} />
    </group>
  )
}

function Lounge({ look }: ModelProps) {
  return (
    <group>
      {([[-0.5, -0.45], [0.5, -0.45], [-0.5, 0.45], [0.5, 0.45]] as const).map(([x, z]) => (
        <Leg key={`${x}${z}`} x={x} z={z} h={0.3} r={0.05} />
      ))}
      <Block size={[1.3, 0.35, 1.2]} pos={[0, 0.5, 0.05]} look={look} />
      <Block size={[1.3, 1, 0.28]} pos={[0, 1.1, -0.55]} rot={[-0.2, 0, 0]} look={look} radius={0.12} />
      {[-0.78, 0.78].map((x) => (
        <Block key={`a${x}`} size={[0.25, 0.55, 1.1]} pos={[x, 0.85, 0.05]} look={look} radius={0.1} />
      ))}
    </group>
  )
}

const models: Record<Kind, (props: ModelProps) => JSX.Element> = {
  sofa: Sofa,
  chair: Chair,
  coffee: Coffee,
  bed: BedPro,
  dining: DiningPro,
  bed2: BedPlatform,
  bed3: BedCanopy,
  dining2: DiningRound,
  dining3: DiningBench,
  lounge: Lounge,
}

export default function ProductShowcase() {
  const reduce = useReducedMotion()
  const [item, setItem] = useState<Item>(items[0])
  const [colorName, setColorName] = useState(palettes[items[0].palette].colors[0].name)
  const [finishName, setFinishName] = useState(palettes[items[0].palette].finishes[0].name)
  const [spin, setSpin] = useState(!reduce)

  const pal = palettes[item.palette]
  const color = pal.colors.find((c) => c.name === colorName) ?? pal.colors[0]
  const finish = pal.finishes.find((f) => f.name === finishName) ?? pal.finishes[0]
  const look: Look = { color: color.hex, roughness: finish.roughness, metalness: finish.metalness }
  const Model = models[item.kind]

  const choose = (next: Item) => {
    setItem(next)
    setColorName(palettes[next.palette].colors[0].name)
    setFinishName(palettes[next.palette].finishes[0].name)
  }

  const chip = (active: boolean) =>
    `shrink-0 rounded-full border px-4 py-2 text-sm transition ${
      active ? 'border-gold bg-gold text-white' : 'border-charcoal/20 bg-white hover:border-gold'
    }`

  return (
    <section id="showcase-3d" className="mx-auto max-w-7xl scroll-mt-20 px-5 py-24 lg:px-8">
      <div className="max-w-xl">
        <h2 className="text-4xl sm:text-5xl">Pick a piece. Turn it 360&deg;.</h2>
        <p className="mt-3 text-charcoal/70">
          Choose any product, then drag to rotate it, scroll to zoom, and try different colours and finishes.
        </p>
      </div>

      <div className="mt-8 flex gap-2 overflow-x-auto pb-2" role="group" aria-label="Choose a product">
        {items.map((it) => (
          <button key={it.id} aria-pressed={it.id === item.id} onClick={() => choose(it)} className={chip(it.id === item.id)}>
            {it.name}
          </button>
        ))}
      </div>

      <div className="mt-6 grid gap-8 lg:grid-cols-[1fr_280px]">
        <div className="h-[380px] overflow-hidden rounded-3xl border border-beige bg-gradient-to-b from-white to-beige/60 shadow-soft sm:h-[520px]">
          <Canvas dpr={[1, 1.75]} camera={{ position: [4.2, 2.2, 5.6], fov: 40 }}>
            <ambientLight intensity={0.9} />
            <hemisphereLight args={['#ffffff', '#E8DFD2', 0.7]} />
            <directionalLight position={[5, 8, 5]} intensity={1.4} />
            <directionalLight position={[-6, 4, -4]} intensity={0.5} />
            <Float speed={1.4} rotationIntensity={0} floatIntensity={0.35} floatingRange={[-0.05, 0.08]}>
              <group position={[0, -0.6, 0]}>
                <group scale={item.scale}>
                  <Model look={look} />
                </group>
              </group>
            </Float>
            <ContactShadows position={[0, -0.62, 0]} opacity={0.35} scale={9} blur={2.6} far={2.5} />
            <OrbitControls
              enablePan={false}
              minDistance={3}
              maxDistance={10}
              maxPolarAngle={Math.PI / 2.05}
              autoRotate={spin}
              autoRotateSpeed={2.2}
            />
          </Canvas>
        </div>

        <div className="space-y-7">
          <div>
            <p className="font-serif text-2xl">Modern Living {item.name}</p>
            <p className="mt-1 text-gold-dark">&#8377;{item.price.toLocaleString('en-IN')}</p>
          </div>

          <div>
            <p className="font-serif text-xl">Colour: {color.name}</p>
            <div className="mt-3 flex flex-wrap gap-3">
              {pal.colors.map((c) => (
                <button
                  key={c.name}
                  aria-label={c.name}
                  aria-pressed={c.name === color.name}
                  onClick={() => setColorName(c.name)}
                  style={{ backgroundColor: c.hex }}
                  className={`h-10 w-10 rounded-full border-2 transition ${
                    c.name === color.name ? 'scale-110 border-gold' : 'border-white shadow-soft'
                  }`}
                />
              ))}
            </div>
          </div>

          <div>
            <p className="font-serif text-xl">Finish: {finish.name}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {pal.finishes.map((f) => (
                <button key={f.name} aria-pressed={f.name === finish.name} onClick={() => setFinishName(f.name)} className={chip(f.name === finish.name)}>
                  {f.name}
                </button>
              ))}
            </div>
          </div>

          <button onClick={() => setSpin((v) => !v)} className="btn-outline gap-2">
            {spin ? <Pause size={16} /> : <Play size={16} />}
            {spin ? 'Pause rotation' : 'Auto rotate'}
          </button>
        </div>
      </div>
    </section>
  )
}
export { models, Bed, Dining }
