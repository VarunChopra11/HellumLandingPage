import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { fileURLToPath, URL } from 'node:url'

export default defineConfig({
  plugins: [react()],
  build: {
    chunkSizeWarningLimit: 750,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/react')) {
            return 'react'
          }

          if (id.includes('node_modules/gsap') || id.includes('node_modules/lenis')) {
            return 'motion'
          }

          if (id.includes('node_modules/@react-three/drei')) {
            return 'drei'
          }

          if (id.includes('node_modules/@react-three/fiber')) {
            return 'fiber'
          }

          if (id.includes('node_modules/three-stdlib')) {
            return 'three-stdlib'
          }

          if (id.includes('node_modules/three/examples')) {
            return 'three-examples'
          }

          if (id.includes('node_modules/three')) {
            return 'three-core'
          }

          return undefined
        },
      },
    },
  },
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  assetsInclude: ['**/*.glb', '**/*.gltf'],
})
