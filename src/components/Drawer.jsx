import { useEffect, useState } from 'react'
import Icon from './Icon.jsx'
import { useStore } from '../context/StoreContext.jsx'
import { inr, waCart, waProduct } from '../utils/helpers.js'

function CartView({ onClose, onViewProduct }) {
  const { cartItems, cartTotal, updateQty, removeFromCart } = useStore()

  return (
    <>
      <div className="flex items-center justify-between border-b border-line px-6 py-5">
        <h2 className="font-serif text-2xl text-charcoal">Your Bag</h2>
        <button className="icon-btn" onClick={onClose} aria-label="Close bag">
          <Icon name="close" size={20} />
        </button>
      </div>

      {cartItems.length === 0 ? (
        <div className="flex flex-col items-center px-8 py-20 text-center">
          <span className="flex h-16 w-16 items-center justify-center rounded-full border border-line text-stone">
            <Icon name="bag" size={24} />
          </span>
          <p className="mt-6 font-serif text-xl text-charcoal">Your bag is empty</p>
          <p className="mt-2 text-sm text-stone">
            Discover pieces worthy of becoming heirlooms.
          </p>
          <button onClick={onClose} className="btn-primary mt-8">
            Explore Collection
          </button>
        </div>
      ) : (
        <div className="flex h-full flex-col">
          <div className="flex-1 overflow-y-auto px-6">
            {cartItems.map((i) => (
              <div key={i.id} className="flex gap-5 border-b border-line py-6">
                <button onClick={() => { onClose(); onViewProduct(i.product) }} className="h-24 w-24 shrink-0 overflow-hidden bg-cream">
                  <img src={i.product.image} alt={i.product.name} className="h-full w-full object-cover" />
                </button>
                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-3">
                    <button
                      onClick={() => { onClose(); onViewProduct(i.product) }}
                      className="text-left font-serif text-lg text-charcoal transition-colors hover:text-gold-deep"
                    >
                      {i.product.name}
                    </button>
                    <button
                      onClick={() => removeFromCart(i.id)}
                      className="text-stone transition-colors hover:text-red-700"
                      aria-label={`Remove ${i.product.name}`}
                    >
                      <Icon name="close" size={16} />
                    </button>
                  </div>
                  <p className="mt-0.5 text-[10px] uppercase tracking-[0.2em] text-stone">
                    {i.product.metal}
                  </p>
                  <div className="mt-3 flex items-center justify-between">
                    <div className="flex items-center border border-line">
                      <button
                        onClick={() => updateQty(i.id, i.qty - 1)}
                        className="flex h-8 w-8 items-center justify-center text-stone transition-colors hover:text-charcoal"
                        aria-label="Decrease quantity"
                      >
                        <Icon name="minus" size={13} />
                      </button>
                      <span className="w-8 text-center text-sm">{i.qty}</span>
                      <button
                        onClick={() => updateQty(i.id, i.qty + 1)}
                        className="flex h-8 w-8 items-center justify-center text-stone transition-colors hover:text-charcoal"
                        aria-label="Increase quantity"
                      >
                        <Icon name="plus" size={13} />
                      </button>
                    </div>
                    <span className="font-serif text-lg text-charcoal">
                      {inr(i.product.price * i.qty)}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="border-t border-line bg-cream/60 px-6 py-6">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-semibold uppercase tracking-[0.25em] text-stone">
                Subtotal
              </span>
              <span className="font-serif text-2xl text-charcoal">{inr(cartTotal)}</span>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-stone">
              Final price confirmed at the showroom with certification and hallmark
              documents.
            </p>
            <a
              href={waCart(cartItems, cartTotal)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold mt-5 w-full bg-[#1DA851] hover:bg-[#178d44]"
            >
              <Icon name="whatsapp" size={17} />
              Checkout on WhatsApp
            </a>
            <button onClick={onClose} className="btn-outline-dark mt-3 w-full">
              Continue Shopping
            </button>
          </div>
        </div>
      )}
    </>
  )
}

function WishlistView({ onClose, onViewProduct }) {
  const { wishlistItems, toggleWishlist, addToCart } = useStore()

  return (
    <>
      <div className="flex items-center justify-between border-b border-line px-6 py-5">
        <h2 className="font-serif text-2xl text-charcoal">Your Wishlist</h2>
        <button className="icon-btn" onClick={onClose} aria-label="Close wishlist">
          <Icon name="close" size={20} />
        </button>
      </div>

      {wishlistItems.length === 0 ? (
        <div className="flex flex-col items-center px-8 py-20 text-center">
          <span className="flex h-16 w-16 items-center justify-center rounded-full border border-line text-stone">
            <Icon name="heart" size={24} />
          </span>
          <p className="mt-6 font-serif text-xl text-charcoal">Nothing saved yet</p>
          <p className="mt-2 text-sm text-stone">
            Tap the heart on any piece to keep it here.
          </p>
          <button onClick={onClose} className="btn-primary mt-8">
            Discover Pieces
          </button>
        </div>
      ) : (
        <div className="overflow-y-auto px-6">
          {wishlistItems.map((p) => (
            <div key={p.id} className="flex gap-5 border-b border-line py-6">
              <button onClick={() => { onClose(); onViewProduct(p) }} className="h-24 w-24 shrink-0 overflow-hidden bg-cream">
                <img src={p.image} alt={p.name} className="h-full w-full object-cover" />
              </button>
              <div className="min-w-0 flex-1">
                <div className="flex items-start justify-between gap-3">
                  <button
                    onClick={() => { onClose(); onViewProduct(p) }}
                    className="text-left font-serif text-lg text-charcoal transition-colors hover:text-gold-deep"
                  >
                    {p.name}
                  </button>
                  <button
                    onClick={() => toggleWishlist(p.id)}
                    className="text-gold transition-colors hover:text-gold-deep"
                    aria-label={`Remove ${p.name} from wishlist`}
                  >
                    <Icon name="heart" size={17} filled />
                  </button>
                </div>
                <p className="mt-1 font-serif text-lg text-gold-deep">{inr(p.price)}</p>
                <div className="mt-3 flex gap-2">
                  <button
                    onClick={() => addToCart(p.id)}
                    className="flex-1 border border-charcoal/20 px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.15em] text-charcoal transition-all hover:bg-charcoal hover:text-ivory"
                  >
                    Add to Bag
                  </button>
                  <a
                    href={waProduct(p)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 border border-charcoal/20 px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.15em] text-charcoal transition-all hover:bg-[#1DA851] hover:text-ivory"
                  >
                    <Icon name="whatsapp" size={13} />
                    Enquire
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </>
  )
}

export default function Drawer({ type, open, onClose, onViewProduct }) {
  const [rendered, setRendered] = useState(false)

  useEffect(() => {
    if (open) {
      setRendered(true)
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
      const t = setTimeout(() => setRendered(false), 600)
      return () => clearTimeout(t)
    }
  }, [open])

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  if (!rendered) return null

  return (
    <div className="fixed inset-0 z-[75]">
      <div
        className={`absolute inset-0 bg-charcoal/60 backdrop-blur-sm transition-opacity duration-500 ${
          open ? 'opacity-100' : 'opacity-0'
        }`}
        onClick={onClose}
      />
      <aside
        className={`drawer-panel absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-ivory shadow-card ${
          open ? 'drawer-open' : 'drawer-closed'
        }`}
        aria-label={type === 'cart' ? 'Shopping bag' : 'Wishlist'}
      >
        {type === 'cart' ? (
          <CartView onClose={onClose} onViewProduct={onViewProduct} />
        ) : (
          <WishlistView onClose={onClose} onViewProduct={onViewProduct} />
        )}
      </aside>
    </div>
  )
}
