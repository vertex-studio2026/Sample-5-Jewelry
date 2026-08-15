import Icon from './Icon.jsx'
import { useStore } from '../context/StoreContext.jsx'
import { inr } from '../utils/helpers.js'

export default function ProductCard({ product, onOpen }) {
  const { wishlist, toggleWishlist, addToCart } = useStore()
  const wished = wishlist.includes(product.id)

  return (
    <article className="group flex flex-col bg-white shadow-soft transition-shadow duration-500 hover:shadow-card">
      <div className="relative overflow-hidden bg-cream">
        <button
          onClick={() => onOpen(product)}
          className="block w-full cursor-pointer text-left"
          aria-label={`View ${product.name}`}
        >
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className="aspect-[4/5] w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.08]"
          />
        </button>

        {product.badge && (
          <span className="absolute left-4 top-4 bg-charcoal/85 px-3 py-1.5 text-[9px] font-semibold uppercase tracking-[0.25em] text-champagne backdrop-blur-sm">
            {product.badge}
          </span>
        )}

        <button
          onClick={() => toggleWishlist(product.id)}
          aria-label={wished ? 'Remove from wishlist' : 'Add to wishlist'}
          className={`absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full backdrop-blur-md transition-all duration-300 ${
            wished
              ? 'bg-gold text-ivory'
              : 'bg-ivory/90 text-charcoal hover:bg-gold hover:text-ivory'
          }`}
        >
          <Icon name="heart" size={17} filled={wished} />
        </button>

        <button
          onClick={() => onOpen(product)}
          className="absolute inset-x-5 bottom-5 translate-y-3 border border-ivory/40 bg-charcoal/80 px-5 py-3 text-[10px] font-semibold uppercase tracking-[0.25em] text-ivory opacity-0 backdrop-blur-md transition-all duration-500 hover:border-gold hover:bg-charcoal group-hover:translate-y-0 group-hover:opacity-100"
        >
          Quick View
        </button>
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-serif text-xl text-charcoal">
            <button onClick={() => onOpen(product)} className="text-left transition-colors hover:text-gold-deep">
              {product.name}
            </button>
          </h3>
        </div>
        <p className="mt-1.5 text-[11px] uppercase tracking-[0.15em] text-stone">
          {product.metal} · {product.weight}
        </p>
        <div className="mt-4 flex items-end justify-between border-t border-line pt-4">
          <span className="font-serif text-2xl text-charcoal">{inr(product.price)}</span>
          <button
            onClick={() => addToCart(product.id)}
            className="inline-flex items-center gap-2 border border-charcoal/20 px-4 py-2.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-charcoal transition-all duration-300 hover:border-charcoal hover:bg-charcoal hover:text-ivory"
            aria-label={`Add ${product.name} to bag`}
          >
            <Icon name="bag" size={14} />
            Add to Bag
          </button>
        </div>
      </div>
    </article>
  )
}
