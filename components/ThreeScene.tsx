"use client";

import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Float, Lightformer, Points, PointMaterial } from '@react-three/drei'
import * as THREE from 'three'

export function ThreeScene() {
  const parallax = useRef<THREE.Group>(null)

  useFrame((state) => {
    if (!parallax.current) return
    const { x, y } = state.pointer // normalized -1..1
    parallax.current.rotation.x = THREE.MathUtils.lerp(parallax.current.rotation.x, y * 0.25, 0.05)
    parallax.current.rotation.y = THREE.MathUtils.lerp(parallax.current.rotation.y, x * 0.35, 0.05)
  })

  return (
    <group>
      {/* Lighting */}
      <ambientLight intensity={0.6} />
      <directionalLight position={[6, 6, 6]} intensity={1.1} color={new THREE.Color('#7C4DFF')} />
      <directionalLight position={[-6, -4, 3]} intensity={0.7} color={new THREE.Color('#00E5FF')} />

      {/* Subtle backdrop */}
      <mesh position={[0, 0, -8]}>
        <planeGeometry args={[30, 20]} />
        <meshBasicMaterial color="#0A0E1A" />
      </mesh>

      {/* Parallax group */}
      <group ref={parallax}>
        <Float floatIntensity={1.2} rotationIntensity={0.4} speed={1.4}>
          <mesh castShadow receiveShadow>
            <torusKnotGeometry args={[1.6, 0.45, 220, 32]} />
            <meshPhysicalMaterial
              color="#8E66FF"
              metalness={0.2}
              roughness={0.25}
              sheen={1}
              sheenRoughness={0.6}
              clearcoat={0.6}
              clearcoatRoughness={0.3}
              emissive={new THREE.Color('#3F1BFF')}
              emissiveIntensity={0.12}
            />
          </mesh>
        </Float>

        <Float floatIntensity={1.6} rotationIntensity={0.5} speed={1.8}>
          <mesh position={[3.4, 1.6, -1]}>
            <icosahedronGeometry args={[0.9, 0]} />
            <meshStandardMaterial color="#00E5FF" roughness={0.2} metalness={0.3} emissive="#005E74" emissiveIntensity={0.2} />
          </mesh>
        </Float>

        <Float floatIntensity={1.0} rotationIntensity={0.3} speed={1.2}>
          <mesh position={[-3.6, -1.4, 0.5]}>
            <torusGeometry args={[0.9, 0.22, 32, 100]} />
            <meshStandardMaterial color="#C6B6FF" roughness={0.3} metalness={0.1} />
          </mesh>
        </Float>

        {/* Orbits */}
        <mesh rotation={[Math.PI / 2.5, 0, 0]}>
          <ringGeometry args={[3.4, 3.6, 64]} />
          <meshBasicMaterial color="#4B2AFF" transparent opacity={0.35} />
        </mesh>
        <mesh rotation={[0, Math.PI / 3, 0]}>
          <ringGeometry args={[4.8, 5.0, 64]} />
          <meshBasicMaterial color="#00E5FF" transparent opacity={0.2} />
        </mesh>

        {/* Particles */}
        <Particles count={1800} radius={8} />
      </group>

      {/* Lightformers for reflections */}
      <group position={[0, 0, 6]}> 
        <Lightformer intensity={0.7} position={[0, 2, 2]} scale={[4, 2, 1]} color="#7C4DFF" />
        <Lightformer intensity={0.4} position={[2, -1, 2]} scale={[2, 1, 1]} color="#00E5FF" />
      </group>
    </group>
  )
}

function Particles({ count = 1500, radius = 6 }: { count?: number; radius?: number }) {
  const positions = useMemo(() => {
    const pts = new Float32Array(count * 3)
    const v = new THREE.Vector3()
    for (let i = 0; i < count; i++) {
      v.setFromSpherical(new THREE.Spherical(radius * (0.5 + Math.random() * 0.5), Math.random() * Math.PI, Math.random() * Math.PI * 2))
      pts[i * 3 + 0] = v.x + (Math.random() - 0.5) * 0.8
      pts[i * 3 + 1] = v.y + (Math.random() - 0.5) * 0.8
      pts[i * 3 + 2] = v.z + (Math.random() - 0.5) * 0.8
    }
    return pts
  }, [count, radius])

  const pointsRef = useRef<THREE.Points>(null)
  useFrame((state, delta) => {
    if (!pointsRef.current) return
    pointsRef.current.rotation.y += delta * 0.03
  })

  return (
    <Points positions={positions} stride={3} ref={pointsRef} frustumCulled>
      <PointMaterial transparent color="#B1A6FF" size={0.02} sizeAttenuation depthWrite={false} />
    </Points>
  )
}
