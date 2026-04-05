import { useLayoutEffect, useRef } from 'react'

import { readinessCards } from '@/data/site'
import { gsap } from '@/lib/gsap'

export function Status() {
  const sectionRef = useRef<HTMLElement>(null)
  const cardRefs = useRef<Array<HTMLDivElement | null>>([])
  const ctaRef = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      cardRefs.current.forEach((card, index) => {
        if (!card) {
          return
        }

        gsap.from(card, {
          duration: 0.85,
          ease: 'power3.out',
          opacity: 0,
          scrollTrigger: {
            trigger: card,
            start: 'top 86%',
          },
          y: 34 + index * 4,
        })
      })

      gsap.from(ctaRef.current, {
        duration: 0.9,
        ease: 'power3.out',
        opacity: 0,
        scrollTrigger: {
          trigger: ctaRef.current,
          start: 'top 88%',
        },
        y: 40,
      })
    }, sectionRef)

    return () => {
      ctx.revert()
    }
  }, [])

  return (
    <section
      id="status"
      ref={sectionRef}
      className="section-rule py-24 md:py-32"
    >
      <div className="section-shell">
        <div className="section-label">
          <span className="section-label-line" />
          <span>05 / Status</span>
        </div>

        <div className="mt-6 max-w-4xl">
          <h2 className="font-display text-[clamp(2.25rem,5vw,4.75rem)] leading-[0.95] tracking-[-0.04em] text-[var(--text)]">
            Prototype stage, with the hardware language already alive.
          </h2>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[var(--muted)]">
            Hellum is early, but it is not imaginary. Two hardware nodes exist
            today, and the rest of the system is being shaped around the same
            shared memory ambition.
          </p>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {readinessCards.map((card, index) => (
            <div
              key={card.title}
              ref={(element) => {
                cardRefs.current[index] = element
              }}
              className="rounded-[1.75rem] border border-[rgba(240,237,232,0.08)] bg-[var(--surface)] p-6"
            >
              <p className="font-mono text-[10px] uppercase tracking-widest2 text-[var(--gold)]">
                {card.stage}
              </p>
              <h3 className="mt-5 font-display text-2xl leading-tight text-[var(--text)]">
                {card.title}
              </h3>
              <p className="mt-4 text-base leading-relaxed text-[var(--muted)]">
                {card.copy}
              </p>
            </div>
          ))}
        </div>

        <div
          ref={ctaRef}
          className="mt-10 rounded-[2rem] border border-[rgba(200,169,110,0.22)] bg-[var(--surface)] p-7 md:p-10"
        >
          <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-widest2 text-[var(--gold)]">
                Next milestone
              </p>
              <h3 className="mt-4 font-display text-3xl leading-tight text-[var(--text)] md:text-4xl">
                Unify the memory layer, then let every environment inherit it.
              </h3>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--muted)]">
                The goal is not five disconnected products. It is one ambient
                assistant that follows the user through the whole day, regardless
                of which node currently has the microphone.
              </p>
            </div>

            <a
              href="mailto:hello@hellumhub.ai?subject=Hellum%20Hub%20Prototype%20Interest"
              className="inline-flex items-center justify-center rounded-full border border-[var(--gold)] px-7 py-3 font-mono text-[11px] uppercase tracking-widest2 text-[var(--gold)] transition-colors duration-300 hover:bg-[var(--gold)] hover:text-[var(--bg)]"
            >
              Request prototype access
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

