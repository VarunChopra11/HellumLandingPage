import { Clone, useGLTF } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import { useRef } from 'react'
import * as THREE from 'three'

import { type RotationSignal, useNormalizedTransform } from '@/three/modelUtils'

interface ComputerModelProps {
  rotationSignal?: RotationSignal
  targetSize?: number
}

const BASE_TILT_X = Math.PI * 0.08
const BASE_TILT_Z = -Math.PI * 0.04

export function ComputerModel({
  rotationSignal,
  targetSize = 2.9,
}: ComputerModelProps) {
  const { scene } = useGLTF('/models/hellum-computer.glb')
  const outerRef = useRef<THREE.Group>(null)
  const spinRef = useRef<THREE.Group>(null)
  const { offset, scale } = useNormalizedTransform(scene, targetSize)

  useFrame((state, delta) => {
    if (!outerRef.current || !spinRef.current) {
      return
    }

    spinRef.current.rotation.y += delta * 0.34
    spinRef.current.rotation.y += (rotationSignal?.current ?? 0) * delta * 0.45

    outerRef.current.rotation.x = THREE.MathUtils.lerp(
      outerRef.current.rotation.x,
      BASE_TILT_X + state.mouse.y * 0.06,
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
      </group>
    </group>
  )
}

