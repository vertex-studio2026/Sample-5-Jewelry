import { useCallback, useState } from 'react'
import { StoreProvider } from './context/StoreContext.jsx'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import Marquee from './components/Marquee.jsx'
import Collections from './components/Collections.jsx'
import FeaturedProducts from './components/FeaturedProducts.jsx'
import BridalFeature from './components/BridalFeature.jsx'
import Craftsmanship from './components/Craftsmanship.jsx'
import Heritage from './components/Heritage.jsx'
import Testimonials from './components/Testimonials.jsx'
import StoreExperience from './components/StoreExperience.jsx'
import AppointmentSection from './components/AppointmentSection.jsx'
import Footer from './components/Footer.jsx'
import ProductModal from './components/ProductModal.jsx'
import Drawer from './components/Drawer.jsx'
import SearchOverlay from './components/SearchOverlay.jsx'
import WhatsAppFloat from './components/WhatsAppFloat.jsx'
import MobileStickyBar from './components/MobileStickyBar.jsx'
import Toast from './components/Toast.jsx'

function Site() {
  const [selected, setSelected] = useState(null)
  const [drawer, setDrawer] = useState(null)
  const [searchOpen, setSearchOpen] = useState(false)

  const openProduct = useCallback((product) => {
    setSelected(product)
  }, [])

  const closeProduct = useCallback(() => setSelected(null), [])

  return (
    <div className="pb-[68px] lg:pb-0">
      <a
        href="#home"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-gold focus:px-4 focus:py-2 focus:text-sm focus:text-ivory"
      >
        Skip to content
      </a>

      <Navbar
        onOpenSearch={() => setSearchOpen(true)}
        onOpenWishlist={() => setDrawer('wishlist')}
        onOpenCart={() => setDrawer('cart')}
      />

      <main>
        <Hero />
        <Marquee />
        <Collections />
        <FeaturedProducts onOpenProduct={openProduct} />
        <BridalFeature />
        <Craftsmanship />
        <Heritage />
        <Testimonials />
        <StoreExperience />
        <AppointmentSection />
      </main>

      <Footer />
      <WhatsAppFloat />
      <MobileStickyBar />

      <ProductModal product={selected} onClose={closeProduct} />
      <Drawer
        type={drawer}
        open={drawer !== null}
        onClose={() => setDrawer(null)}
        onViewProduct={openProduct}
      />
      <SearchOverlay
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelect={openProduct}
      />
      <Toast />
    </div>
  )
}

export default function App() {
  return (
    <StoreProvider>
      <Site />
    </StoreProvider>
  )
}
