import { useLayoutEffect, useRef } from 'react'

import { gsap } from '@/lib/gsap'

const marqueeRowOne = [
  "Your phone doesn't know what you told the device at home.",
  'Your laptop forgot the conversation from the commute.',
  'Your car starts from zero after the desk.',
  'Every device treats you like a stranger.',
  'Context dies at every threshold.',
].join('  •  ')

const marqueeRowTwo = [
  'No shared memory.',
  'No continuous assistant identity.',
  'No seamless handoff between environments.',
  'No ambient intelligence that follows the person.',
  'Every system restarts the relationship.',
].join('  •  ')

export function Problem() {
  const sectionRef = useRef<HTMLElement>(null)
  const labelRef = useRef<HTMLDivElement>(null)
  const headingRef = useRef<HTMLHeadingElement>(null)
  const bodyRef = useRef<HTMLParagraphElement>(null)

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from([labelRef.current, headingRef.current, bodyRef.current], {
        duration: 0.95,
        ease: 'power3.out',
        opacity: 0,
        stagger: 0.12,
        y: 36,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
        },
      })
    }, sectionRef)

    return () => {
      ctx.revert()
    }
  }, [])

  return (
    <section
      id="problem"
      ref={sectionRef}
      className="section-rule overflow-hidden py-24 md:py-32"
    >
      <div className="section-shell">
        <div ref={labelRef} className="section-label">
          <span className="section-label-line" />
          <span>01 / The Problem</span>
        </div>

        <div className="max-w-4xl">
          <h2
            ref={headingRef}
            className="mt-6 font-display text-[clamp(2.25rem,5vw,4.75rem)] leading-[0.95] tracking-[-0.04em] text-[var(--text)]"
          >
            AI assistants are still trapped inside isolated surfaces.
          </h2>
          <p
            ref={bodyRef}
            className="mt-6 max-w-2xl text-lg leading-relaxed text-[var(--muted)]"
          >
            The moment you leave a room, switch devices, or start driving, the
            assistant loses the thread. What should feel ambient instead feels
            fragmented, repetitive, and unaware of the day that already
            happened.
          </p>
        </div>
      </div>

      <div className="mt-16 border-y border-[rgba(240,237,232,0.06)] py-5">
        <div className="marquee-left flex whitespace-nowrap">
          <span className="shrink-0 font-mono text-xl uppercase tracking-[0.14em] text-[rgba(200,169,110,0.32)] md:text-2xl">
            {marqueeRowOne} • {marqueeRowOne} •
          </span>
        </div>
      </div>
      <div className="border-b border-[rgba(240,237,232,0.06)] py-4">
        <div className="marquee-right flex whitespace-nowrap">
          <span className="shrink-0 font-mono text-sm uppercase tracking-[0.22em] text-[rgba(240,237,232,0.16)] md:text-base">
            {marqueeRowTwo} • {marqueeRowTwo} •
          </span>
        </div>
      </div>
    </section>
  )
}

