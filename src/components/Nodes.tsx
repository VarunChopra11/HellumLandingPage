import { Canvas } from '@react-three/fiber'
import { Suspense, useLayoutEffect, useRef } from 'react'

import { nodes } from '@/data/site'
import { gsap, ScrollTrigger } from '@/lib/gsap'
import { useMediaQuery } from '@/hooks/useMediaQuery'
import { AutoModel } from '@/three/AutoModel'
import { ComputerModel } from '@/three/ComputerModel'
import { HelmetModel } from '@/three/HelmetModel'
import { ModelErrorBoundary } from '@/three/ModelErrorBoundary'
import { AutoPlaceholder, ComputerPlaceholder, HelmetPlaceholder, PendantPlaceholder, TabletopPlaceholder } from '@/three/PlaceholderGeometry'
import { PendantModel } from '@/three/PendantModel'
import { TabletopModel } from '@/three/TabletopModel'
import { type RotationSignal } from '@/three/modelUtils'

function renderNodeVisual(visual: string, rotationSignal: RotationSignal, targetSize: number) {
  switch (visual) {
    case 'tabletop':
      return (
        <ModelErrorBoundary fallback={<TabletopPlaceholder />}>
          <Suspense fallback={<TabletopPlaceholder />}>
            <TabletopModel rotationSignal={rotationSignal} targetSize={targetSize} />
          </Suspense>
        </ModelErrorBoundary>
      )
    case 'pendant':
      return (
        <ModelErrorBoundary fallback={<PendantPlaceholder />}>
          <Suspense fallback={<PendantPlaceholder />}>
            <PendantModel rotationSignal={rotationSignal} targetSize={targetSize} />
          </Suspense>
        </ModelErrorBoundary>
      )
    case 'computer':
      return (
        <ModelErrorBoundary fallback={<ComputerPlaceholder />}>
          <Suspense fallback={<ComputerPlaceholder />}>
            <ComputerModel rotationSignal={rotationSignal} targetSize={targetSize} />
          </Suspense>
        </ModelErrorBoundary>
      )
    case 'auto':
      return (
        <ModelErrorBoundary fallback={<AutoPlaceholder />}>
          <Suspense fallback={<AutoPlaceholder />}>
            <AutoModel rotationSignal={rotationSignal} targetSize={targetSize} />
          </Suspense>
        </ModelErrorBoundary>
      )
    default:
      return (
        <ModelErrorBoundary fallback={<HelmetPlaceholder />}>
          <Suspense fallback={<HelmetPlaceholder />}>
            <HelmetModel rotationSignal={rotationSignal} targetSize={targetSize} />
          </Suspense>
        </ModelErrorBoundary>
      )
  }
}

function StaticNodeStage({ visual }: { visual: string }) {
  return (
    <div className="mobile-stage relative min-h-[16rem] overflow-hidden rounded-[1.75rem] border border-[rgba(240,237,232,0.08)] bg-[var(--surface-raised)] p-6">
      <div className="absolute inset-4 rounded-[1.2rem] border border-[rgba(240,237,232,0.04)]" />
      <div className="absolute inset-x-8 top-1/2 h-px -translate-y-1/2 bg-[rgba(240,237,232,0.06)]" />
      <div className="absolute inset-y-8 left-1/2 w-px -translate-x-1/2 bg-[rgba(240,237,232,0.06)]" />

      {visual === 'pendant' && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="relative flex h-28 w-28 items-center justify-center rounded-full border border-[rgba(200,169,110,0.65)]">
            <div className="absolute -top-4 h-5 w-5 rounded-full border border-[rgba(200,169,110,0.65)]" />
            <div className="h-11 w-11 rounded-full border border-[rgba(240,237,232,0.2)]" />
          </div>
        </div>
      )}

      {visual === 'tabletop' && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="relative h-32 w-40 rounded-[45%] border border-[rgba(200,169,110,0.65)]">
            <div className="absolute inset-5 rounded-[45%] border border-[rgba(240,237,232,0.15)]" />
            <div className="absolute inset-x-6 bottom-[-0.65rem] h-4 rounded-full border border-[rgba(240,237,232,0.14)]" />
          </div>
        </div>
      )}

      {visual === 'computer' && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="relative h-24 w-40 rounded-2xl border border-[rgba(200,169,110,0.65)]">
            <div className="absolute inset-3 rounded-xl border border-[rgba(240,237,232,0.16)]" />
            <div className="absolute inset-x-3 bottom-[-1rem] h-4 rounded-full border border-[rgba(240,237,232,0.14)]" />
          </div>
        </div>
      )}

      {visual === 'auto' && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="relative h-20 w-44 rounded-2xl border border-[rgba(200,169,110,0.65)]">
            <div className="absolute inset-3 rounded-xl border border-[rgba(240,237,232,0.16)]" />
            <div className="absolute inset-x-6 bottom-3 h-px bg-[rgba(200,169,110,0.65)]" />
          </div>
        </div>
      )}

      {visual === 'helmet' && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="relative h-28 w-44 rounded-t-[999px] border border-b-0 border-[rgba(200,169,110,0.65)]">
            <div className="absolute right-6 top-10 h-10 w-4 rounded-full border border-[rgba(240,237,232,0.16)]" />
          </div>
        </div>
      )}
    </div>
  )
}

function NodeViewport({
  camera,
  rotationSignal,
  targetSize,
  visual,
}: {
  camera: [number, number, number]
  rotationSignal: RotationSignal
  targetSize: number
  visual: string
}) {
  return (
    <div className="node-canvas-frame h-[24rem] overflow-hidden rounded-[1.75rem] border border-[rgba(240,237,232,0.08)] bg-[var(--surface-raised)] md:h-full">
      <Canvas
        camera={{ fov: 34, position: camera }}
        dpr={[1, 2]}
        gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
      >
        <color attach="background" args={['#111111']} />
        <ambientLight intensity={1} />
        <directionalLight color="#f0ede8" intensity={3} position={[2.5, 4.5, 4]} />
        <spotLight
          angle={0.35}
          color="#C8A96E"
          intensity={20}
          penumbra={1}
          position={[-4, 4, 3]}
        />
        <pointLight color="#C8A96E" intensity={6} position={[0, -2, 2]} />
        {renderNodeVisual(visual, rotationSignal, targetSize)}
      </Canvas>
    </div>
  )
}

export function Nodes() {
  const sectionRef = useRef<HTMLElement>(null)
  const pinRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const cardRefs = useRef<Array<HTMLElement | null>>([])
  const isMobile = useMediaQuery('(max-width: 767px)')
  const rotationSignals = useRef<Record<string, RotationSignal>>(
    Object.fromEntries(nodes.map((node) => [node.id, { current: 0 }])) as Record<
      string,
      RotationSignal
    >,
  )

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      if (isMobile) {
        cardRefs.current.forEach((card) => {
          if (!card) {
            return
          }

          gsap.from(card, {
            duration: 0.9,
            ease: 'power3.out',
            opacity: 0,
            scrollTrigger: {
              trigger: card,
              start: 'top 88%',
            },
            y: 40,
          })
        })

        return
      }

      const track = trackRef.current
      const pin = pinRef.current

      if (!track || !pin) {
        return
      }

      const trackTween = gsap.to(track, {
        ease: 'none',
        x: () => -Math.max(track.scrollWidth - window.innerWidth, 0),
        scrollTrigger: {
          anticipatePin: 1,
          end: () => `+=${Math.max(track.scrollWidth - window.innerWidth, window.innerWidth * 1.2)}`,
          invalidateOnRefresh: true,
          pin: true,
          scrub: true,
          start: 'top top',
          trigger: pin,
        },
      })

      cardRefs.current.forEach((card, index) => {
        const node = nodes[index]

        if (!card || !node) {
          return
        }

        gsap.fromTo(
          card,
          { opacity: 0.3, y: 24 },
          {
            ease: 'none',
            opacity: 1,
            scrollTrigger: {
              containerAnimation: trackTween,
              end: 'left 55%',
              scrub: true,
              start: 'left 82%',
              trigger: card,
            },
            y: 0,
          },
        )

        ScrollTrigger.create({
          containerAnimation: trackTween,
          end: 'right center',
          onUpdate: (self) => {
            rotationSignals.current[node.id].current = self.progress
          },
          scrub: true,
          start: 'left center',
          trigger: card,
        })
      })
    }, sectionRef)

    return () => {
      ctx.revert()
      Object.values(rotationSignals.current).forEach((signal) => {
        signal.current = 0
      })
    }
  }, [isMobile])

  const intro = (
    <div className="section-shell mb-12 md:mb-16">
      <div className="section-label">
        <span className="section-label-line" />
        <span>03 / The Nodes</span>
      </div>

      <div className="mt-6 max-w-4xl">
        <h2 className="font-display text-[clamp(2.25rem,5vw,4.75rem)] leading-[0.95] tracking-[-0.04em] text-[var(--text)]">
          Five nodes. One persistent assistant identity.
        </h2>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[var(--muted)]">
          Hellum is not one device with a microphone. It is a distributed
          product family with different bodies for different environments and a
          shared intelligence layer beneath all of them.
        </p>
      </div>
    </div>
  )

  return (
    <section
      id="nodes"
      ref={sectionRef}
      className="section-rule overflow-hidden py-24 md:py-32"
    >
      {intro}

      {isMobile ? (
        <div className="section-shell space-y-6">
          {nodes.map((node, index) => (
            <article
              key={node.id}
              ref={(element) => {
                cardRefs.current[index] = element
              }}
              className="rounded-[2rem] border border-[rgba(240,237,232,0.08)] bg-[var(--surface)] p-6"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-widest2 text-[var(--gold)]">
                    {node.number} / {node.stage}
                  </p>
                  <h3 className="mt-3 font-display text-3xl leading-tight text-[var(--text)]">
                    {node.name}
                  </h3>
                </div>
                <span className="rounded-full border border-[rgba(240,237,232,0.08)] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--dim)]">
                  {node.environment}
                </span>
              </div>

              <p className="mt-5 text-base leading-relaxed text-[var(--muted)]">
                {node.description}
              </p>

              <div className="mt-6">
                <StaticNodeStage visual={node.visual} />
              </div>

              <div className="mt-6 space-y-3 border-t border-[rgba(240,237,232,0.06)] pt-6">
                {node.bullets.map((bullet) => (
                  <div
                    key={bullet}
                    className="flex items-start gap-3 text-sm leading-relaxed text-[var(--dim)]"
                  >
                    <span className="mt-1 h-1.5 w-1.5 rounded-full bg-[var(--gold)]" />
                    <span>{bullet}</span>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div ref={pinRef} className="relative h-[100svh]">
          <div
            ref={trackRef}
            className="nodes-track h-full items-stretch gap-6 px-[max(1.25rem,calc((100vw-1280px)/2+1.25rem))] pb-4"
          >
            {nodes.map((node, index) => (
              <article
                key={node.id}
                ref={(element) => {
                  cardRefs.current[index] = element
                }}
                className="grid w-[min(90vw,1120px)] shrink-0 gap-6 rounded-[2rem] border border-[rgba(240,237,232,0.08)] bg-[var(--surface)] p-7 md:grid-cols-[0.92fr_1.08fr] md:p-8 lg:p-10"
              >
                <div className="flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <p className="font-mono text-[11px] uppercase tracking-widest2 text-[var(--gold)]">
                        {node.number} / {node.stage}
                      </p>
                      <span className="rounded-full border border-[rgba(240,237,232,0.08)] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--dim)]">
                        {node.kind}
                      </span>
                    </div>
                    <h3 className="mt-5 font-display text-[clamp(2rem,3vw,3.5rem)] leading-[0.95] tracking-[-0.03em] text-[var(--text)]">
                      {node.name}
                    </h3>
                    <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--gold)]">
                      {node.accent}
                    </p>
                    <p className="mt-6 max-w-md text-base leading-relaxed text-[var(--muted)]">
                      {node.description}
                    </p>
                  </div>

                  <div className="mt-8">
                    <div className="space-y-3 border-t border-[rgba(240,237,232,0.06)] pt-6">
                      {node.bullets.map((bullet) => (
                        <div
                          key={bullet}
                          className="flex items-start gap-3 text-sm leading-relaxed text-[var(--dim)]"
                        >
                          <span className="mt-1 h-1.5 w-1.5 rounded-full bg-[var(--gold)]" />
                          <span>{bullet}</span>
                        </div>
                      ))}
                    </div>

                    <div className="mt-8 grid gap-4 sm:grid-cols-3">
                      {node.meta.map((item) => (
                        <div
                          key={item.label}
                          className="rounded-[1.25rem] border border-[rgba(240,237,232,0.06)] bg-[var(--surface-raised)] p-4"
                        >
                          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--gold)]">
                            {item.label}
                          </p>
                          <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">
                            {item.value}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <NodeViewport
                  camera={node.camera}
                  rotationSignal={rotationSignals.current[node.id]}
                  targetSize={node.targetSize}
                  visual={node.visual}
                />
              </article>
            ))}
          </div>
        </div>
      )}
    </section>
  )
}
