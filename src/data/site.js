// ============================================================
// AURELIA JEWELS - STORE CONFIG
// This single file controls the entire website content.
// To rebrand for a real jewelry shop, edit the values below:
// brand name, phone, WhatsApp number, address, hours, social
// links, products, collections and testimonials.
// Images live in /public/images - replace the files there and
// update the paths below, or re-run scripts/fetch-images.ps1.
// ============================================================

export const STORE = {
  brand: 'AURELIA JEWELS',
  tagline: 'Timeless Elegance. Crafted for Generations.',
  established: 'Est. 1998',
  phoneDisplay: '+91 98765 43210',
  phoneHref: 'tel:+919876543210',
  whatsapp: '919876543210',
  email: 'hello@aureliajewels.in',
  address: '12 Residency Road, Bengaluru, Karnataka 560025',
  addressShort: '12 Residency Road, Bengaluru',
  mapsQuery: '12 Residency Road, Bengaluru',
  mapsEmbed:
    'https://www.google.com/maps?q=12%20Residency%20Road%2C%20Bengaluru&output=embed',
  hours: 'Mon - Sun: 10:30 AM - 8:30 PM',
  social: {
    instagram: 'https://instagram.com/aureliajewels',
    facebook: 'https://facebook.com/aureliajewels',
    pinterest: 'https://pinterest.com/aureliajewels',
  },
}

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Collections', href: '#collections' },
  { label: 'Bridal', href: '#bridal' },
  { label: 'Gold', href: '#curated' },
  { label: 'Diamond', href: '#curated' },
  { label: 'About Us', href: '#about' },
  { label: 'Contact', href: '#contact' },
]

export const COLLECTIONS = [
  {
    id: 'bridal',
    name: 'Bridal Collection',
    description:
      'Traditional Indian bridal necklaces, earrings, bangles and statement pieces.',
    image: '/images/collection-bridal.jpg',
  },
  {
    id: 'diamond',
    name: 'Diamond Collection',
    description: 'Elegant diamond rings, necklaces and earrings.',
    image: '/images/collection-diamond.jpg',
  },
  {
    id: 'gold',
    name: 'Gold Collection',
    description: 'Contemporary and traditional 22K gold jewelry.',
    image: '/images/collection-gold.jpg',
  },
  {
    id: 'everyday',
    name: 'Everyday Luxury',
    description: 'Minimal, elegant jewelry designed for everyday wear.',
    image: '/images/collection-everyday.jpg',
  },
]

export const PRODUCTS = [
  {
    id: 'royal-heritage-necklace',
    name: 'Royal Heritage Necklace',
    category: 'Bridal',
    price: 285000,
    badge: 'Bestseller',
    metal: '22K Yellow Gold',
    weight: '38.4 g',
    stones: 'Natural Rubies & Emeralds',
    certification: 'BIS Hallmarked',
    description:
      'A regal statement necklace handcrafted in 22K gold, set with natural rubies and emeralds in a temple-inspired design. A timeless heirloom for the modern Indian bride.',
    image: '/images/product-royal-necklace.jpg',
    images: [
      '/images/product-royal-necklace.jpg',
      '/images/product-royal-necklace-2.jpg',
      '/images/studio-macro.jpg',
      '/images/studio-packaging.jpg',
    ],
  },
  {
    id: 'solitaire-grace-ring',
    name: 'Solitaire Grace Ring',
    category: 'Diamond',
    price: 145000,
    badge: 'Exclusive',
    metal: '18K White Gold',
    weight: '4.2 g',
    stones: '1.20 ct Solitaire, VS1, G Colour',
    certification: 'IGI Certified',
    description:
      'A perfectly proportioned round solitaire set in 18K white gold. Quiet, radiant and made to mark the most important yes of your life.',
    image: '/images/product-solitaire-ring.jpg',
    images: [
      '/images/product-solitaire-ring.jpg',
      '/images/product-solitaire-ring-2.jpg',
      '/images/studio-macro.jpg',
      '/images/studio-packaging.jpg',
    ],
  },
  {
    id: 'maharani-jhumka',
    name: 'Maharani Jhumka',
    category: 'Bridal',
    price: 85000,
    badge: null,
    metal: '22K Yellow Gold',
    weight: '24.6 g',
    stones: 'Pearl Drops',
    certification: 'BIS Hallmarked',
    description:
      'Classic temple jhumkas with cascading pearl drops, finished by hand in our Bengaluru atelier. Made to sway beautifully at every celebration.',
    image: '/images/product-jhumka.jpg',
    images: [
      '/images/product-jhumka.jpg',
      '/images/product-jhumka-2.jpg',
      '/images/studio-macro.jpg',
      '/images/studio-packaging.jpg',
    ],
  },
  {
    id: 'eternal-diamond-pendant',
    name: 'Eternal Diamond Pendant',
    category: 'Diamond',
    price: 125000,
    badge: 'New',
    metal: '18K Rose Gold',
    weight: '5.8 g',
    stones: '0.90 ct Diamonds, VS-SI',
    certification: 'IGI Certified',
    description:
      'A delicate halo of certified diamonds suspended in rose gold. Effortless elegance for the woman who wears her light softly.',
    image: '/images/product-pendant.jpg',
    images: [
      '/images/product-pendant.jpg',
      '/images/product-pendant-2.jpg',
      '/images/studio-macro.jpg',
      '/images/studio-packaging.jpg',
    ],
  },
  {
    id: 'heritage-gold-bangles',
    name: 'Heritage Gold Bangles',
    category: 'Gold',
    price: 195000,
    badge: 'Bestseller',
    metal: '22K Yellow Gold',
    weight: '52.3 g',
    stones: '-',
    certification: 'BIS Hallmarked',
    description:
      'A pair of solid 22K gold bangles with hand-engraved traditional motifs. Weight you can trust, craftsmanship you can pass on.',
    image: '/images/product-bangles.jpg',
    images: [
      '/images/product-bangles.jpg',
      '/images/product-bangles-2.jpg',
      '/images/studio-macro.jpg',
      '/images/studio-packaging.jpg',
    ],
  },
  {
    id: 'celestial-diamond-earrings',
    name: 'Celestial Diamond Earrings',
    category: 'Diamond',
    price: 175000,
    badge: null,
    metal: '18K White Gold',
    weight: '6.1 g',
    stones: '1.50 ct Diamonds, VS',
    certification: 'IGI Certified',
    description:
      'Sculpted diamond drops that catch the light from every angle. An heirloom in the making for nights you will remember forever.',
    image: '/images/product-celestial-earrings.jpg',
    images: [
      '/images/product-celestial-earrings.jpg',
      '/images/product-celestial-earrings-2.jpg',
      '/images/studio-macro.jpg',
      '/images/studio-packaging.jpg',
    ],
  },
  {
    id: 'nizam-gold-chain',
    name: 'Nizam Gold Chain',
    category: 'Gold',
    price: 240000,
    badge: 'Exclusive',
    metal: '22K Yellow Gold',
    weight: '34.2 g',
    stones: '-',
    certification: 'BIS Hallmarked',
    description:
      'A finely woven 22K gold chain inspired by royal Nizam craftsmanship. Substantial in presence, effortless in wear.',
    image: '/images/product-nizam-chain.jpg',
    images: [
      '/images/product-nizam-chain.jpg',
      '/images/product-nizam-chain-2.jpg',
      '/images/studio-macro.jpg',
      '/images/studio-packaging.jpg',
    ],
  },
  {
    id: 'legacy-gold-kada',
    name: 'Legacy Gold Kada',
    category: 'Gold',
    price: 165000,
    badge: null,
    metal: '22K Yellow Gold',
    weight: '41.8 g',
    stones: 'Hand-Carved Motifs',
    certification: 'BIS Hallmarked',
    description:
      'A solid gold kada with hand-carved heirloom motifs. Bold, grounded and unmistakably ours.',
    image: '/images/product-kada.jpg',
    images: [
      '/images/product-kada.jpg',
      '/images/product-kada-2.jpg',
      '/images/studio-macro.jpg',
      '/images/studio-packaging.jpg',
    ],
  },
]

export const CRAFTSMANSHIP_FEATURES = [
  {
    title: 'Master Craftsmanship',
    description:
      'Every piece is shaped by skilled artisans who have perfected their craft over generations.',
  },
  {
    title: 'Exceptional Materials',
    description:
      'We carefully select premium gold, diamonds and gemstones for every creation.',
  },
  {
    title: 'Made for Generations',
    description:
      "Jewelry designed not only for today, but to become part of your family's story.",
  },
]

export const STATS = [
  { value: 25, suffix: '+', label: 'Years of Craftsmanship' },
  { value: 5000, suffix: '+', label: 'Happy Families' },
  { value: 10000, suffix: '+', label: 'Jewelry Creations' },
  { value: 100, suffix: '%', label: 'Certified Jewelry' },
]

export const TRUST_BADGES = [
  'BIS Hallmarked',
  'IGI Certified Diamonds',
  'Lifetime Care Promise',
  'Transparent Pricing',
]

export const TESTIMONIALS = [
  {
    quote:
      'From choosing my engagement ring to my bridal jewellery, the entire experience was exceptional. The craftsmanship was absolutely beautiful - every piece felt like it was made just for me.',
    name: 'Ananya Mehta',
    occasion: 'Bridal Jewellery, 2025',
  },
  {
    quote:
      'We walked in unsure, and walked out with heirlooms. The family patiently helped us design a custom necklace that now tells our story. Truly world-class service.',
    name: 'Rohan & Priya Sharma',
    occasion: 'Custom Wedding Collection',
  },
  {
    quote:
      'Transparent pricing, certified gold, and honest advice made me feel completely at ease. Three generations of my family now shop at Aurelia - that trust is earned.',
    name: 'Meera Krishnan',
    occasion: 'Family Jewellery & Gold Investment',
  },
]

export const APPOINTMENT_INTERESTS = [
  'Bridal Collection',
  'Diamond Rings',
  '22K Gold',
  'Everyday Luxury',
  'Custom Design',
  'Gold Investment',
]
