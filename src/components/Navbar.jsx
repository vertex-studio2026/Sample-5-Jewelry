import { useEffect, useState } from 'react'
import Icon from './Icon.jsx'
import { NAV_LINKS, STORE } from '../data/site.js'
import { useStore } from '../context/StoreContext.jsx'

export default function Navbar({
  onOpenSearch,
  onOpenWishlist,
  onOpenCart,
}) {
  const { cartCount, wishlist } = useStore()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  const solid = scrolled || menuOpen

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          solid
            ? 'bg-ivory/95 text-charcoal shadow-soft backdrop-blur-md'
            : 'bg-transparent text-ivory'
        }`}
      >
        <div className="container-x">
          <div
            className={`flex h-[76px] items-center justify-between transition-colors duration-500 ${
              solid ? 'border-b border-line' : 'border-b border-ivory/15'
            }`}
          >
            <a href="#home" className="flex items-center gap-3" aria-label={`${STORE.brand} home`}>
              <Icon name="diamond" size={22} className="text-gold" />
              <span className="font-serif text-[22px] tracking-[0.22em]">
                {STORE.brand}
              </span>
            </a>

            <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="group relative text-[11px] font-medium uppercase tracking-[0.2em] transition-colors duration-300 hover:text-gold"
                >
                  {link.label}
                  <span className="absolute -bottom-1.5 left-0 h-px w-0 bg-gold transition-all duration-500 group-hover:w-full" />
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-1 sm:gap-2">
              <button
                className="icon-btn"
                onClick={onOpenSearch}
                aria-label="Search products"
              >
                <Icon name="search" size={20} />
              </button>
              <button
                className="icon-btn"
                onClick={onOpenWishlist}
                aria-label={`Open wishlist (${wishlist.length} items)`}
              >
                <Icon name="heart" size={20} />
                {wishlist.length > 0 && (
                  <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-gold text-[9px] font-bold text-ivory">
                    {wishlist.length}
                  </span>
                )}
              </button>
              <button
                className="icon-btn"
                onClick={onOpenCart}
                aria-label={`Open shopping bag (${cartCount} items)`}
              >
                <Icon name="bag" size={20} />
                {cartCount > 0 && (
                  <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-gold text-[9px] font-bold text-ivory">
                    {cartCount}
                  </span>
                )}
              </button>
              <a
                href="#appointment"
                className="btn-primary ml-3 hidden !px-6 !py-3 md:inline-flex"
              >
                Book Appointment
              </a>
              <button
                className="icon-btn lg:hidden"
                onClick={() => setMenuOpen((v) => !v)}
                aria-label={menuOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={menuOpen}
              >
                <Icon name={menuOpen ? 'close' : 'menu'} size={24} />
              </button>
            </div>
          </div>
        </div>
      </header>

      <div
        className={`fixed inset-0 z-40 bg-charcoal transition-all duration-500 lg:hidden ${
          menuOpen ? 'visible opacity-100' : 'invisible opacity-0'
        }`}
      >
        <div className="container-x flex h-full flex-col justify-between pb-28 pt-32">
          <nav className="flex flex-col gap-1" aria-label="Mobile">
            {NAV_LINKS.map((link, i) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className={`flex items-center justify-between border-b border-ivory/10 py-4 font-serif text-3xl text-ivory transition-all duration-500 hover:text-gold ${
                  menuOpen ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
                }`}
                style={{ transitionDelay: `${i * 60 + 150}ms` }}
              >
                {link.label}
                <Icon name="arrowUpRight" size={18} className="text-gold/70" />
              </a>
            ))}
          </nav>
          <div
            className={`transition-all delay-500 duration-500 ${
              menuOpen ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
            }`}
          >
            <a href="#appointment" className="btn-gold w-full" onClick={() => setMenuOpen(false)}>
              Book Appointment
            </a>
            <a
              href={STORE.phoneHref}
              className="mt-5 flex items-center justify-center gap-3 text-sm text-mist transition-colors hover:text-gold"
            >
              <Icon name="phone" size={16} />
              {STORE.phoneDisplay}
            </a>
          </div>
        </div>
      </div>
    </>
  )
}
