import { Clone, useGLTF } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import { useRef } from 'react'
import * as THREE from 'three'

import { type RotationSignal, useNormalizedTransform } from '@/three/modelUtils'

interface HelmetModelProps {
  rotationSignal?: RotationSignal
  targetSize?: number
}

const BASE_TILT_X = Math.PI * 0.08
const BASE_TILT_Z = Math.PI * 0.03

export function HelmetModel({
  rotationSignal,
  targetSize = 3,
}: HelmetModelProps) {
  const { scene } = useGLTF('/models/hellum-helmet.glb')
  const outerRef = useRef<THREE.Group>(null)
  const spinRef = useRef<THREE.Group>(null)
  const { offset, scale } = useNormalizedTransform(scene, targetSize)

  useFrame((state, delta) => {
    if (!outerRef.current || !spinRef.current) {
      return
    }

    spinRef.current.rotation.y += delta * 0.3
    spinRef.current.rotation.y += (rotationSignal?.current ?? 0) * delta * 0.4

    outerRef.current.rotation.x = THREE.MathUtils.lerp(
      outerRef.current.rotation.x,
      BASE_TILT_X + state.mouse.y * 0.05,
      0.05,
    )
    outerRef.current.rotation.z = THREE.MathUtils.lerp(
      outerRef.current.rotation.z,
      BASE_TILT_Z + state.mouse.x * -0.04,
      0.05,
    )
  })

  return (
    <group ref={outerRef}>
      <group ref={spinRef}>
        <group position={offset} scale={scale}>
          <Clone object={scene} />
        </group>
        <group position={[1.05, -0.08, 0.14]}>
          <mesh>
            <boxGeometry args={[0.2, 0.28, 0.16]} />
            <meshStandardMaterial color="#171717" metalness={0.7} roughness={0.42} />
          </mesh>
          <mesh position={[0.03, 0, 0.085]}>
            <boxGeometry args={[0.06, 0.18, 0.03]} />
            <meshStandardMaterial color="#C8A96E" metalness={0.96} roughness={0.18} />
          </mesh>
        </group>
      </group>
    </group>
  )
}

