import { useEffect } from 'react'
import Lenis from 'lenis'

import { gsap, ScrollTrigger } from '@/lib/gsap'

export function useLenis(): void {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.1,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.35,
    })

    const onScroll = () => ScrollTrigger.update()
    const onFrame = (time: number) => lenis.raf(time * 1000)
    const onLoad = () => window.requestAnimationFrame(() => ScrollTrigger.refresh())

    lenis.on('scroll', onScroll)
    gsap.ticker.add(onFrame)
    gsap.ticker.lagSmoothing(0)
    window.addEventListener('load', onLoad)

    onLoad()

    return () => {
      window.removeEventListener('load', onLoad)
      gsap.ticker.remove(onFrame)
      lenis.off('scroll', onScroll)
      lenis.destroy()
    }
  }, [])
}

