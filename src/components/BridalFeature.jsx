import Reveal from './Reveal.jsx'
import Icon from './Icon.jsx'

export default function BridalFeature() {
  return (
    <section
      id="bridal"
      className="relative flex min-h-[85vh] items-center overflow-hidden py-28 lg:bg-fixed"
      style={{
        backgroundImage: "url('/images/bridal-bg.jpg')",
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div className="absolute inset-0 bg-charcoal/75" />
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-transparent to-charcoal/60" />

      <div className="container-x relative z-10">
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <Reveal className="flex items-center gap-4">
            <span className="h-px w-10 bg-gold" />
            <span className="eyebrow">The Bridal Edit</span>
            <span className="h-px w-10 bg-gold" />
          </Reveal>
          <Reveal delay={120}>
            <h2 className="mt-6 font-serif text-4xl leading-[1.15] text-ivory sm:text-6xl">
              For the Bride Who Deserves{' '}
              <em className="italic text-champagne">the Extraordinary</em>
            </h2>
          </Reveal>
          <Reveal delay={240}>
            <p className="mt-7 max-w-xl text-[15px] leading-relaxed text-ivory/80">
              From your first celebration to the moment you walk down the aisle,
              discover jewelry designed to become part of your family's story.
            </p>
          </Reveal>
          <Reveal delay={360}>
            <div className="mt-10 flex flex-col items-center gap-6 sm:flex-row">
              <a href="#curated" className="btn-gold">
                Explore Bridal Collection
                <Icon name="arrowRight" size={16} />
              </a>
              <a
                href="#appointment"
                className="text-[11px] font-semibold uppercase tracking-[0.25em] text-ivory/80 underline decoration-gold decoration-1 underline-offset-8 transition-colors hover:text-gold-light"
              >
                Book a Private Bridal Preview
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
