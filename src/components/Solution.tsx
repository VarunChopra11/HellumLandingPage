import { useLayoutEffect, useRef } from 'react'

import { features } from '@/data/site'
import { gsap } from '@/lib/gsap'

export function Solution() {
  const sectionRef = useRef<HTMLElement>(null)
  const cardRefs = useRef<Array<HTMLDivElement | null>>([])

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      cardRefs.current.forEach((card, index) => {
        if (!card) {
          return
        }

        gsap.from(card, {
          duration: 0.95,
          ease: 'power3.out',
          opacity: 0,
          scrollTrigger: {
            trigger: card,
            start: 'top 86%',
          },
          x: index === 1 ? 0 : index === 0 ? -36 : 36,
          y: 36,
        })
      })
    }, sectionRef)

    return () => {
      ctx.revert()
    }
  }, [])

  return (
    <section
      ref={sectionRef}
      className="section-rule py-24 md:py-32"
    >
      <div className="section-shell">
        <div className="section-label">
          <span className="section-label-line" />
          <span>02 / The Solution</span>
        </div>

        <div className="mt-6 max-w-4xl">
          <h2 className="font-display text-[clamp(2.25rem,5vw,4.75rem)] leading-[0.95] tracking-[-0.04em] text-[var(--text)]">
            Continuous intelligence that stays with the human, not the room.
          </h2>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[var(--muted)]">
            Hellum turns five specialized nodes into one shared assistant. The
            surface changes with the environment, but the memory, context, and
            conversation layer remain intact.
          </p>
        </div>

        <div className="mt-14 grid gap-px overflow-hidden rounded-[2rem] border border-[rgba(240,237,232,0.06)] bg-[rgba(240,237,232,0.06)] md:grid-cols-3">
          {features.map((feature, index) => (
            <div
              key={feature.number}
              ref={(element) => {
                cardRefs.current[index] = element
              }}
              className="bg-[var(--surface)] p-8 md:p-10"
            >
              <div className="flex items-start gap-4">
                <div className="mt-1 h-16 w-px bg-[rgba(200,169,110,0.5)]" />
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-widest2 text-[var(--gold)]">
                    {feature.number}
                  </p>
                  <h3 className="mt-3 font-display text-2xl leading-tight text-[var(--text)]">
                    {feature.title}
                  </h3>
                </div>
              </div>
              <p className="mt-6 text-base leading-relaxed text-[var(--muted)]">
                {feature.copy}
              </p>
              <div className="mt-8 space-y-2 border-t border-[rgba(240,237,232,0.06)] pt-6">
                {feature.specs.map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--dim)]"
                  >
                    <span className="text-[var(--gold)]">/</span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

