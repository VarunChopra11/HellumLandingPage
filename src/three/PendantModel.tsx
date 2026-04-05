import { Clone, useGLTF } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import { useRef } from 'react'
import * as THREE from 'three'

import { type RotationSignal, useNormalizedTransform } from '@/three/modelUtils'

interface PendantModelProps {
  rotationSignal?: RotationSignal
  targetSize?: number
}

export function PendantModel({
  rotationSignal,
  targetSize = 2.25,
}: PendantModelProps) {
  const { scene } = useGLTF('/models/hellum-pendant.glb')
  const groupRef = useRef<THREE.Group>(null)
  const { offset, scale } = useNormalizedTransform(scene, targetSize)

  useFrame((state, delta) => {
    if (!groupRef.current) {
      return
    }

    groupRef.current.rotation.y += delta * 0.55
    groupRef.current.rotation.y += (rotationSignal?.current ?? 0) * delta * 0.75
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      state.mouse.y * 0.16,
      0.06,
    )
    groupRef.current.rotation.z = THREE.MathUtils.lerp(
      groupRef.current.rotation.z,
      state.mouse.x * -0.13,
      0.06,
    )
  })

  return (
    <group ref={groupRef}>
      <group position={offset} scale={scale}>
        <Clone object={scene} />
      </group>
    </group>
  )
}

