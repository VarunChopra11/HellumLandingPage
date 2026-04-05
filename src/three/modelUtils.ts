import { useMemo } from 'react'
import * as THREE from 'three'

export interface RotationSignal {
  current: number
}

export function useNormalizedTransform(scene: THREE.Object3D, targetSize: number) {
  return useMemo(() => {
    scene.updateMatrixWorld(true)

    const bounds = new THREE.Box3().setFromObject(scene)
    const size = new THREE.Vector3()
    const center = new THREE.Vector3()

    bounds.getSize(size)
    bounds.getCenter(center)

    const maxAxis = Math.max(size.x, size.y, size.z) || 1
    const scale = targetSize / maxAxis

    return {
      offset: [-center.x * scale, -center.y * scale, -center.z * scale] as [number, number, number],
      scale,
    }
  }, [scene, targetSize])
}

