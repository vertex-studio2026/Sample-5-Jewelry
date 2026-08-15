import Reveal from './Reveal.jsx'
import Icon from './Icon.jsx'
import { STORE } from '../data/site.js'
import { waGeneral, directionsUrl } from '../utils/helpers.js'

function InfoRow({ icon, label, children }) {
  return (
    <div className="flex items-start gap-5">
      <span className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center border border-gold/40 text-gold">
        <Icon name={icon} size={18} />
      </span>
      <div>
        <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-stone">{label}</p>
        <div className="mt-1 text-[15px] leading-relaxed text-charcoal">{children}</div>
      </div>
    </div>
  )
}

export default function StoreExperience() {
  return (
    <section id="contact" className="py-24 sm:py-32">
      <div className="container-x">
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <Reveal variant="image" className="relative">
            <img
              src="/images/showroom.jpg"
              alt="The Aurelia Jewels luxury showroom interior"
              loading="lazy"
              className="aspect-[4/5] w-full object-cover"
            />
            <div className="absolute -bottom-8 -right-4 hidden bg-charcoal p-7 text-ivory shadow-card sm:block lg:-right-10">
              <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-gold">
                Visit Us
              </p>
              <p className="mt-2 font-serif text-2xl">{STORE.addressShort}</p>
              <p className="mt-1 text-sm text-mist">{STORE.hours}</p>
            </div>
          </Reveal>

          <div>
            <Reveal className="flex items-center gap-4">
              <span className="h-px w-10 bg-gold/70" />
              <span className="eyebrow">The Showroom</span>
            </Reveal>
            <Reveal delay={100}>
              <h2 className="mt-5 font-serif text-4xl leading-[1.12] text-charcoal sm:text-5xl">
                Experience It In Person
              </h2>
            </Reveal>
            <Reveal delay={200}>
              <p className="mt-6 max-w-lg text-[15px] leading-relaxed text-stone">
                Visit our Bengaluru showroom for personalized consultations. Try on the
                pieces, speak with our master craftsmen, and discover jewelry that
                feels made for you.
              </p>
            </Reveal>

            <div className="mt-10 space-y-7">
              <Reveal delay={250}>
                <InfoRow icon="pin" label="Showroom">
                  {STORE.address}
                </InfoRow>
              </Reveal>
              <Reveal delay={320}>
                <InfoRow icon="clock" label="Opening Hours">{STORE.hours}</InfoRow>
              </Reveal>
              <Reveal delay={390}>
                <InfoRow icon="phone" label="Phone">
                  <a href={STORE.phoneHref} className="transition-colors hover:text-gold-deep">
                    {STORE.phoneDisplay}
                  </a>
                </InfoRow>
              </Reveal>
              <Reveal delay={460}>
                <InfoRow icon="mail" label="Email">
                  <a href={`mailto:${STORE.email}`} className="transition-colors hover:text-gold-deep">
                    {STORE.email}
                  </a>
                </InfoRow>
              </Reveal>
            </div>

            <Reveal delay={530}>
              <div className="mt-10 flex flex-wrap gap-4">
                <a
                  href={waGeneral()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gold bg-[#1DA851] !border-0 hover:bg-[#178d44]"
                >
                  <Icon name="whatsapp" size={17} />
                  Chat on WhatsApp
                </a>
                <a href={STORE.phoneHref} className="btn-outline-dark">
                  <Icon name="phone" size={15} />
                  Call Now
                </a>
                <a href={directionsUrl()} target="_blank" rel="noopener noreferrer" className="btn-outline-dark">
                  <Icon name="pin" size={15} />
                  Get Directions
                </a>
              </div>
            </Reveal>
          </div>
        </div>

        <Reveal delay={200} className="mt-20 overflow-hidden border border-line shadow-soft">
          <iframe
            title={`Map showing the location of ${STORE.brand}`}
            src={STORE.mapsEmbed}
            className="h-[380px] w-full border-0 grayscale-[35%] contrast-[1.05]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </Reveal>
      </div>
    </section>
  )
}
