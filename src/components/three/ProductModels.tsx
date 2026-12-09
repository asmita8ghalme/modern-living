import { RoundedBox } from '@react-three/drei'
import { Color } from 'three'

type V3 = [number, number, number]

interface Look {
  color: string
  roughness: number
  metalness: number
}

function mix(hex: string, to: string, amt: number): string {
  return '#' + new Color(hex).lerp(new Color(to), amt).getHexString()
}
const lighter = (hex: string, amt: number) => mix(hex, '#ffffff', amt)
const darker = (hex: string, amt: number) => mix(hex, '#000000', amt)

function Block({
  size,
  pos,
  rot,
  color,
  rough = 0.9,
  radius = 0.08,
}: {
  size: V3
  pos: V3
  rot?: V3
  color: string
  rough?: number
  radius?: number
}) {
  const r = Math.min(radius, Math.min(...size) / 2 - 0.005)
  return (
    <RoundedBox args={size} radius={r} smoothness={4} position={pos} rotation={rot}>
      <meshStandardMaterial color={color} roughness={rough} />
    </RoundedBox>
  )
}

function Leg({
  x,
  z,
  h,
  r1,
  r2,
  color,
  metal = false,
}: {
  x: number
  z: number
  h: number
  r1: number
  r2: number
  color: string
  metal?: boolean
}) {
  return (
    <mesh position={[x, h / 2, z]}>
      <cylinderGeometry args={[r1, r2, h, 16]} />
      <meshStandardMaterial color={color} metalness={metal ? 0.8 : 0} roughness={metal ? 0.3 : 0.7} />
    </mesh>
  )
}

export function BedPro({ look }: { look: Look }) {
  const c = look.color
  const r = look.roughness
  return (
    <group>
      {([[-1.1, -1.4], [1.1, -1.4], [-1.1, 1.4], [1.1, 1.4]] as const).map(([x, z]) => (
        <Leg key={`${x}${z}`} x={x} z={z} h={0.15} r1={0.06} r2={0.045} color="#C6A574" metal />
      ))}
      {/* frame and mattress */}
      <Block size={[2.4, 0.35, 3.1]} pos={[0, 0.33, 0]} color={c} rough={r} />
      <Block size={[2.2, 0.32, 2.9]} pos={[0, 0.69, 0.05]} color={lighter(c, 0.7)} rough={1} />
      {/* duvet and gold throw */}
      <Block size={[2.26, 0.12, 1.7]} pos={[0, 0.88, 0.65]} color={lighter(c, 0.25)} rough={1} radius={0.05} />
      <Block size={[2.3, 0.14, 0.4]} pos={[0, 0.9, -0.1]} color="#C6A574" rough={1} radius={0.05} />
      {/* padded headboard */}
      <Block size={[2.7, 1.7, 0.22]} pos={[0, 0.95, -1.6]} color={c} rough={r} />
      {[-0.85, 0, 0.85].map((x) => (
        <Block key={`panel${x}`} size={[0.75, 1.3, 0.1]} pos={[x, 1.1, -1.46]} color={lighter(c, 0.25)} rough={1} radius={0.15} />
      ))}
      {/* pillows */}
      {[-0.55, 0.55].map((x) => (
        <Block key={`pillow${x}`} size={[0.95, 0.24, 0.55]} pos={[x, 1.0, -1.12]} rot={[-0.35, 0, 0]} color={lighter(c, 0.75)} rough={1} radius={0.1} />
      ))}
      <Block size={[0.6, 0.35, 0.14]} pos={[0, 1.02, -0.7]} rot={[-0.2, 0, 0]} color="#C6A574" rough={1} radius={0.06} />
    </group>
  )
}

function DiningChair({ x, z, back }: { x: number; z: number; back: 1 | -1 }) {
  return (
    <group position={[x, 0, z]}>
      {([[-0.22, -0.22], [0.22, -0.22], [-0.22, 0.22], [0.22, 0.22]] as const).map(([lx, lz]) => (
        <Leg key={`${lx}${lz}`} x={lx} z={lz} h={0.55} r1={0.03} r2={0.025} color="#B8946A" />
      ))}
      <Block size={[0.6, 0.08, 0.6]} pos={[0, 0.58, 0]} color="#EFE9DF" radius={0.04} />
      <Block size={[0.6, 0.55, 0.07]} pos={[0, 0.92, 0.27 * back]} color="#EFE9DF" radius={0.04} />
    </group>
  )
}

export function DiningPro({ look }: { look: Look }) {
  const c = look.color
  const r = look.roughness
  return (
    <group scale={0.85}>
      {([[-1.45, -0.65], [1.45, -0.65], [-1.45, 0.65], [1.45, 0.65]] as const).map(([x, z]) => (
        <Leg key={`${x}${z}`} x={x} z={z} h={0.95} r1={0.08} r2={0.04} color={darker(c, 0.1)} />
      ))}
      <Block size={[2.9, 0.12, 1.3]} pos={[0, 0.9, 0]} color={darker(c, 0.1)} rough={r} radius={0.03} />
      <Block size={[3.3, 0.1, 1.7]} pos={[0, 1.0, 0]} color={c} rough={r} radius={0.04} />
      {[-0.85, 0, 0.85].map((x) => (
        <DiningChair key={`a${x}`} x={x} z={1.15} back={1} />
      ))}
      {[-0.85, 0, 0.85].map((x) => (
        <DiningChair key={`b${x}`} x={x} z={-1.15} back={-1} />
      ))}
      {/* vase and greenery */}
      <mesh position={[0, 1.21, 0]}>
        <cylinderGeometry args={[0.1, 0.14, 0.32, 24]} />
        <meshStandardMaterial color="#F4F0EA" roughness={0.4} />
      </mesh>
      <mesh position={[0, 1.55, 0]}>
        <sphereGeometry args={[0.22, 24, 24]} />
        <meshStandardMaterial color="#8FA98C" roughness={1} />
      </mesh>
    </group>
  )
}

export function BedPlatform({ look }: { look: Look }) {
  const c = look.color
  const r = look.roughness
  return (
    <group>
      <Block size={[2.7, 0.12, 3.4]} pos={[0, 0.06, 0]} color={darker(c, 0.4)} rough={r} radius={0.04} />
      <Block size={[2.5, 0.3, 3.2]} pos={[0, 0.27, 0]} color={darker(c, 0.12)} rough={r} radius={0.05} />
      <Block size={[2.3, 0.3, 3.0]} pos={[0, 0.57, 0.05]} color={lighter(c, 0.7)} rough={1} />
      <Block size={[2.36, 0.1, 1.8]} pos={[0, 0.78, 0.6]} color={lighter(c, 0.2)} rough={1} radius={0.04} />
      <Block size={[2.6, 1.0, 0.1]} pos={[0, 0.75, -1.65]} color={darker(c, 0.25)} rough={r} radius={0.04} />
      {[-1.05, -0.7, -0.35, 0, 0.35, 0.7, 1.05].map((x) => (
        <Block key={`slat${x}`} size={[0.14, 0.85, 0.06]} pos={[x, 0.78, -1.58]} color={c} rough={r} radius={0.02} />
      ))}
      {[-0.55, 0.55].map((x) => (
        <Block key={`pl${x}`} size={[0.95, 0.22, 0.55]} pos={[x, 0.82, -1.12]} rot={[-0.3, 0, 0]} color={lighter(c, 0.75)} rough={1} radius={0.1} />
      ))}
    </group>
  )
}

export function BedCanopy({ look }: { look: Look }) {
  const c = look.color
  const r = look.roughness
  return (
    <group>
      {([[-1.1, -1.4], [1.1, -1.4], [-1.1, 1.4], [1.1, 1.4]] as const).map(([x, z]) => (
        <Leg key={`${x}${z}`} x={x} z={z} h={0.12} r1={0.06} r2={0.045} color="#C6A574" metal />
      ))}
      <Block size={[2.4, 0.35, 3.1]} pos={[0, 0.3, 0]} color={c} rough={r} />
      <Block size={[2.2, 0.32, 2.9]} pos={[0, 0.66, 0.05]} color={lighter(c, 0.7)} rough={1} />
      <Block size={[2.26, 0.12, 1.9]} pos={[0, 0.85, 0.6]} color={lighter(c, 0.25)} rough={1} radius={0.05} />
      <Block size={[2.4, 1.4, 0.18]} pos={[0, 0.85, -1.55]} color={c} rough={r} />
      {[-0.55, 0.55].map((x) => (
        <Block key={`pl${x}`} size={[0.95, 0.22, 0.55]} pos={[x, 0.98, -1.1]} rot={[-0.3, 0, 0]} color={lighter(c, 0.75)} rough={1} radius={0.1} />
      ))}
      {([[-1.2, -1.55], [1.2, -1.55], [-1.2, 1.55], [1.2, 1.55]] as const).map(([x, z]) => (
        <Leg key={`post${x}${z}`} x={x} z={z} h={2.5} r1={0.05} r2={0.05} color="#C6A574" metal />
      ))}
      {[-1.55, 1.55].map((z) => (
        <Block key={`rz${z}`} size={[2.5, 0.06, 0.06]} pos={[0, 2.5, z]} color="#C6A574" rough={0.4} radius={0.02} />
      ))}
      {[-1.2, 1.2].map((x) => (
        <Block key={`rx${x}`} size={[0.06, 0.06, 3.2]} pos={[x, 2.5, 0]} color="#C6A574" rough={0.4} radius={0.02} />
      ))}
    </group>
  )
}

export function DiningRound({ look }: { look: Look }) {
  const c = look.color
  const r = look.roughness
  return (
    <group scale={0.9}>
      <mesh position={[0, 1.0, 0]}>
        <cylinderGeometry args={[1.25, 1.25, 0.1, 48]} />
        <meshStandardMaterial color={c} roughness={r} />
      </mesh>
      <mesh position={[0, 0.5, 0]}>
        <cylinderGeometry args={[0.18, 0.28, 0.95, 24]} />
        <meshStandardMaterial color={darker(c, 0.12)} roughness={r} />
      </mesh>
      <mesh position={[0, 0.04, 0]}>
        <cylinderGeometry args={[0.7, 0.75, 0.08, 40]} />
        <meshStandardMaterial color={darker(c, 0.12)} roughness={r} />
      </mesh>
      {[0, Math.PI / 2, Math.PI, Math.PI * 1.5].map((a) => (
        <group key={a} position={[Math.sin(a) * 1.75, 0, Math.cos(a) * 1.75]} rotation={[0, a, 0]}>
          <DiningChair x={0} z={0} back={1} />
        </group>
      ))}
      <mesh position={[0, 1.21, 0]}>
        <cylinderGeometry args={[0.1, 0.14, 0.32, 24]} />
        <meshStandardMaterial color="#F4F0EA" roughness={0.4} />
      </mesh>
      <mesh position={[0, 1.55, 0]}>
        <sphereGeometry args={[0.22, 24, 24]} />
        <meshStandardMaterial color="#8FA98C" roughness={1} />
      </mesh>
    </group>
  )
}

export function DiningBench({ look }: { look: Look }) {
  const c = look.color
  const r = look.roughness
  return (
    <group scale={0.8}>
      <Block size={[3.8, 0.1, 1.5]} pos={[0, 1.0, 0]} color={c} rough={r} radius={0.04} />
      {[-1.4, 1.4].map((x) => (
        <Block key={`tr${x}`} size={[0.14, 0.95, 1.2]} pos={[x, 0.475, 0]} color={darker(c, 0.12)} rough={r} radius={0.03} />
      ))}
      <Block size={[2.9, 0.08, 0.1]} pos={[0, 0.3, 0]} color={darker(c, 0.12)} rough={r} radius={0.02} />
      <Block size={[3.2, 0.1, 0.5]} pos={[0, 0.55, 1.15]} color={lighter(c, 0.15)} rough={r} radius={0.04} />
      {[-1.4, 1.4].map((x) => (
        <Block key={`bl${x}`} size={[0.1, 0.5, 0.4]} pos={[x, 0.25, 1.15]} color={darker(c, 0.12)} rough={r} radius={0.02} />
      ))}
      {[-1.1, 0, 1.1].map((x) => (
        <DiningChair key={`ch${x}`} x={x} z={-1.15} back={-1} />
      ))}
      <mesh position={[0, 1.21, 0]}>
        <cylinderGeometry args={[0.1, 0.14, 0.32, 24]} />
        <meshStandardMaterial color="#F4F0EA" roughness={0.4} />
      </mesh>
      <mesh position={[0, 1.55, 0]}>
        <sphereGeometry args={[0.22, 24, 24]} />
        <meshStandardMaterial color="#8FA98C" roughness={1} />
      </mesh>
    </group>
  )
}

export function OfficeDesk({ look }: { look: Look }) {
  const c = look.color
  const r = look.roughness
  return (
    <group scale={0.9}>
      <Block size={[3.2, 0.1, 1.5]} pos={[0, 1.0, 0]} color={c} rough={r} radius={0.04} />
      <Block size={[0.1, 0.95, 1.3]} pos={[-1.45, 0.475, 0]} color={darker(c, 0.15)} rough={r} radius={0.03} />
      <Block size={[0.9, 0.95, 1.3]} pos={[1.05, 0.475, 0]} color={darker(c, 0.1)} rough={r} radius={0.04} />
      {[0.72, 0.32].map((y) => (
        <group key={y}>
          <Block size={[0.78, 0.3, 0.04]} pos={[1.05, y, 0.66]} color={lighter(c, 0.1)} rough={r} radius={0.02} />
          <Block size={[0.3, 0.03, 0.03]} pos={[1.05, y + 0.08, 0.7]} color="#C6A574" rough={0.4} radius={0.012} />
        </group>
      ))}
      <Block size={[1.3, 0.75, 0.05]} pos={[-0.3, 1.62, -0.4]} color="#2B2B2B" rough={0.4} radius={0.02} />
      <Block size={[0.08, 0.3, 0.08]} pos={[-0.3, 1.2, -0.4]} color="#8C8378" rough={0.4} radius={0.02} />
      <Block size={[0.5, 0.03, 0.3]} pos={[-0.3, 1.07, -0.4]} color="#8C8378" rough={0.4} radius={0.012} />
      <mesh position={[0.6, 1.14, 0.2]}>
        <cylinderGeometry args={[0.09, 0.08, 0.18, 20]} />
        <meshStandardMaterial color="#F4F0EA" roughness={0.4} />
      </mesh>
    </group>
  )
}

export function OfficeChair({ look }: { look: Look }) {
  const c = look.color
  const r = look.roughness
  const metal = '#2B2B2B'
  return (
    <group>
      {[0, 1, 2, 3, 4].map((i) => (
        <group key={i} rotation={[0, (i * Math.PI * 2) / 5, 0]}>
          <Block size={[0.7, 0.06, 0.1]} pos={[0.35, 0.14, 0]} color={metal} rough={0.4} radius={0.02} />
          <mesh position={[0.68, 0.08, 0]}>
            <sphereGeometry args={[0.07, 12, 12]} />
            <meshStandardMaterial color={metal} roughness={0.5} />
          </mesh>
        </group>
      ))}
      <mesh position={[0, 0.5, 0]}>
        <cylinderGeometry args={[0.05, 0.06, 0.7, 16]} />
        <meshStandardMaterial color="#C6A574" metalness={0.8} roughness={0.3} />
      </mesh>
      <Block size={[1.1, 0.18, 1.0]} pos={[0, 0.9, 0]} color={c} rough={r} radius={0.08} />
      <Block size={[1.0, 0.95, 0.14]} pos={[0, 1.45, -0.45]} rot={[-0.12, 0, 0]} color={c} rough={r} radius={0.06} />
      {[-0.62, 0.62].map((x) => (
        <group key={x}>
          <Block size={[0.08, 0.05, 0.7]} pos={[x, 1.22, 0]} color={metal} rough={0.4} radius={0.02} />
          <Block size={[0.06, 0.32, 0.06]} pos={[x, 1.06, -0.1]} color={metal} rough={0.4} radius={0.02} />
        </group>
      ))}
    </group>
  )
}

export function FloorLamp({ look }: { look: Look }) {
  return (
    <group>
      <mesh position={[0, 0.03, 0]}>
        <cylinderGeometry args={[0.38, 0.4, 0.06, 40]} />
        <meshStandardMaterial color="#C6A574" metalness={0.8} roughness={0.3} />
      </mesh>
      <mesh position={[0, 1.2, 0]}>
        <cylinderGeometry args={[0.03, 0.03, 2.3, 12]} />
        <meshStandardMaterial color="#C6A574" metalness={0.8} roughness={0.3} />
      </mesh>
      <mesh position={[0, 2.5, 0]}>
        <cylinderGeometry args={[0.32, 0.5, 0.65, 40, 1, true]} />
        <meshStandardMaterial color={look.color} emissive={look.color} emissiveIntensity={0.35} side={2} roughness={1} />
      </mesh>
      <mesh position={[0, 2.4, 0]}>
        <sphereGeometry args={[0.12, 20, 20]} />
        <meshStandardMaterial color="#FFF4DD" emissive="#FFE2A8" emissiveIntensity={1} />
      </mesh>
    </group>
  )
}

export function TableLamp({ look }: { look: Look }) {
  return (
    <group>
      <mesh position={[0, 0.04, 0]}>
        <cylinderGeometry args={[0.34, 0.36, 0.08, 36]} />
        <meshStandardMaterial color="#C6A574" metalness={0.8} roughness={0.3} />
      </mesh>
      <mesh position={[0, 0.5, 0]}>
        <cylinderGeometry args={[0.22, 0.3, 0.9, 32]} />
        <meshStandardMaterial color={look.color} roughness={Math.min(look.roughness, 0.6)} />
      </mesh>
      <mesh position={[0, 1.1, 0]}>
        <cylinderGeometry args={[0.03, 0.03, 0.3, 12]} />
        <meshStandardMaterial color="#C6A574" metalness={0.8} roughness={0.3} />
      </mesh>
      <mesh position={[0, 1.45, 0]}>
        <cylinderGeometry args={[0.35, 0.52, 0.55, 40, 1, true]} />
        <meshStandardMaterial color="#F4EAD6" emissive="#FFE2A8" emissiveIntensity={0.45} side={2} roughness={1} />
      </mesh>
      <mesh position={[0, 1.3, 0]}>
        <sphereGeometry args={[0.1, 20, 20]} />
        <meshStandardMaterial color="#FFF4DD" emissive="#FFE2A8" emissiveIntensity={1} />
      </mesh>
    </group>
  )
}

export function VaseSet({ look }: { look: Look }) {
  const c = look.color
  const r = look.roughness
  const stems: [number, number, number][] = [[-0.08, 1.4, 0.05], [0.12, 1.55, -0.03], [0.02, 1.7, 0.1]]
  return (
    <group>
      <Block size={[2.7, 0.08, 1.1]} pos={[0, 0.04, 0]} color="#C9A878" rough={0.7} radius={0.03} />
      <mesh position={[0, 0.65, 0]}>
        <cylinderGeometry args={[0.26, 0.42, 1.2, 32]} />
        <meshStandardMaterial color={c} roughness={Math.min(r, 0.6)} />
      </mesh>
      <mesh position={[0.95, 0.5, 0.05]} scale={[1, 1.15, 1]}>
        <sphereGeometry args={[0.45, 32, 32]} />
        <meshStandardMaterial color={lighter(c, 0.2)} roughness={0.5} />
      </mesh>
      <mesh position={[-0.9, 0.4, 0]}>
        <cylinderGeometry args={[0.18, 0.28, 0.7, 28]} />
        <meshStandardMaterial color={darker(c, 0.15)} roughness={0.5} />
      </mesh>
      {stems.map(([x, y, z]) => (
        <group key={`${x}${y}`}>
          <mesh position={[x, y - 0.35, z]}>
            <cylinderGeometry args={[0.012, 0.012, 1.1, 6]} />
            <meshStandardMaterial color="#6F8A6B" />
          </mesh>
          <mesh position={[x, y + 0.2, z]}>
            <sphereGeometry args={[0.15, 16, 16]} />
            <meshStandardMaterial color="#8FA98C" roughness={1} />
          </mesh>
        </group>
      ))}
    </group>
  )
}

export function AreaRug({ look }: { look: Look }) {
  const c = look.color
  return (
    <group>
      <Block size={[3.4, 0.05, 2.4]} pos={[0, 0.03, 0]} color={c} rough={1} radius={0.02} />
      <Block size={[3.0, 0.06, 2.0]} pos={[0, 0.04, 0]} color={lighter(c, 0.25)} rough={1} radius={0.02} />
      <Block size={[2.6, 0.07, 1.6]} pos={[0, 0.05, 0]} color={c} rough={1} radius={0.02} />
      <Block size={[0.9, 0.08, 0.9]} pos={[0, 0.06, 0]} rot={[0, 0.785, 0]} color={lighter(c, 0.45)} rough={1} radius={0.02} />
    </group>
  )
}

export const extraModels = {
  desk: OfficeDesk,
  officechair: OfficeChair,
  floorlamp: FloorLamp,
  tablelamp: TableLamp,
  vases: VaseSet,
  rug: AreaRug,
}