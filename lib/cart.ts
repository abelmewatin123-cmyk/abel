import type { Product } from "./products"

export interface CartItem {
  product: Product
  quantity: number
}

export function addToCart(cart: CartItem[], product: Product, qty = 1): CartItem[] {
  const existing = cart.find((item) => item.product.id === product.id)
  if (existing) {
    return cart.map((item) =>
      item.product.id === product.id ? { ...item, quantity: item.quantity + qty } : item
    )
  }
  return [...cart, { product, quantity: qty }]
}

export function removeFromCart(cart: CartItem[], productId: string): CartItem[] {
  return cart.filter((item) => item.product.id !== productId)
}

export function updateQuantity(cart: CartItem[], productId: string, quantity: number): CartItem[] {
  if (quantity <= 0) return removeFromCart(cart, productId)
  return cart.map((item) => (item.product.id === productId ? { ...item, quantity } : item))
}

export function getCartTotal(cart: CartItem[]): number {
  return cart.reduce((total, item) => total + item.product.price * item.quantity, 0)
}

export function getCartCount(cart: CartItem[]): number {
  return cart.reduce((count, item) => count + item.quantity, 0)
}

export function generateOrderId(): string {
  const now = new Date()
  const datePart = now.toISOString().slice(2, 10).replace(/-/g, "")
  const randomPart = Math.random().toString(36).substring(2, 6).toUpperCase()
  return `DC-${datePart}-${randomPart}`
}

export function generateWhatsAppMessage(
  orderId: string,
  cart: CartItem[],
  total: number,
  customerName: string,
  whatsapp: string,
  quartier: string,
  paymentMethod: string
): string {
  const itemLines = cart
    .map(
      (item) =>
        `- ${item.product.name} x${item.quantity} = ${new Intl.NumberFormat("fr-FR").format(item.product.price * item.quantity)} FCFA`
    )
    .join("\n")

  const message = `*NOUVELLE COMMANDE - Decor Cake*
---
Ref: ${orderId}
Client: ${customerName}
WhatsApp: ${whatsapp}
Quartier: ${quartier}
Paiement: ${paymentMethod}
---
*Articles:*
${itemLines}
---
*TOTAL: ${new Intl.NumberFormat("fr-FR").format(total)} FCFA*
---
Merci pour votre commande !`

  return encodeURIComponent(message)
}
