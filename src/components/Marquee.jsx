const ITEMS = [
  'Handcrafted in Bengaluru',
  'BIS Hallmarked 22K Gold',
  'IGI Certified Diamonds',
  'Master Artisans',
  'Trusted Since 1998',
]

export default function Marquee() {
  const row = [...ITEMS, ...ITEMS]
  return (
    <div className="overflow-hidden border-y border-gold/25 bg-charcoal py-4">
      <div className="marquee-track flex w-max items-center">
        {row.map((item, i) => (
          <span key={i} className="flex items-center">
            <span className="whitespace-nowrap px-6 font-serif text-lg italic text-champagne/90">
              {item}
            </span>
            <span className="text-sm text-gold">✦</span>
          </span>
        ))}
      </div>
    </div>
  )
}
