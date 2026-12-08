import { useEffect, useRef, useState } from 'react'
import type { MutableRefObject } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { ContactShadows, OrbitControls } from '@react-three/drei'
import { Vector3 } from 'three'
import { models } from './ProductShowcase'

type V3 = [number, number, number]

interface Preset {
  name: string
  pos: V3
  look: V3
}

interface RoomStyle {
  name: string
  wall: string
  floor: string
  rug: string
  accent: string
  wood: string
}

const presets: Preset[] = [
  { name: 'Corner view', pos: [6.8, 3.7, 6.8], look: [0, 1, -0.4] },
  { name: 'Front view', pos: [0, 2.3, 9], look: [0, 1.1, -0.6] },
  { name: 'Top view', pos: [0.01, 11, 1.6], look: [0, 0, -0.4] },
  { name: 'Sofa close-up', pos: [2.4, 1.6, 2.4], look: [0, 0.9, -1.8] },
]

const styles: RoomStyle[] = [
  { name: 'Scandinavian', wall: '#F4F1EA', floor: '#D9C4A0', rug: '#E8DFD2', accent: '#9CAF9A', wood: '#C9A878' },
  { name: 'Warm Classic', wall: '#EFE3D2', floor: '#B98F62', rug: '#D9B99B', accent: '#C98F7A', wood: '#8A6445' },
  { name: 'Modern Minimal', wall: '#FAFAF8', floor: '#CFC8BE', rug: '#EDEAE4', accent: '#8FA3B8', wood: '#E3D3B5' },
]

const fabrics = [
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
]

const Sofa = models.sofa
const Coffee = models.coffee
const Lounge = models.lounge

function CameraRig({ preset, animating }: { preset: Preset; animating: MutableRefObject<boolean> }) {
  const { camera } = useThree()
  const controls = useThree((s) => s.controls) as unknown as { target: Vector3; update: () => void } | null
  const goal = useRef({ pos: new Vector3(), look: new Vector3() })

  useEffect(() => {
    goal.current.pos.set(preset.pos[0], preset.pos[1], preset.pos[2])
    goal.current.look.set(preset.look[0], preset.look[1], preset.look[2])
    animating.current = true
  }, [preset, animating])

  useFrame((_, dt) => {
    if (!animating.current) return
    const k = 1 - Math.exp(-dt * 4)
    camera.position.lerp(goal.current.pos, k)
    if (controls) {
      controls.target.lerp(goal.current.look, k)
      controls.update()
    } else {
      camera.lookAt(goal.current.look)
    }
    if (camera.position.distanceTo(goal.current.pos) < 0.03) animating.current = false
  })
  return null
}

function Plant({ pos, s = 1, pot }: { pos: V3; s?: number; pot: string }) {
  const leaves: [number, number, number, number][] = [
    [0, 1.0, 0, 0.45],
    [0.25, 1.35, 0.1, 0.35],
    [-0.25, 1.3, -0.1, 0.35],
    [0.05, 1.7, 0.05, 0.3],
  ]
  return (
    <group position={pos} scale={s}>
      <mesh position={[0, 0.3, 0]}>
        <cylinderGeometry args={[0.28, 0.2, 0.6, 24]} />
        <meshStandardMaterial color={pot} roughness={0.7} />
      </mesh>
      <mesh position={[0, 0.65, 0]}>
        <cylinderGeometry args={[0.04, 0.04, 0.6, 8]} />
        <meshStandardMaterial color="#8A6445" roughness={1} />
      </mesh>
      {leaves.map(([x, y, z, r]) => (
        <mesh key={`${x}${y}`} position={[x, y, z]}>
          <sphereGeometry args={[r, 20, 20]} />
          <meshStandardMaterial color="#7FA07D" roughness={1} />
        </mesh>
      ))}
    </group>
  )
}

function Lamp({ pos }: { pos: V3 }) {
  return (
    <group position={pos}>
      <mesh position={[0, 0.03, 0]}>
        <cylinderGeometry args={[0.3, 0.32, 0.06, 32]} />
        <meshStandardMaterial color="#C6A574" metalness={0.8} roughness={0.3} />
      </mesh>
      <mesh position={[0, 0.85, 0]}>
        <cylinderGeometry args={[0.025, 0.025, 1.7, 12]} />
        <meshStandardMaterial color="#C6A574" metalness={0.8} roughness={0.3} />
      </mesh>
      <mesh position={[0, 1.85, 0]}>
        <cylinderGeometry args={[0.28, 0.4, 0.5, 32, 1, true]} />
        <meshStandardMaterial color="#FFF4DD" emissive="#FFE2A8" emissiveIntensity={0.7} side={2} roughness={1} />
      </mesh>
      <pointLight position={[0, 1.8, 0]} intensity={5} distance={7} decay={2} color="#FFD9A0" />
    </group>
  )
}

function Frame({ pos, size, fill }: { pos: V3; size: [number, number]; fill: string }) {
  return (
    <group position={pos}>
      <mesh>
        <boxGeometry args={[size[0], size[1], 0.05]} />
        <meshStandardMaterial color="#C6A574" metalness={0.6} roughness={0.4} />
      </mesh>
      <mesh position={[0, 0, 0.03]}>
        <planeGeometry args={[size[0] - 0.12, size[1] - 0.12]} />
        <meshStandardMaterial color={fill} roughness={1} />
      </mesh>
    </group>
  )
}

interface RoomProps {
  style: RoomStyle
  sofaHex: string
  chairHex: string
  mobile: boolean
}

function Room({ style, sofaHex, chairHex, mobile }: RoomProps) {
  const sofaLook = { color: sofaHex, roughness: 0.95, metalness: 0 }
  const chairLook = { color: chairHex, roughness: 0.95, metalness: 0 }
  const woodLook = { color: style.wood, roughness: 0.6, metalness: 0 }

  return (
    <group>
      {/* floor and walls (open on the viewer's sides) */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0.5]}>
        <planeGeometry args={[8, 7]} />
        <meshStandardMaterial color={style.floor} roughness={0.8} />
      </mesh>
      <mesh position={[0, 1.6, -3]}>
        <planeGeometry args={[8, 3.2]} />
        <meshStandardMaterial color={style.wall} roughness={1} />
      </mesh>
      <mesh position={[-4, 1.6, 0.5]} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[7, 3.2]} />
        <meshStandardMaterial color={style.wall} roughness={1} />
      </mesh>

      {/* window on the left wall */}
      <mesh position={[-3.98, 1.8, 0.4]} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[2.2, 1.7]} />
        <meshBasicMaterial color="#F7FAFD" toneMapped={false} />
      </mesh>
      <mesh position={[-3.96, 1.8, 0.4]} rotation={[0, Math.PI / 2, 0]}>
        <boxGeometry args={[0.04, 1.7, 0.06]} />
        <meshStandardMaterial color="#FFFFFF" />
      </mesh>
      <mesh position={[-3.96, 1.8, 0.4]} rotation={[0, Math.PI / 2, 0]}>
        <boxGeometry args={[2.2, 0.04, 0.06]} />
        <meshStandardMaterial color="#FFFFFF" />
      </mesh>

      {/* rug */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.012, -0.5]}>
        <planeGeometry args={[5, 3.2]} />
        <meshStandardMaterial color={style.rug} roughness={1} />
      </mesh>

      {/* furniture */}
      <group position={[0, 0, -2.2]}>
        <Sofa look={sofaLook} />
      </group>
      <group position={[0, 0, -0.3]} scale={0.65}>
        <Coffee look={woodLook} />
      </group>
      <group position={[2.9, 0, -0.3]} rotation={[0, -1.1, 0]} scale={1.1}>
        <Lounge look={chairLook} />
      </group>

      {/* decor */}
      <Lamp pos={[-3.1, 0, -2.4]} />
      <Plant pos={[3.3, 0, -2.4]} pot="#F4F0EA" />
      {!mobile && <Plant pos={[-3.4, 0, 1.8]} s={0.75} pot={style.accent} />}
      <Frame pos={[-1.2, 1.9, -2.96]} size={[1, 0.75]} fill={style.accent} />
      <Frame pos={[0, 2.0, -2.96]} size={[0.8, 1.05]} fill="#F4F0EA" />
      {!mobile && <Frame pos={[1.2, 1.9, -2.96]} size={[1, 0.75]} fill={style.rug} />}

      <ContactShadows position={[0, 0.02, 0]} opacity={0.4} scale={12} blur={2.5} far={3} resolution={mobile ? 256 : 512} />
    </group>
  )
}

export default function RoomVisualizer() {
  const [mobile] = useState(() => typeof window !== 'undefined' && window.matchMedia('(max-width: 767px)').matches)
  const [style, setStyle] = useState(styles[0])
  const [sofa, setSofa] = useState(fabrics[0])
  const [chair, setChair] = useState(fabrics[3])
  const [preset, setPreset] = useState(presets[0])
  const animating = useRef(true)

  const chip = (active: boolean) =>
    `shrink-0 rounded-full border px-4 py-2 text-sm transition ${
      active ? 'border-gold bg-gold text-white' : 'border-charcoal/20 bg-white hover:border-gold'
    }`

  const swatches = (current: string, pick: (f: { name: string; hex: string }) => void) => (
    <div className="mt-3 flex flex-wrap gap-3">
      {fabrics.map((f) => (
        <button
          key={f.name}
          aria-label={f.name}
          aria-pressed={f.name === current}
          onClick={() => pick(f)}
          style={{ backgroundColor: f.hex }}
          className={`h-10 w-10 rounded-full border-2 transition ${
            f.name === current ? 'scale-110 border-gold' : 'border-white shadow-soft'
          }`}
        />
      ))}
    </div>
  )

  return (
    <section id="room-3d" className="bg-white/60 py-24">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="max-w-xl">
          <h2 className="text-4xl sm:text-5xl">Step inside the room</h2>
          <p className="mt-3 text-charcoal/70">
            Drag to look around, scroll to zoom, and try different colours, room styles and camera angles.
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_300px]">
          <div className="h-[420px] overflow-hidden rounded-3xl border border-beige bg-ivory shadow-soft sm:h-[580px]">
            <Canvas dpr={[1, mobile ? 1.25 : 1.75]} camera={{ position: presets[0].pos, fov: 45 }}>
              <ambientLight intensity={0.85} />
              <hemisphereLight args={['#ffffff', '#E8DFD2', 0.7]} />
              <directionalLight position={[-6, 7, 3]} intensity={1.3} />
              <directionalLight position={[5, 6, 6]} intensity={0.4} />
              <Room style={style} sofaHex={sofa.hex} chairHex={chair.hex} mobile={mobile} />
              <CameraRig preset={preset} animating={animating} />
              <OrbitControls
                makeDefault
                enablePan={false}
                target={presets[0].look}
                minDistance={2.5}
                maxDistance={16}
                maxPolarAngle={Math.PI / 2.05}
                onStart={() => {
                  animating.current = false
                }}
              />
            </Canvas>
          </div>

          <div className="space-y-7">
            <div>
              <p className="font-serif text-xl">Room style: {style.name}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {styles.map((s) => (
                  <button key={s.name} aria-pressed={s.name === style.name} onClick={() => setStyle(s)} className={chip(s.name === style.name)}>
                    {s.name}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="font-serif text-xl">Sofa colour: {sofa.name}</p>
              {swatches(sofa.name, setSofa)}
            </div>

            <div>
              <p className="font-serif text-xl">Chair colour: {chair.name}</p>
              {swatches(chair.name, setChair)}
            </div>

            <div>
              <p className="font-serif text-xl">Camera angle</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {presets.map((p) => (
                  <button key={p.name} aria-pressed={p.name === preset.name} onClick={() => setPreset(p)} className={chip(p.name === preset.name)}>
                    {p.name}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}