import { STORE } from '../data/site.js'

export const inr = (n) => '₹' + Number(n).toLocaleString('en-IN')

export const wa = (message) =>
  `https://wa.me/${STORE.whatsapp}?text=${encodeURIComponent(message)}`

export const waGeneral = () =>
  wa(
    `Hello ${STORE.brand}, I found your website and would like to know more about your collections.`,
  )

export const waProduct = (product) =>
  wa(
    `Hello ${STORE.brand}, I am interested in the *${product.name}* (${inr(
      product.price,
    )}). Please share more details.`,
  )

export const waCart = (items, total) => {
  const lines = items
    .map((i) => `• ${i.product.name} x${i.qty} - ${inr(i.product.price)}`)
    .join('\n')
  return wa(
    `Hello ${STORE.brand}, I would like to complete my order:\n\n${lines}\n\nTotal: *${inr(
      total,
    )}*\n\nPlease guide me with the next steps.`,
  )
}

export const directionsUrl = () =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    STORE.mapsQuery,
  )}`
