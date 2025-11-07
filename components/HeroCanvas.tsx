"use client";

import { Canvas } from '@react-three/fiber'
import { Suspense } from 'react'
import { Environment } from '@react-three/drei'
import { ThreeScene } from './ThreeScene'

export default function HeroCanvas() {
  return (
    <Canvas
      camera={{ position: [0, 0, 9], fov: 50 }}
      dpr={[1, 2]}
      gl={{ antialias: true, powerPreference: 'high-performance' }}
    >
      <color attach="background" args={["#0A0E1A"]} />
      <Suspense fallback={null}>
        <ThreeScene />
        <Environment preset="city" />
      </Suspense>
    </Canvas>
  )
}
