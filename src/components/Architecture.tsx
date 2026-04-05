import { useLayoutEffect, useRef } from 'react'

import { architecturePillars } from '@/data/site'
import { gsap } from '@/lib/gsap'

const meshNodes = [
  { id: 'memory', label: 'Shared Memory', x: 500, y: 280, kind: 'core' as const },
  { id: 'tabletop', label: 'Tabletop Hub', x: 240, y: 115, kind: 'node' as const },
  { id: 'computer', label: 'Computer', x: 760, y: 125, kind: 'node' as const },
  { id: 'pendant', label: 'Pendant', x: 165, y: 400, kind: 'node' as const },
  { id: 'auto', label: 'Auto', x: 805, y: 390, kind: 'node' as const },
  { id: 'helmet', label: 'Helmet', x: 500, y: 505, kind: 'node' as const },
]

const connections: Array<[string, string]> = [
  ['memory', 'tabletop'],
  ['memory', 'computer'],
  ['memory', 'pendant'],
  ['memory', 'auto'],
  ['memory', 'helmet'],
  ['tabletop', 'computer'],
  ['pendant', 'auto'],
]

function getNode(id: string) {
  return meshNodes.find((node) => node.id === id)
}

export function Architecture() {
  const sectionRef = useRef<HTMLElement>(null)
  const lineRefs = useRef<Array<SVGLineElement | null>>([])
  const accentLineRefs = useRef<Array<SVGLineElement | null>>([])
  const nodeRefs = useRef<Array<SVGGElement | null>>([])
  const pillarRefs = useRef<Array<HTMLDivElement | null>>([])

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      lineRefs.current.forEach((line) => {
        if (!line) {
          return
        }

        const length = line.getTotalLength()
        gsap.set(line, { strokeDasharray: length, strokeDashoffset: length })
      })

      accentLineRefs.current.forEach((line) => {
        if (!line) {
          return
        }

        gsap.set(line, { opacity: 0 })
      })

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 72%',
        },
      })

      timeline.to(lineRefs.current, {
        duration: 1.1,
        ease: 'power3.out',
        opacity: 1,
        stagger: 0.08,
        strokeDashoffset: 0,
      })
      timeline.to(
        accentLineRefs.current,
        {
          duration: 0.9,
          ease: 'power3.out',
          opacity: 0.4,
          stagger: 0.08,
        },
        0.25,
      )
      timeline.from(
        nodeRefs.current,
        {
          duration: 0.8,
          ease: 'power3.out',
          opacity: 0,
          scale: 0.72,
          stagger: 0.08,
          transformOrigin: 'center center',
        },
        0.35,
      )
      timeline.from(
        pillarRefs.current,
        {
          duration: 0.7,
          ease: 'power3.out',
          opacity: 0,
          stagger: 0.06,
          y: 24,
        },
        0.45,
      )
    }, sectionRef)

    return () => {
      ctx.revert()
    }
  }, [])

  return (
    <section
      id="architecture"
      ref={sectionRef}
      className="section-rule py-24 md:py-32"
    >
      <div className="section-shell grid gap-12 xl:grid-cols-[0.88fr_1.12fr] xl:items-center">
        <div>
          <div className="section-label">
            <span className="section-label-line" />
            <span>04 / Architecture</span>
          </div>

          <h2 className="mt-6 font-display text-[clamp(2.25rem,5vw,4.75rem)] leading-[0.95] tracking-[-0.04em] text-[var(--text)]">
            A mesh-native system that treats every node like the same assistant.
          </h2>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[var(--muted)]">
            Hellum connects purpose-built hardware and software nodes through a
            shared memory layer, a voice pipeline, and hybrid edge-cloud
            routing. The goal is continuity, not isolated features.
          </p>

          <div className="mt-10 grid gap-3 sm:grid-cols-2">
            {architecturePillars.map((pillar, index) => (
              <div
                key={pillar}
                ref={(element) => {
                  pillarRefs.current[index] = element
                }}
                className="rounded-[1.2rem] border border-[rgba(240,237,232,0.06)] bg-[var(--surface)] px-4 py-4 font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--dim)]"
              >
                {pillar}
              </div>
            ))}
          </div>
        </div>

        <div className="relative overflow-hidden rounded-[2rem] border border-[rgba(240,237,232,0.08)] bg-[var(--surface)] p-4 md:p-8">
          <div className="absolute inset-4 rounded-[1.5rem] border border-[rgba(240,237,232,0.04)]" />
          <svg
            className="relative z-10 w-full"
            viewBox="0 0 1000 620"
            aria-labelledby="architecture-title"
            role="img"
          >
            <title id="architecture-title">Hellum node mesh diagram</title>

            {connections.map(([fromId, toId], index) => {
              const from = getNode(fromId)
              const to = getNode(toId)

              if (!from || !to) {
                return null
              }

              return (
                <g key={`${fromId}-${toId}`}>
                  <line
                    ref={(element) => {
                      lineRefs.current[index] = element
                    }}
                    x1={from.x}
                    x2={to.x}
                    y1={from.y}
                    y2={to.y}
                    stroke="rgba(240,237,232,0.16)"
                    strokeLinecap="round"
                    strokeWidth="1.5"
                  />
                  <line
                    ref={(element) => {
                      accentLineRefs.current[index] = element
                    }}
                    className="mesh-flow-overlay"
                    x1={from.x}
                    x2={to.x}
                    y1={from.y}
                    y2={to.y}
                    stroke="#C8A96E"
                    strokeLinecap="round"
                    strokeWidth="1.5"
                  />
                </g>
              )
            })}

            {meshNodes.map((node, index) => (
              <g
                key={node.id}
                ref={(element) => {
                  nodeRefs.current[index] = element
                }}
              >
                {node.kind === 'core' ? (
                  <>
                    <circle
                      cx={node.x}
                      cy={node.y}
                      fill="none"
                      r="82"
                      stroke="rgba(200,169,110,0.18)"
                      strokeWidth="1.5"
                    />
                    <circle
                      cx={node.x}
                      cy={node.y}
                      fill="none"
                      r="58"
                      stroke="rgba(240,237,232,0.14)"
                      strokeWidth="1"
                    />
                    <circle
                      cx={node.x}
                      cy={node.y}
                      fill="#101010"
                      r="42"
                      stroke="#C8A96E"
                      strokeWidth="2"
                    />
                  </>
                ) : (
                  <>
                    <circle
                      cx={node.x}
                      cy={node.y}
                      fill="#101010"
                      r="24"
                      stroke="rgba(240,237,232,0.3)"
                      strokeWidth="1.5"
                    />
                    <circle
                      cx={node.x}
                      cy={node.y}
                      fill="none"
                      r="36"
                      stroke="rgba(200,169,110,0.2)"
                      strokeWidth="1"
                    />
                  </>
                )}

                <circle
                  cx={node.x}
                  cy={node.y}
                  fill="#C8A96E"
                  r={node.kind === 'core' ? 7 : 4}
                />
                <text
                  fill={node.kind === 'core' ? '#F0EDE8' : '#AAA299'}
                  fontFamily="IBM Plex Mono, monospace"
                  fontSize={node.kind === 'core' ? 18 : 16}
                  letterSpacing="0.18em"
                  textAnchor="middle"
                  x={node.x}
                  y={node.kind === 'core' ? node.y + 82 : node.y + 62}
                >
                  {node.label.toUpperCase()}
                </text>
              </g>
            ))}
          </svg>
        </div>
      </div>
    </section>
  )
}
