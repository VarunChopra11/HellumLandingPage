import { Canvas } from '@react-three/fiber'
import { Suspense, useLayoutEffect, useRef } from 'react'

import { gsap, ScrollTrigger } from '@/lib/gsap'
import { useMediaQuery } from '@/hooks/useMediaQuery'
import { ModelErrorBoundary } from '@/three/ModelErrorBoundary'
import { TabletopPlaceholder } from '@/three/PlaceholderGeometry'
import { TabletopModel } from '@/three/TabletopModel'
import { type RotationSignal } from '@/three/modelUtils'

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null)
  const revealRefs = useRef<Array<HTMLElement | null>>([])
  const rotationSignal = useRef<RotationSignal>({ current: 0 })
  const isMobile = useMediaQuery('(max-width: 767px)')

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const items = revealRefs.current.filter(Boolean)

      gsap.from(items, {
        delay: 0.2,
        duration: 1.1,
        ease: 'power3.out',
        opacity: 0,
        stagger: 0.1,
        y: 32,
      })

      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top top',
        end: 'bottom top',
        scrub: true,
        onUpdate: (self) => {
          rotationSignal.current.current = self.progress
        },
      })
    }, sectionRef)

    return () => {
      ctx.revert()
    }
  }, [])

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="hero-grid relative isolate overflow-hidden"
    >
      <div className="absolute inset-x-0 top-24 z-0 flex justify-center">
        <div className="h-[42rem] w-[42rem] rounded-full border border-[rgba(200,169,110,0.08)]" />
      </div>
      <div className="absolute inset-x-0 top-32 z-0 flex justify-center">
        <div className="h-[30rem] w-[30rem] rounded-full border border-[rgba(240,237,232,0.05)]" />
      </div>

      {!isMobile && (
        <div className="absolute inset-0 z-0">
          <Canvas
            camera={{ position: [0, 0.2, 4.9], fov: 36 }}
            dpr={[1, 2]}
            gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
          >
            <color attach="background" args={['#080808']} />
            <ambientLight intensity={1.1} />
            <directionalLight color="#f0ede8" intensity={3.1} position={[2, 4, 4]} />
            <spotLight
              angle={0.32}
              color="#C8A96E"
              intensity={24}
              penumbra={1}
              position={[-4, 5, 3]}
            />
            <pointLight color="#C8A96E" intensity={8} position={[0, -2, 2]} />
            <ModelErrorBoundary fallback={<TabletopPlaceholder />}>
              <Suspense fallback={<TabletopPlaceholder />}>
                <TabletopModel
                  rotationSignal={rotationSignal.current}
                  targetSize={2.8}
                />
              </Suspense>
            </ModelErrorBoundary>
          </Canvas>
        </div>
      )}

      <div className="section-shell relative z-10 flex min-h-screen flex-col justify-end pb-12 pt-32 md:pb-16 md:pt-36">
        <div className="grid gap-12 xl:grid-cols-[1.05fr_0.95fr] xl:items-end">
          <div className="max-w-3xl">
            <div className="sr-only">
              <h2>About Hellum Hub</h2>
              <p>
                Hellum Hub is a comprehensive, multi-node ambient AI system. It consists of five primary nodes:
                a tabletop hub for the home/office, a computer application, a wearable pendant, an automotive integration, and a helmet attachment.
                These nodes communicate through a shared memory layer, meaning the AI remembers context regardless of which device you use.
                The system relies on a hybrid edge-cloud voice pipeline (Wake word -&gt; VAD -&gt; STT -&gt; LLM -&gt; TTS) to ensure fast, hands-free interaction.
              </p>
            </div>

            <div
              ref={(element) => {
                revealRefs.current[0] = element
              }}
              className="mb-8 flex items-center gap-4"
            >
              <span className="h-px w-12 bg-[var(--gold)]" />
              <span className="font-mono text-[10px] uppercase tracking-widest2 text-[var(--gold)]">
                Ambient AI mesh network
              </span>
            </div>

            <div
              ref={(element) => {
                revealRefs.current[1] = element
              }}
            >
              <h1 className="font-display text-[clamp(3.4rem,9vw,7.2rem)] leading-[0.92] tracking-[-0.04em] text-[var(--text)]">
                One Intelligence.
                <br />
                <span className="text-[var(--gold)]">Every Space.</span>
              </h1>
            </div>

            <p
              ref={(element) => {
                revealRefs.current[2] = element
              }}
              className="mt-7 max-w-2xl text-lg leading-relaxed text-[var(--muted)] md:text-xl"
            >
              Hellum Hub is a continuous ambient AI ecosystem built across five
              nodes. Desk, computer, pendant, car, and helmet all share one
              memory layer, one conversation thread, and one intelligence that
              does not reset when you move.
            </p>

            <div
              ref={(element) => {
                revealRefs.current[3] = element
              }}
              className="mt-10 flex flex-col gap-4 sm:flex-row"
            >
              <a
                href="#nodes"
                className="inline-flex items-center justify-center rounded-full border border-[var(--gold)] px-7 py-3 font-mono text-[11px] uppercase tracking-widest2 text-[var(--gold)] transition-colors duration-300 hover:bg-[var(--gold)] hover:text-[var(--bg)]"
              >
                Explore the node stack
              </a>
              <a
                href="#architecture"
                className="inline-flex items-center justify-center rounded-full border border-[rgba(240,237,232,0.08)] px-7 py-3 font-mono text-[11px] uppercase tracking-widest2 text-[var(--text)] transition-colors duration-300 hover:border-[var(--text)]"
              >
                View system architecture
              </a>
            </div>
          </div>

          <div
            ref={(element) => {
              revealRefs.current[4] = element
            }}
            className="grid gap-4 sm:grid-cols-3 xl:grid-cols-1"
          >
            <div className="rounded-[1.75rem] border border-[rgba(240,237,232,0.08)] bg-[var(--surface)] p-5">
              <p className="font-mono text-[10px] uppercase tracking-widest2 text-[var(--gold)]">
                Live node count
              </p>
              <p className="mt-4 font-display text-4xl text-[var(--text)]">5</p>
              <p className="mt-2 text-sm leading-relaxed text-[var(--dim)]">
                Tabletop, computer, pendant, auto, and helmet nodes share the same assistant identity.
              </p>
            </div>
            <div className="rounded-[1.75rem] border border-[rgba(240,237,232,0.08)] bg-[var(--surface)] p-5">
              <p className="font-mono text-[10px] uppercase tracking-widest2 text-[var(--gold)]">
                Built today
              </p>
              <p className="mt-4 font-display text-4xl text-[var(--text)]">2</p>
              <p className="mt-2 text-sm leading-relaxed text-[var(--dim)]">
                The tabletop hub and pendant already exist as physical prototypes.
              </p>
            </div>
            <div className="rounded-[1.75rem] border border-[rgba(240,237,232,0.08)] bg-[var(--surface)] p-5">
              <p className="font-mono text-[10px] uppercase tracking-widest2 text-[var(--gold)]">
                Voice chain
              </p>
              <p className="mt-4 font-display text-2xl leading-tight text-[var(--text)]">
                Wake word → VAD → STT → LLM → TTS
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[var(--dim)]">
                Hybrid edge-cloud processing keeps the interaction hands-free and always ambient.
              </p>
            </div>
          </div>
        </div>

        {isMobile && (
          <div className="mobile-stage mt-12 flex min-h-[18rem] items-center justify-center rounded-[2rem] border border-[rgba(240,237,232,0.08)] bg-[var(--surface)] p-6">
            <div className="relative flex h-44 w-52 items-center justify-center">
              <div className="absolute h-28 w-40 rounded-[45%] border border-[rgba(200,169,110,0.58)]" />
              <div className="absolute h-20 w-32 rounded-[45%] border border-[rgba(240,237,232,0.14)]" />
              <div className="absolute h-12 w-24 rounded-[45%] border border-[rgba(200,169,110,0.8)]" />
              <div className="absolute bottom-8 h-3 w-32 rounded-full border border-[rgba(240,237,232,0.14)]" />
            </div>
          </div>
        )}

        <div
          ref={(element) => {
            revealRefs.current[5] = element
          }}
          className="mt-12 flex items-center gap-4"
        >
          <span className="font-mono text-[10px] uppercase tracking-widest2 text-[var(--dim)]">
            Scroll to inspect the system
          </span>
          <span className="scroll-line h-14 w-px bg-[var(--gold)]" />
        </div>
      </div>
    </section>
  )
}
