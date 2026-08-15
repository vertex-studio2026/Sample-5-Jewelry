import Icon from './Icon.jsx'
import { STORE } from '../data/site.js'

export default function Hero() {
  return (
    <section id="home" className="relative flex min-h-screen items-end overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="/images/hero.jpg"
          alt="Luxurious Indian bridal gold and diamond jewelry collection"
          className="kenburns h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal/85 via-charcoal/55 to-charcoal/15" />
        <div className="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-charcoal/90 to-transparent" />
      </div>

      <div className="container-x relative z-10 w-full pb-32 pt-40 sm:pb-40">
        <p
          className="rise flex items-center gap-4 text-[11px] font-medium uppercase tracking-[0.4em] text-champagne"
          style={{ animationDelay: '0.15s' }}
        >
          <span className="h-px w-10 bg-gold" />
          {STORE.brand} · {STORE.established}
        </p>

        <h1
          className="rise mt-6 font-serif text-5xl leading-[1.05] text-ivory sm:text-7xl lg:text-[86px]"
          style={{ animationDelay: '0.35s' }}
        >
          Timeless
          <br />
          Elegance
        </h1>

        <p
          className="rise mt-5 font-serif text-2xl italic text-champagne sm:text-3xl"
          style={{ animationDelay: '0.55s' }}
        >
          Jewelry Crafted to Become Your Legacy
        </p>

        <p
          className="rise mt-6 max-w-xl text-[15px] leading-relaxed text-ivory/80"
          style={{ animationDelay: '0.7s' }}
        >
          Discover exquisite handcrafted jewelry created with exceptional craftsmanship,
          precious materials, and timeless design.
        </p>

        <div
          className="rise mt-10 flex flex-col gap-4 sm:flex-row"
          style={{ animationDelay: '0.85s' }}
        >
          <a href="#collections" className="btn-gold">
            Explore Collection
            <Icon name="arrowRight" size={16} />
          </a>
          <a href="#appointment" className="btn-outline-light">
            Book a Private Consultation
          </a>
        </div>
      </div>

      <a
        href="#collections"
        className="rise absolute bottom-8 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-3 text-ivory/70 transition-colors hover:text-ivory sm:flex"
        style={{ animationDelay: '1.2s' }}
        aria-label="Scroll to collections"
      >
        <span className="text-[10px] uppercase tracking-[0.35em]">Scroll</span>
        <span className="relative block h-14 w-px bg-ivory/30">
          <span className="scroll-cue-dot absolute left-1/2 top-0 h-3 w-px -translate-x-1/2 bg-gold" />
        </span>
      </a>
    </section>
  )
}
