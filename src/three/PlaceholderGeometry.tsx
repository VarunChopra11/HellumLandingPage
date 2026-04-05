import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

const GOLD = '#C8A96E'
const SURFACE = '#111111'
const DARK = '#090909'
const MID = '#1B1B1B'

export function PendantPlaceholder() {
  const groupRef = useRef<THREE.Group>(null)

  useFrame((state) => {
    if (!groupRef.current) {
      return
    }

    groupRef.current.rotation.y += 0.005
    groupRef.current.rotation.x = state.mouse.y * 0.08
    groupRef.current.rotation.z = state.mouse.x * -0.04
  })

  return (
    <group ref={groupRef}>
      <mesh position={[0, 0.88, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.16, 0.03, 12, 48]} />
        <meshStandardMaterial color={GOLD} metalness={0.95} roughness={0.25} />
      </mesh>
      <mesh>
        <cylinderGeometry args={[0.58, 0.58, 0.12, 64]} />
        <meshStandardMaterial color={SURFACE} metalness={0.72} roughness={0.58} />
      </mesh>
      <mesh>
        <torusGeometry args={[0.58, 0.024, 8, 64]} />
        <meshStandardMaterial color={GOLD} metalness={0.98} roughness={0.2} />
      </mesh>
      <mesh position={[0, 0, 0.061]}>
        <circleGeometry args={[0.42, 48]} />
        <meshStandardMaterial color={GOLD} metalness={0.52} roughness={0.6} />
      </mesh>
      <mesh position={[0, 0, 0.067]}>
        <torusGeometry args={[0.27, 0.012, 6, 48]} />
        <meshStandardMaterial color={MID} metalness={0.82} roughness={0.42} />
      </mesh>
    </group>
  )
}

export function TabletopPlaceholder() {
  const groupRef = useRef<THREE.Group>(null)

  useFrame((state) => {
    if (!groupRef.current) {
      return
    }

    groupRef.current.rotation.y += 0.0035
    groupRef.current.rotation.x = state.mouse.y * 0.05
    groupRef.current.rotation.z = state.mouse.x * -0.03
  })

  return (
    <group ref={groupRef}>
      <mesh position={[0, -0.42, 0]}>
        <cylinderGeometry args={[1.22, 1.36, 0.16, 64]} />
        <meshStandardMaterial color={MID} metalness={0.36} roughness={0.82} />
      </mesh>
      <mesh>
        <cylinderGeometry args={[1.04, 1.22, 0.74, 64]} />
        <meshStandardMaterial color={SURFACE} metalness={0.55} roughness={0.62} />
      </mesh>
      <mesh position={[0, 0.38, 0]}>
        <torusGeometry args={[1.03, 0.03, 6, 64]} />
        <meshStandardMaterial color={GOLD} metalness={0.98} roughness={0.18} />
      </mesh>
      <mesh position={[0, 0.39, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[1.03, 64]} />
        <meshStandardMaterial color={DARK} metalness={0.4} roughness={0.45} />
      </mesh>
      {[0.34, 0.58, 0.78].map((radius) => (
        <mesh
          key={radius}
          position={[0, 0.392, 0]}
          rotation={[-Math.PI / 2, 0, 0]}
        >
          <torusGeometry args={[radius, 0.014, 6, 48]} />
          <meshStandardMaterial color={MID} metalness={0.3} roughness={0.88} />
        </mesh>
      ))}
    </group>
  )
}

export function ComputerPlaceholder() {
  const groupRef = useRef<THREE.Group>(null)

  useFrame(() => {
    if (groupRef.current) {
      groupRef.current.rotation.y += 0.004
    }
  })

  return (
    <group ref={groupRef} rotation={[0.08, -0.2, 0]}>
      <mesh>
        <boxGeometry args={[1.82, 1.08, 0.05]} />
        <meshStandardMaterial color={SURFACE} metalness={0.64} roughness={0.48} />
      </mesh>
      <mesh position={[0, 0, 0.03]}>
        <boxGeometry args={[1.62, 0.9, 0.01]} />
        <meshStandardMaterial color={DARK} metalness={0.08} roughness={0.25} />
      </mesh>
      <mesh position={[0, -0.76, 0.14]} rotation={[-Math.PI / 5, 0, 0]}>
        <boxGeometry args={[1.84, 0.96, 0.05]} />
        <meshStandardMaterial color={MID} metalness={0.48} roughness={0.74} />
      </mesh>
      <mesh position={[0, -0.08, 0.031]}>
        <ringGeometry args={[0.46, 0.58, 4, 1, Math.PI / 4]} />
        <meshStandardMaterial color={GOLD} metalness={0.95} roughness={0.22} />
      </mesh>
    </group>
  )
}

export function AutoPlaceholder() {
  const groupRef = useRef<THREE.Group>(null)

  useFrame(() => {
    if (groupRef.current) {
      groupRef.current.rotation.y += 0.0035
    }
  })

  return (
    <group ref={groupRef}>
      <mesh>
        <boxGeometry args={[1.92, 0.82, 0.08]} />
        <meshStandardMaterial color={SURFACE} metalness={0.58} roughness={0.56} />
      </mesh>
      <mesh position={[0, 0, 0.042]}>
        <boxGeometry args={[1.72, 0.62, 0.01]} />
        <meshStandardMaterial color={DARK} metalness={0.1} roughness={0.18} />
      </mesh>
      <mesh position={[0, -0.37, 0.043]}>
        <boxGeometry args={[1.72, 0.03, 0.01]} />
        <meshStandardMaterial color={GOLD} metalness={0.98} roughness={0.14} />
      </mesh>
      {[-0.46, 0, 0.46].map((position) => (
        <mesh key={position} position={[position, 0, 0.045]}>
          <boxGeometry args={[0.05, 0.42, 0.006]} />
          <meshStandardMaterial color={MID} metalness={0.24} roughness={0.9} />
        </mesh>
      ))}
    </group>
  )
}

export function HelmetPlaceholder() {
  const groupRef = useRef<THREE.Group>(null)

  useFrame(() => {
    if (groupRef.current) {
      groupRef.current.rotation.y += 0.0035
    }
  })

  return (
    <group ref={groupRef} rotation={[0.15, -0.15, 0]}>
      <mesh>
        <torusGeometry args={[0.88, 0.3, 18, 42, Math.PI]} />
        <meshStandardMaterial color={SURFACE} metalness={0.7} roughness={0.46} />
      </mesh>
      <mesh position={[0, 0, 0.3]}>
        <torusGeometry args={[0.88, 0.03, 8, 42, Math.PI]} />
        <meshStandardMaterial color={GOLD} metalness={0.98} roughness={0.18} />
      </mesh>
      <mesh position={[0.94, 0, 0]}>
        <boxGeometry args={[0.16, 0.24, 0.12]} />
        <meshStandardMaterial color={MID} metalness={0.56} roughness={0.6} />
      </mesh>
      <mesh position={[0.97, 0, 0.067]}>
        <boxGeometry args={[0.05, 0.14, 0.01]} />
        <meshStandardMaterial color={GOLD} metalness={0.99} roughness={0.12} />
      </mesh>
    </group>
  )
}

