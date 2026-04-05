import { Clone, useGLTF } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import { useRef } from 'react'
import * as THREE from 'three'

import { type RotationSignal, useNormalizedTransform } from '@/three/modelUtils'

interface AutoModelProps {
  rotationSignal?: RotationSignal
  targetSize?: number
}

const BASE_TILT_X = Math.PI * 0.04
const BASE_TILT_Z = Math.PI * 0.02

export function AutoModel({
  rotationSignal,
  targetSize = 3.1,
}: AutoModelProps) {
  const { scene } = useGLTF('/models/hellum-auto.glb')
  const outerRef = useRef<THREE.Group>(null)
  const spinRef = useRef<THREE.Group>(null)
  const { offset, scale } = useNormalizedTransform(scene, targetSize)

  useFrame((state, delta) => {
    if (!outerRef.current || !spinRef.current) {
      return
    }

    spinRef.current.rotation.y += delta * 0.28
    spinRef.current.rotation.y += (rotationSignal?.current ?? 0) * delta * 0.4

    outerRef.current.rotation.x = THREE.MathUtils.lerp(
      outerRef.current.rotation.x,
      BASE_TILT_X + state.mouse.y * 0.04,
      0.05,
    )
    outerRef.current.rotation.z = THREE.MathUtils.lerp(
      outerRef.current.rotation.z,
      BASE_TILT_Z + state.mouse.x * -0.03,
      0.05,
    )
  })

  return (
    <group ref={outerRef}>
      <group ref={spinRef}>
        <group position={offset} scale={scale}>
          <Clone object={scene} />
        </group>
      </group>
    </group>
  )
}

