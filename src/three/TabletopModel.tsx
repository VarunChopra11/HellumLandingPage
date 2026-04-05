import { Clone, useGLTF } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import { useRef } from 'react'
import * as THREE from 'three'

import { type RotationSignal, useNormalizedTransform } from '@/three/modelUtils'

interface TabletopModelProps {
  rotationSignal?: RotationSignal
  targetSize?: number
}

const BASE_TILT_X = Math.PI * 0.3
const BASE_TILT_Z = Math.PI * 0.04

export function TabletopModel({
  rotationSignal,
  targetSize = 2.8,
}: TabletopModelProps) {
  const { scene } = useGLTF('/models/hellum-tabletop.glb')
  const groupRef = useRef<THREE.Group>(null)
  const { offset, scale } = useNormalizedTransform(scene, targetSize)

  useFrame((state, delta) => {
    if (!groupRef.current) {
      return
    }

    groupRef.current.rotation.y += delta * 0.4
    groupRef.current.rotation.y += (rotationSignal?.current ?? 0) * delta * 0.55
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      BASE_TILT_X + state.mouse.y * 0.08,
      0.05,
    )
    groupRef.current.rotation.z = THREE.MathUtils.lerp(
      groupRef.current.rotation.z,
      BASE_TILT_Z + state.mouse.x * -0.05,
      0.05,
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
