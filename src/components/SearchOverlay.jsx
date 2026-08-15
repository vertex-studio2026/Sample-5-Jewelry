import { useEffect, useMemo, useRef, useState } from 'react'
import Icon from './Icon.jsx'
import { PRODUCTS } from '../data/site.js'
import { inr } from '../utils/helpers.js'

export default function SearchOverlay({ open, onClose, onSelect }) {
  const [query, setQuery] = useState('')
  const inputRef = useRef(null)

  useEffect(() => {
    if (open) {
      setQuery('')
      setTimeout(() => inputRef.current?.focus(), 120)
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return []
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.metal.toLowerCase().includes(q),
    ).slice(0, 6)
  }, [query])

  if (!open) return null

  return (
    <div className="fixed inset-0 z-[70]">
      <div className="fade-in absolute inset-0 bg-charcoal/70 backdrop-blur-sm" onClick={onClose} />
      <div className="pop-in relative mx-auto mt-24 w-[92%] max-w-2xl bg-ivory shadow-card sm:mt-32">
        <div className="flex items-center gap-4 border-b border-line px-6 py-5">
          <Icon name="search" size={20} className="shrink-0 text-gold" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search necklaces, rings, jhumkas..."
            className="w-full bg-transparent font-serif text-xl text-ink outline-none placeholder:text-stone/50"
            aria-label="Search products"
          />
          <button className="icon-btn shrink-0" onClick={onClose} aria-label="Close search">
            <Icon name="close" size={20} />
          </button>
        </div>
        <div className="max-h-[50vh] overflow-y-auto">
          {query.trim() && results.length === 0 && (
            <p className="px-6 py-10 text-center text-sm text-stone">
              No pieces found. Visit our showroom for the full collection.
            </p>
          )}
          {results.map((p) => (
            <button
              key={p.id}
              onClick={() => {
                onClose()
                onSelect(p)
              }}
              className="flex w-full items-center gap-5 border-b border-line/70 px-6 py-4 text-left transition-colors duration-300 hover:bg-cream"
            >
              <img
                src={p.image}
                alt={p.name}
                className="h-16 w-16 shrink-0 object-cover"
                loading="lazy"
              />
              <span className="min-w-0">
                <span className="block font-serif text-lg text-charcoal">{p.name}</span>
                <span className="mt-0.5 block text-[11px] uppercase tracking-[0.2em] text-stone">
                  {p.category} · {p.metal}
                </span>
              </span>
              <span className="ml-auto font-serif text-lg text-gold-deep">{inr(p.price)}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
