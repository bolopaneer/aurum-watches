import { Suspense, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Environment, Lightformer, Float, ContactShadows, OrbitControls, Sparkles } from '@react-three/drei'
import WatchModel from './WatchModel'

function Studio() {
  return (
    <>
      <ambientLight intensity={0.25} />
      <spotLight position={[6, 8, 6]} angle={0.35} penumbra={1} intensity={120} castShadow />
      <pointLight position={[-6, -2, -4]} intensity={20} color="#d4b46a" />
      <Environment resolution={256}>
        <Lightformer intensity={4} position={[0, 5, 0]} rotation={[Math.PI / 2, 0, 0]} scale={[10, 10, 1]} />
        <Lightformer intensity={2.5} position={[-5, 1, -1]} rotation={[0, Math.PI / 2, 0]} scale={[12, 3, 1]} color="#f5e6c4" />
        <Lightformer intensity={2.5} position={[5, -1, 1]} rotation={[0, -Math.PI / 2, 0]} scale={[12, 3, 1]} />
        <Lightformer intensity={1.2} position={[0, 0, 6]} scale={[8, 8, 1]} color="#e8d5a3" />
      </Environment>
    </>
  )
}

function SwayingWatch(props) {
  const group = useRef()
  useFrame(({ clock }) => {
    const t = clock.getElapsedTime()
    if (group.current) {
      group.current.rotation.y = Math.sin(t * 0.35) * 0.55 - 0.15
      group.current.rotation.x = Math.sin(t * 0.22) * 0.12 - 0.05
    }
  })
  return (
    <group ref={group}>
      <WatchModel {...props} />
    </group>
  )
}

export function HeroScene({ watch }) {
  return (
    <Canvas dpr={[1, 2]} camera={{ position: [0, 0, 7.5], fov: 38 }} gl={{ antialias: true, alpha: true }}>
      <Suspense fallback={null}>
        <Studio />
        <group position={[2.4, 0.1, 0]}>
          <Float speed={1.4} rotationIntensity={0.25} floatIntensity={0.9}>
            <SwayingWatch dial={watch.dial} metal={watch.metal} strap={watch.strap} accent={watch.accent} />
          </Float>
          <ContactShadows position={[0, -3.1, 0]} opacity={0.55} scale={14} blur={2.6} far={4.5} />
        </group>
        <Sparkles count={60} scale={9} size={1.6} speed={0.25} opacity={0.35} color="#e8d5a3" />
      </Suspense>
    </Canvas>
  )
}

export function ViewerScene({ watch }) {
  return (
    <Canvas dpr={[1, 2]} camera={{ position: [1.5, 0.6, 6.5], fov: 40 }} gl={{ antialias: true, alpha: true }}>
      <Suspense fallback={null}>
        <Studio />
        <WatchModel dial={watch.dial} metal={watch.metal} strap={watch.strap} accent={watch.accent} />
        <ContactShadows position={[0, -3, 0]} opacity={0.5} scale={12} blur={2.4} far={4.5} />
        <OrbitControls enablePan={false} minDistance={4} maxDistance={10} autoRotate autoRotateSpeed={0.8} />
      </Suspense>
    </Canvas>
  )
}
