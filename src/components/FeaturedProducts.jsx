import { useState } from 'react'
import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'
import ProductCard from './ProductCard.jsx'
import { PRODUCTS } from '../data/site.js'

const FILTERS = ['All', 'Bridal', 'Diamond', 'Gold']

export default function FeaturedProducts({ onOpenProduct }) {
  const [filter, setFilter] = useState('All')

  const visible = FILTERS.map((f) => ({
    label: f,
    items: f === 'All' ? PRODUCTS : PRODUCTS.filter((p) => p.category === f),
  }))

  const shown = filter === 'All' ? PRODUCTS : PRODUCTS.filter((p) => p.category === filter)

  return (
    <section id="curated" className="bg-cream/60 py-24 sm:py-32">
      <div className="container-x">
        <SectionHeading
          eyebrow="The Edit"
          title="Curated for You"
          description="Signature pieces chosen by our house jewellers - each one certified, hallmarked and ready to become an heirloom."
        />

        <Reveal className="mt-10 flex flex-wrap items-center justify-center gap-3">
          {FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`border px-6 py-2.5 text-[10px] font-semibold uppercase tracking-[0.25em] transition-all duration-300 ${
                filter === f
                  ? 'border-charcoal bg-charcoal text-ivory'
                  : 'border-charcoal/15 text-stone hover:border-gold hover:text-gold-deep'
              }`}
              aria-pressed={filter === f}
            >
              {f}
              <span className="ml-2 font-normal opacity-60">
                {f === 'All' ? PRODUCTS.length : visible.find((v) => v.label === f).items.length}
              </span>
            </button>
          ))}
        </Reveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 sm:gap-8 lg:grid-cols-4">
          {shown.map((p, i) => (
            <Reveal key={p.id} delay={(i % 4) * 100}>
              <ProductCard product={p} onOpen={onOpenProduct} />
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-14 text-center">
          <a href="#appointment" className="btn-outline-dark">
            Visit the Showroom for the Full Collection
            <span aria-hidden="true">→</span>
          </a>
        </Reveal>
      </div>
    </section>
  )
}
