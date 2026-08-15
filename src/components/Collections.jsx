import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'
import Icon from './Icon.jsx'
import { COLLECTIONS } from '../data/site.js'

export default function Collections() {
  return (
    <section id="collections" className="py-24 sm:py-32">
      <div className="container-x">
        <SectionHeading
          eyebrow="Collections"
          title="Discover Your Signature"
          description="Four distinct worlds of fine jewelry, each crafted to reflect your story."
        />

        <div className="mt-14 grid gap-6 sm:gap-8 lg:grid-cols-2">
          {COLLECTIONS.map((c, i) => (
            <Reveal key={c.id} delay={i * 120} variant="image">
              <a
                href="#curated"
                className="group relative block overflow-hidden bg-charcoal"
              >
                <img
                  src={c.image}
                  alt={c.name}
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-110 sm:aspect-[16/10]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/30 to-transparent transition-opacity duration-700 group-hover:from-charcoal/95" />
                <div className="absolute inset-x-0 bottom-0 p-7 sm:p-10">
                  <p className="eyebrow opacity-90">Collection 0{i + 1}</p>
                  <h3 className="mt-2 font-serif text-3xl text-ivory transition-transform duration-700 group-hover:-translate-y-1 sm:text-4xl">
                    {c.name}
                  </h3>
                  <p className="mt-2 max-w-md text-sm leading-relaxed text-ivory/75">
                    {c.description}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.25em] text-gold-light transition-all duration-500 group-hover:gap-5">
                    Explore Collection
                    <Icon name="arrowRight" size={15} />
                  </span>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
