import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'

function Markers({ metal }) {
  const markers = useMemo(
    () =>
      Array.from({ length: 12 }, (_, i) => {
        const a = (i / 12) * Math.PI * 2
        return { pos: [Math.sin(a) * 0.98, Math.cos(a) * 0.98, 0.315], rot: -a, major: i % 3 === 0 }
      }),
    []
  )
  return (
    <>
      {markers.map((m, i) => (
        <mesh key={i} position={m.pos} rotation={[0, 0, m.rot]}>
          <boxGeometry args={[m.major ? 0.09 : 0.045, m.major ? 0.26 : 0.18, 0.03]} />
          <meshStandardMaterial color={metal} metalness={1} roughness={0.15} />
        </mesh>
      ))}
    </>
  )
}

function Hands({ metal, accent }) {
  const hour = useRef()
  const minute = useRef()
  const second = useRef()

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime()
    // 10:09 — the classic watchmaker's pose — with a live second hand
    const base = 10 * 3600 + 9 * 60 + 30
    const s = base + t
    if (second.current) second.current.rotation.z = -((s % 60) / 60) * Math.PI * 2
    if (minute.current) minute.current.rotation.z = -(((s / 60) % 60) / 60) * Math.PI * 2
    if (hour.current) hour.current.rotation.z = -(((s / 3600) % 12) / 12) * Math.PI * 2
  })

  const mat = <meshStandardMaterial color={metal} metalness={1} roughness={0.1} />
  return (
    <group position={[0, 0, 0.34]}>
      <group ref={hour}>
        <mesh position={[0, 0.28, 0]}>
          <boxGeometry args={[0.07, 0.56, 0.02]} />
          {mat}
        </mesh>
      </group>
      <group ref={minute} position={[0, 0, 0.025]}>
        <mesh position={[0, 0.42, 0]}>
          <boxGeometry args={[0.05, 0.84, 0.02]} />
          {mat}
        </mesh>
      </group>
      <group ref={second} position={[0, 0, 0.05]}>
        <mesh position={[0, 0.38, 0]}>
          <boxGeometry args={[0.018, 0.98, 0.012]} />
          <meshStandardMaterial color={accent} metalness={0.6} roughness={0.3} />
        </mesh>
      </group>
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, 0.06]}>
        <cylinderGeometry args={[0.07, 0.07, 0.06, 24]} />
        {mat}
      </mesh>
    </group>
  )
}

export default function WatchModel({ dial, metal, strap, accent }) {
  return (
    <group>
      {/* strap — wraps behind the case like a presentation bangle */}
      <mesh position={[0, 0, -1.95]} rotation={[0, Math.PI / 2, 0]} scale={[1, 1, 2.9]}>
        <torusGeometry args={[1.9, 0.15, 24, 96]} />
        <meshStandardMaterial color={strap} metalness={0.1} roughness={0.75} />
      </mesh>

      {/* case */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[1.38, 1.3, 0.52, 96]} />
        <meshStandardMaterial color={metal} metalness={1} roughness={0.22} />
      </mesh>

      {/* bezel */}
      <mesh position={[0, 0, 0.26]}>
        <torusGeometry args={[1.27, 0.13, 32, 96]} />
        <meshStandardMaterial color={metal} metalness={1} roughness={0.12} />
      </mesh>

      {/* dial */}
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, 0.27]}>
        <cylinderGeometry args={[1.2, 1.2, 0.04, 96]} />
        <meshStandardMaterial color={dial} metalness={0.35} roughness={0.4} />
      </mesh>

      {/* inner chapter ring */}
      <mesh position={[0, 0, 0.295]}>
        <torusGeometry args={[1.08, 0.012, 12, 96]} />
        <meshStandardMaterial color={metal} metalness={1} roughness={0.2} />
      </mesh>

      <Markers metal={metal} />
      <Hands metal={metal} accent={accent} />

      {/* sapphire crystal */}
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, 0.36]}>
        <cylinderGeometry args={[1.22, 1.22, 0.03, 96]} />
        <meshPhysicalMaterial color="#ffffff" transparent opacity={0.08} roughness={0.05} metalness={0} clearcoat={1} />
      </mesh>

      {/* crown */}
      <mesh position={[1.5, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.14, 0.14, 0.22, 24]} />
        <meshStandardMaterial color={metal} metalness={1} roughness={0.3} />
      </mesh>
      <mesh position={[1.62, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <sphereGeometry args={[0.09, 24, 16]} />
        <meshStandardMaterial color={metal} metalness={1} roughness={0.25} />
      </mesh>

      {/* lugs */}
      {[1, -1].map((s) => (
        <mesh key={s} position={[0, s * 1.32, -0.08]} rotation={[Math.PI / 2, 0, 0]}>
          <boxGeometry args={[0.95, 0.35, 0.4]} />
          <meshStandardMaterial color={metal} metalness={1} roughness={0.25} />
        </mesh>
      ))}
    </group>
  )
}
