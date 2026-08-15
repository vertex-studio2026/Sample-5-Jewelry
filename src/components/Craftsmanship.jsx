import Reveal from './Reveal.jsx'
import { CRAFTSMANSHIP_FEATURES } from '../data/site.js'

export default function Craftsmanship() {
  return (
    <section className="py-24 sm:py-32">
      <div className="container-x">
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <div className="relative">
            <Reveal variant="image">
              <img
                src="/images/craft-main.jpg"
                alt="Master artisan handcrafting fine gold jewelry"
                loading="lazy"
                className="aspect-[4/5] w-full object-cover"
              />
            </Reveal>
            <Reveal variant="image" delay={200} className="absolute -bottom-10 -right-4 hidden w-2/5 sm:block lg:-right-10">
              <img
                src="/images/craft-detail.jpg"
                alt="Close-up of intricate jewelry craftsmanship"
                loading="lazy"
                className="aspect-square w-full border-8 border-ivory object-cover shadow-card"
              />
            </Reveal>
          </div>

          <div>
            <Reveal className="flex items-center gap-4">
              <span className="h-px w-10 bg-gold/70" />
              <span className="eyebrow">Our Craft</span>
            </Reveal>
            <Reveal delay={100}>
              <h2 className="mt-5 font-serif text-4xl leading-[1.12] text-charcoal sm:text-5xl">
                Where Art Meets Craft
              </h2>
            </Reveal>
            <Reveal delay={200}>
              <p className="mt-6 max-w-lg text-[15px] leading-relaxed text-stone">
                Behind every Aurelia creation stands a master artisan - a custodian of
                techniques passed down through generations, who shapes precious metal
                into moments your family will treasure for a lifetime.
              </p>
            </Reveal>

            <div className="mt-10 space-y-8">
              {CRAFTSMANSHIP_FEATURES.map((f, i) => (
                <Reveal key={f.title} delay={i * 140}>
                  <div className="group flex gap-6 border-t border-line pt-7">
                    <span className="font-serif text-2xl italic text-gold transition-colors duration-500 group-hover:text-gold-deep">
                      0{i + 1}
                    </span>
                    <div>
                      <h3 className="font-serif text-2xl text-charcoal">{f.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-stone">
                        {f.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
