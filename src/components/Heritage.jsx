import { useEffect, useRef, useState } from 'react'
import Reveal from './Reveal.jsx'
import { STATS, TRUST_BADGES } from '../data/site.js'

function useCountUp(target, active, duration = 1800) {
  const [value, setValue] = useState(0)
  useEffect(() => {
    if (!active) return
    let raf
    const start = performance.now()
    const tick = (now) => {
      const t = Math.min((now - start) / duration, 1)
      const eased = 1 - Math.pow(1 - t, 4)
      setValue(Math.round(target * eased))
      if (t < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [active, target, duration])
  return value
}

function Stat({ stat, active, delay }) {
  const value = useCountUp(stat.value, active)
  return (
    <Reveal delay={delay} className="flex flex-col items-center border-l border-ivory/10 px-6 py-2 text-center">
      <span className="font-serif text-5xl text-champagne sm:text-6xl">
        {value.toLocaleString('en-IN')}
        <span className="text-gold">{stat.suffix}</span>
      </span>
      <span className="mt-3 text-[10px] font-semibold uppercase tracking-[0.3em] text-mist">
        {stat.label}
      </span>
    </Reveal>
  )
}

export default function Heritage() {
  const ref = useRef(null)
  const [active, setActive] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setActive(true)
          io.disconnect()
        }
      },
      { threshold: 0.25 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <section id="about" className="bg-charcoal py-24 sm:py-32">
      <div className="container-x" ref={ref}>
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <Reveal className="flex items-center gap-4">
              <span className="h-px w-10 bg-gold/60" />
              <span className="eyebrow">Our House</span>
            </Reveal>
            <Reveal delay={100}>
              <h2 className="mt-5 font-serif text-4xl leading-[1.12] text-ivory sm:text-5xl">
                A Legacy of Trust
              </h2>
            </Reveal>
            <Reveal delay={200}>
              <p className="mt-6 max-w-lg text-[15px] leading-relaxed text-mist">
                For generations, Aurelia Jewels has brought together traditional
                craftsmanship and contemporary design to create jewelry worthy of life's
                most meaningful moments.
              </p>
            </Reveal>
            <Reveal delay={300}>
              <div className="mt-9 flex flex-wrap gap-3">
                {TRUST_BADGES.map((b) => (
                  <span key={b} className="badge-chip">
                    <span className="h-1.5 w-1.5 rotate-45 bg-gold" aria-hidden="true" />
                    {b}
                  </span>
                ))}
              </div>
            </Reveal>
            <Reveal delay={400}>
              <a
                href="#contact"
                className="mt-10 inline-block text-[11px] font-semibold uppercase tracking-[0.25em] text-champagne underline decoration-gold decoration-1 underline-offset-8 transition-colors hover:text-gold-light"
              >
                Visit Our Showroom
              </a>
            </Reveal>
          </div>

          <div>
            <Reveal variant="image" className="mb-14">
              <img
                src="/images/heritage.jpg"
                alt="Fine diamond jewelry in the Aurelia showroom"
                loading="lazy"
                className="aspect-[4/3] w-full object-cover"
              />
            </Reveal>
            <div className="grid grid-cols-2 gap-y-10">
              {STATS.map((s, i) => (
                <Stat key={s.label} stat={s} active={active} delay={i * 120} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
