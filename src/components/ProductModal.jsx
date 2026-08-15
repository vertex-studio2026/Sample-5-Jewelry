import { useEffect, useState } from 'react'
import Icon from './Icon.jsx'
import { useStore } from '../context/StoreContext.jsx'
import { inr, waProduct } from '../utils/helpers.js'

function Spec({ label, value }) {
  return (
    <div className="flex items-baseline justify-between gap-6 border-b border-line py-3">
      <span className="shrink-0 text-[10px] font-semibold uppercase tracking-[0.25em] text-stone">
        {label}
      </span>
      <span className="text-right text-sm text-charcoal">{value}</span>
    </div>
  )
}

export default function ProductModal({ product, onClose }) {
  const { addToCart, wishlist, toggleWishlist } = useStore()
  const [active, setActive] = useState(0)

  useEffect(() => {
    setActive(0)
  }, [product])

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [onClose])

  if (!product) return null

  const wished = wishlist.includes(product.id)
  const specs = [
    { label: 'Metal', value: product.metal },
    { label: 'Weight', value: product.weight },
    { label: 'Stones', value: product.stones },
    { label: 'Certification', value: product.certification },
    { label: 'SKU', value: product.id.toUpperCase() },
  ]

  return (
    <div
      className="fixed inset-0 z-[80] overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label={product.name}
    >
      <div className="fade-in fixed inset-0 bg-charcoal/80 backdrop-blur-sm" onClick={onClose} />
      <div className="relative mx-auto my-8 w-[94%] max-w-5xl bg-ivory shadow-card sm:my-16">
        <button
          onClick={onClose}
          className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center bg-charcoal/80 text-ivory transition-colors hover:bg-gold"
          aria-label="Close product view"
        >
          <Icon name="close" size={18} />
        </button>

        <div className="grid md:grid-cols-2">
          <div className="relative bg-cream">
            <div className="sticky top-0">
              <img
                src={product.images[active]}
                alt={product.name}
                className="aspect-square w-full object-cover"
              />
              {product.badge && (
                <span className="absolute left-4 top-4 bg-charcoal/85 px-3 py-1.5 text-[9px] font-semibold uppercase tracking-[0.25em] text-champagne">
                  {product.badge}
                </span>
              )}
            </div>
            <div className="flex gap-2 p-4">
              {product.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setActive(i)}
                  aria-label={`View image ${i + 1}`}
                  className={`h-16 w-16 overflow-hidden border transition-colors duration-300 ${
                    active === i ? 'border-gold' : 'border-transparent opacity-60 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt="" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          <div className="p-7 sm:p-12">
            <p className="eyebrow">{product.category} Collection</p>
            <h2 className="mt-3 font-serif text-4xl text-charcoal">{product.name}</h2>
            <p className="mt-3 font-serif text-3xl text-gold-deep">{inr(product.price)}</p>
            <p className="mt-2 text-[11px] uppercase tracking-[0.2em] text-stone">
              Price inclusive of making charges · GST extra
            </p>

            <p className="mt-7 text-sm leading-relaxed text-stone">{product.description}</p>

            <div className="mt-8">
              {specs.map((s) => (
                <Spec key={s.label} {...s} />
              ))}
            </div>

            <p className="mt-6 flex items-center gap-3 border border-gold/30 bg-cream/70 px-4 py-3 text-xs leading-relaxed text-stone">
              <Icon name="check" size={14} className="shrink-0 text-gold-deep" />
              Authenticity assured. {product.certification} - certificate shown at purchase.
            </p>

            <div className="mt-8 flex flex-col gap-3">
              <div className="flex gap-3">
                <button onClick={() => addToCart(product.id)} className="btn-primary flex-1">
                  <Icon name="bag" size={16} />
                  Add to Bag
                </button>
                <button
                  onClick={() => toggleWishlist(product.id)}
                  className={`flex h-[52px] w-[52px] shrink-0 items-center justify-center border transition-all duration-300 ${
                    wished
                      ? 'border-gold bg-gold text-ivory'
                      : 'border-charcoal/25 text-charcoal hover:border-gold hover:text-gold-deep'
                  }`}
                  aria-label={wished ? 'Remove from wishlist' : 'Add to wishlist'}
                >
                  <Icon name="heart" size={19} filled={wished} />
                </button>
              </div>
              <a
                href={waProduct(product)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline-dark w-full"
              >
                <Icon name="whatsapp" size={16} />
                Enquire on WhatsApp
              </a>
            </div>

            <p className="mt-6 text-center text-[11px] leading-relaxed text-stone">
              Prefer to see it in person?{' '}
              <a href="#appointment" onClick={onClose} className="font-semibold text-gold-deep underline decoration-gold underline-offset-4">
                Book a showroom visit
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
