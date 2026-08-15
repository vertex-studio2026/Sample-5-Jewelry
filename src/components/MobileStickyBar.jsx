import Icon from './Icon.jsx'
import { STORE } from '../data/site.js'
import { waGeneral, directionsUrl } from '../utils/helpers.js'

export default function MobileStickyBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-gold/30 bg-charcoal/95 text-ivory backdrop-blur-md lg:hidden">
      <div className="grid grid-cols-4">
        <a
          href={STORE.phoneHref}
          className="flex flex-col items-center gap-1.5 py-3.5 text-[9px] font-semibold uppercase tracking-[0.15em] transition-colors hover:text-gold-light"
        >
          <Icon name="phone" size={19} />
          Call
        </a>
        <a
          href={waGeneral()}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center gap-1.5 py-3.5 text-[9px] font-semibold uppercase tracking-[0.15em] transition-colors hover:text-gold-light"
        >
          <Icon name="whatsapp" size={19} />
          WhatsApp
        </a>
        <a
          href={directionsUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center gap-1.5 py-3.5 text-[9px] font-semibold uppercase tracking-[0.15em] transition-colors hover:text-gold-light"
        >
          <Icon name="pin" size={19} />
          Directions
        </a>
        <a
          href="#appointment"
          className="flex flex-col items-center gap-1.5 bg-gold py-3.5 text-[9px] font-bold uppercase tracking-[0.15em] text-ivory transition-colors hover:bg-gold-deep"
        >
          <Icon name="diamond" size={19} />
          Book Visit
        </a>
      </div>
    </div>
  )
}
