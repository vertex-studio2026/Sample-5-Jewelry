import Icon from './Icon.jsx'
import { NAV_LINKS, STORE } from '../data/site.js'
import { waGeneral, directionsUrl } from '../utils/helpers.js'

const CUSTOMER_CARE = [
  { label: 'Contact Us', href: '#contact' },
  { label: 'Book Appointment', href: '#appointment' },
  { label: 'Shipping', href: '#contact' },
  { label: 'Returns', href: '#contact' },
  { label: 'Care Guide', href: '#about' },
]

const SOCIALS = [
  { label: 'Instagram', icon: 'instagram', href: STORE.social.instagram },
  { label: 'Facebook', icon: 'facebook', href: STORE.social.facebook },
  { label: 'Pinterest', icon: 'pinterest', href: STORE.social.pinterest },
]

export default function Footer() {
  return (
    <footer className="bg-[#171410] text-mist">
      <div className="container-x pt-20">
        <div className="flex flex-col items-center border-b border-ivory/10 pb-14 text-center">
          <span className="flex h-12 w-12 items-center justify-center border border-gold/40 text-gold">
            <Icon name="diamond" size={24} />
          </span>
          <p className="mt-6 font-serif text-3xl tracking-[0.25em] text-ivory sm:text-4xl">
            {STORE.brand}
          </p>
          <p className="mt-3 font-serif text-lg italic text-champagne/80">
            {STORE.tagline}
          </p>
        </div>

        <div className="grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.3em] text-gold">
              Explore
            </h3>
            <ul className="mt-6 space-y-3.5">
              {NAV_LINKS.map((l) => (
                <li key={l.label}>
                  <a href={l.href} className="text-sm transition-colors duration-300 hover:text-gold-light">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.3em] text-gold">
              Customer Care
            </h3>
            <ul className="mt-6 space-y-3.5">
              {CUSTOMER_CARE.map((l) => (
                <li key={l.label}>
                  <a href={l.href} className="text-sm transition-colors duration-300 hover:text-gold-light">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.3em] text-gold">
              Contact
            </h3>
            <ul className="mt-6 space-y-4">
              <li>
                <a href={STORE.phoneHref} className="flex items-center gap-3 text-sm transition-colors duration-300 hover:text-gold-light">
                  <Icon name="phone" size={15} className="text-gold/70" />
                  {STORE.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={waGeneral()} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-sm transition-colors duration-300 hover:text-gold-light">
                  <Icon name="whatsapp" size={15} className="text-gold/70" />
                  WhatsApp Us
                </a>
              </li>
              <li>
                <a href={`mailto:${STORE.email}`} className="flex items-center gap-3 text-sm transition-colors duration-300 hover:text-gold-light">
                  <Icon name="mail" size={15} className="text-gold/70" />
                  {STORE.email}
                </a>
              </li>
              <li>
                <a href={directionsUrl()} target="_blank" rel="noopener noreferrer" className="flex items-start gap-3 text-sm transition-colors duration-300 hover:text-gold-light">
                  <Icon name="pin" size={15} className="mt-0.5 shrink-0 text-gold/70" />
                  {STORE.address}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.3em] text-gold">
              Follow Us
            </h3>
            <p className="mt-6 text-sm leading-relaxed">
              Behind-the-scenes craftsmanship, new arrivals and bridal stories.
            </p>
            <div className="mt-6 flex gap-3">
              {SOCIALS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="flex h-11 w-11 items-center justify-center border border-ivory/15 text-mist transition-all duration-300 hover:border-gold hover:text-gold-light"
                >
                  <Icon name={s.icon} size={17} />
                </a>
              ))}
            </div>
            <div className="mt-8 flex items-center gap-3 text-xs text-mist">
              <span className="flex h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true" />
              Showroom open today · {STORE.hours.split(': ')[1]}
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-ivory/10 py-8 text-xs text-mist/70 sm:flex-row">
          <p>© 2026 {STORE.brand}. All Rights Reserved.</p>
          <p className="font-serif italic text-champagne/60">
            Handcrafted in Bengaluru with love
          </p>
        </div>
      </div>
    </footer>
  )
}
