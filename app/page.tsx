"use client"

import { useState, useCallback } from "react"
import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { ProductCatalog } from "@/components/product-catalog"
import { MaterialsGallery } from "@/components/materials-gallery"
import { ProductModal } from "@/components/product-modal"
import { CartPanel } from "@/components/cart-panel"
import { CheckoutModal, OrderConfirmation } from "@/components/checkout-modal"
import { Footer } from "@/components/footer"
import type { Product } from "@/lib/products"
import type { CartItem } from "@/lib/cart"
import { addToCart, removeFromCart, updateQuantity, getCartCount } from "@/lib/cart"

export default function HomePage() {
  const [cart, setCart] = useState<CartItem[]>([])
  const [cartOpen, setCartOpen] = useState(false)
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)
  const [checkoutOpen, setCheckoutOpen] = useState(false)
  const [confirmedOrderId, setConfirmedOrderId] = useState<string | null>(null)
  const [orderCart, setOrderCart] = useState<CartItem[]>([])

  const handleAddToCart = useCallback((product: Product, qty = 1) => {
    setCart((prev) => addToCart(prev, product, qty))
  }, [])

  const handleUpdateQuantity = useCallback((productId: string, qty: number) => {
    setCart((prev) => updateQuantity(prev, productId, qty))
  }, [])

  const handleRemove = useCallback((productId: string) => {
    setCart((prev) => removeFromCart(prev, productId))
  }, [])

  const handleCheckout = useCallback(() => {
    setCartOpen(false)
    setCheckoutOpen(true)
  }, [])

  const handleOrderComplete = useCallback(
    (orderId: string) => {
      setCheckoutOpen(false)
      setOrderCart([...cart])
      setConfirmedOrderId(orderId)
      setCart([])
    },
    [cart]
  )

  const handleConfirmationClose = useCallback(() => {
    setConfirmedOrderId(null)
    setOrderCart([])
  }, [])

  const scrollTo = useCallback((section: string) => {
    const el = document.getElementById(section)
    if (el) {
      el.scrollIntoView({ behavior: "smooth" })
    }
  }, [])

  return (
    <div className="min-h-screen flex flex-col">
      <Header
        cartCount={getCartCount(cart)}
        onCartClick={() => setCartOpen(true)}
        onScrollTo={scrollTo}
      />

      <main className="flex-1">
        <Hero onScrollTo={scrollTo} />
        <ProductCatalog
          onQuickAdd={(p) => handleAddToCart(p, 1)}
          onDetails={setSelectedProduct}
        />
        <MaterialsGallery />
      </main>

      <Footer />

      {/* Modals */}
      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
      />
      <CartPanel
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        cart={cart}
        onUpdateQuantity={handleUpdateQuantity}
        onRemove={handleRemove}
        onCheckout={handleCheckout}
      />
      <CheckoutModal
        isOpen={checkoutOpen}
        onClose={() => setCheckoutOpen(false)}
        cart={cart}
        onOrderComplete={handleOrderComplete}
      />
      <OrderConfirmation
        orderId={confirmedOrderId}
        cart={orderCart}
        onClose={handleConfirmationClose}
      />
    </div>
  )
}
