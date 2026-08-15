import Icon from './Icon.jsx'
import { waGeneral } from '../utils/helpers.js'

export default function WhatsAppFloat() {
  return (
    <a
      href={waGeneral()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="group fixed bottom-8 right-8 z-40 hidden items-center gap-3 lg:flex"
    >
      <span className="pointer-events-none translate-x-2 bg-charcoal px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-ivory opacity-0 shadow-card transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100">
        Chat with us
      </span>
      <span className="relative flex h-14 w-14 items-center justify-center rounded-full bg-[#1DA851] text-white shadow-card transition-transform duration-300 group-hover:scale-110">
        <span className="ping-soft absolute inset-0 rounded-full bg-[#1DA851]" aria-hidden="true" />
        <Icon name="whatsapp" size={26} className="relative" />
      </span>
    </a>
  )
}
