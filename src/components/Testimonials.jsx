import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'
import Icon from './Icon.jsx'
import { TESTIMONIALS } from '../data/site.js'

export default function Testimonials() {
  return (
    <section className="bg-cream/60 py-24 sm:py-32">
      <div className="container-x">
        <SectionHeading
          eyebrow="Testimonials"
          title="Loved by Generations"
          description="Families across Karnataka have trusted us with their most precious moments."
        />

        <div className="mt-14 grid gap-6 md:grid-cols-3 sm:gap-8">
          {TESTIMONIALS.map((t, i) => (
            <Reveal key={t.name} delay={i * 140}>
              <figure className="flex h-full flex-col border border-line bg-white p-8 shadow-soft transition-shadow duration-500 hover:shadow-card sm:p-10">
                <span className="font-serif text-6xl leading-none text-gold/60" aria-hidden="true">
                  &ldquo;
                </span>
                <blockquote className="mt-4 flex-1 font-serif text-lg italic leading-relaxed text-ink">
                  {t.quote}
                </blockquote>
                <div className="mt-6 flex gap-1 text-gold" aria-label="5 star rating">
                  {Array.from({ length: 5 }).map((_, s) => (
                    <Icon key={s} name="star" size={13} />
                  ))}
                </div>
                <figcaption className="mt-6 border-t border-line pt-5">
                  <p className="font-serif text-xl text-charcoal">{t.name}</p>
                  <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.3em] text-stone">
                    {t.occasion}
                  </p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
