import { createContext, useContext, useEffect, useMemo, useRef, useState } from 'react'
import { PRODUCTS } from '../data/site.js'

const StoreContext = createContext(null)

const load = (key) => {
  try {
    return JSON.parse(localStorage.getItem(key)) || []
  } catch {
    return []
  }
}

export function StoreProvider({ children }) {
  const [cart, setCart] = useState(() => load('aurelia-cart'))
  const [wishlist, setWishlist] = useState(() => load('aurelia-wishlist'))
  const [toast, setToast] = useState(null)
  const toastTimer = useRef(null)

  useEffect(() => {
    localStorage.setItem('aurelia-cart', JSON.stringify(cart))
  }, [cart])

  useEffect(() => {
    localStorage.setItem('aurelia-wishlist', JSON.stringify(wishlist))
  }, [wishlist])

  const showToast = (msg) => {
    setToast({ id: Date.now(), msg })
    clearTimeout(toastTimer.current)
    toastTimer.current = setTimeout(() => setToast(null), 2600)
  }

  const addToCart = (id, qty = 1) => {
    setCart((prev) => {
      const found = prev.find((i) => i.id === id)
      if (found) {
        return prev.map((i) => (i.id === id ? { ...i, qty: i.qty + qty } : i))
      }
      return [...prev, { id, qty }]
    })
    const product = PRODUCTS.find((p) => p.id === id)
    showToast(`${product ? product.name : 'Item'} added to your bag`)
  }

  const updateQty = (id, qty) => {
    if (qty <= 0) {
      setCart((prev) => prev.filter((i) => i.id !== id))
      return
    }
    setCart((prev) => prev.map((i) => (i.id === id ? { ...i, qty } : i)))
  }

  const removeFromCart = (id) => setCart((prev) => prev.filter((i) => i.id !== id))

  const toggleWishlist = (id) => {
    const product = PRODUCTS.find((p) => p.id === id)
    const has = wishlist.includes(id)
    setWishlist(has ? wishlist.filter((i) => i !== id) : [...wishlist, id])
    showToast(
      has
        ? `${product ? product.name : 'Item'} removed from wishlist`
        : `${product ? product.name : 'Item'} added to wishlist`,
    )
  }

  const cartCount = useMemo(() => cart.reduce((s, i) => s + i.qty, 0), [cart])
  const cartItems = useMemo(
    () =>
      cart
        .map((i) => ({ ...i, product: PRODUCTS.find((p) => p.id === i.id) }))
        .filter((i) => i.product),
    [cart],
  )
  const cartTotal = useMemo(
    () => cartItems.reduce((s, i) => s + i.product.price * i.qty, 0),
    [cartItems],
  )
  const wishlistItems = useMemo(
    () => wishlist.map((id) => PRODUCTS.find((p) => p.id === id)).filter(Boolean),
    [wishlist],
  )

  const value = {
    cart,
    cartCount,
    cartItems,
    cartTotal,
    addToCart,
    updateQty,
    removeFromCart,
    wishlist,
    wishlistItems,
    toggleWishlist,
    toast,
  }

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}

export const useStore = () => useContext(StoreContext)
