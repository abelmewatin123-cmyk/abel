"use client"

import { useState } from "react"
import { X, MessageCircle, Smartphone, Banknote, FileText, Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import type { CartItem } from "@/lib/cart"
import { getCartTotal, generateOrderId, generateWhatsAppMessage } from "@/lib/cart"
import { formatPrice } from "@/lib/products"

interface CheckoutModalProps {
  isOpen: boolean
  onClose: () => void
  cart: CartItem[]
  onOrderComplete: (orderId: string) => void
}

const paymentMethods = [
  { value: "Orange Money", icon: Smartphone, color: "text-orange-500" },
  { value: "Moov Money", icon: Smartphone, color: "text-blue-500" },
  { value: "Cash a la livraison", icon: Banknote, color: "text-green-600" },
]

export function CheckoutModal({ isOpen, onClose, cart, onOrderComplete }: CheckoutModalProps) {
  const [name, setName] = useState("")
  const [whatsapp, setWhatsapp] = useState("+226")
  const [quartier, setQuartier] = useState("")
  const [payment, setPayment] = useState("")
  const [errors, setErrors] = useState<Record<string, string>>({})

  const total = getCartTotal(cart)

  function validate() {
    const newErrors: Record<string, string> = {}
    if (!name.trim()) newErrors.name = "Nom requis"
    if (whatsapp.length < 11) newErrors.whatsapp = "Numero WhatsApp invalide"
    if (!quartier.trim()) newErrors.quartier = "Quartier requis"
    if (!payment) newErrors.payment = "Choisissez un mode de paiement"
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  function handleSubmit() {
    if (!validate()) return

    const orderId = generateOrderId()
    const message = generateWhatsAppMessage(orderId, cart, total, name, whatsapp, quartier, payment)
    const whatsappUrl = `https://wa.me/22664193829?text=${message}`
    window.open(whatsappUrl, "_blank")
    onOrderComplete(orderId)
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-foreground/40 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden
      />
      <div className="relative bg-card rounded-3xl shadow-2xl max-w-md w-full max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between px-6 py-5 border-b border-border">
          <h2 className="text-lg font-bold text-card-foreground">Finaliser la commande</h2>
          <Button variant="ghost" size="icon" className="rounded-xl text-card-foreground" onClick={onClose} aria-label="Fermer">
            <X className="w-5 h-5" />
          </Button>
        </div>

        <div className="px-6 py-6 flex flex-col gap-5">
          {/* Order Summary */}
          <div className="bg-muted rounded-2xl p-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">
                {cart.length} article{cart.length > 1 ? "s" : ""}
              </span>
              <span className="text-lg font-extrabold text-foreground">{formatPrice(total)}</span>
            </div>
          </div>

          {/* Name */}
          <div>
            <label htmlFor="checkout-name" className="block text-sm font-medium text-card-foreground mb-1.5">
              Nom complet
            </label>
            <input
              id="checkout-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Votre nom complet"
              className="w-full h-11 px-4 rounded-xl border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring placeholder:text-muted-foreground"
            />
            {errors.name && <p className="text-xs text-destructive mt-1">{errors.name}</p>}
          </div>

          {/* WhatsApp */}
          <div>
            <label htmlFor="checkout-whatsapp" className="block text-sm font-medium text-card-foreground mb-1.5">
              Numero WhatsApp
            </label>
            <input
              id="checkout-whatsapp"
              type="tel"
              value={whatsapp}
              onChange={(e) => setWhatsapp(e.target.value)}
              placeholder="+226 XX XX XX XX"
              className="w-full h-11 px-4 rounded-xl border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring placeholder:text-muted-foreground"
            />
            {errors.whatsapp && <p className="text-xs text-destructive mt-1">{errors.whatsapp}</p>}
          </div>

          {/* Quartier */}
          <div>
            <label htmlFor="checkout-quartier" className="block text-sm font-medium text-card-foreground mb-1.5">
              Quartier (Ouagadougou)
            </label>
            <input
              id="checkout-quartier"
              type="text"
              value={quartier}
              onChange={(e) => setQuartier(e.target.value)}
              placeholder="Ex: Ouaga 2000, Pissy, Dassasgho..."
              className="w-full h-11 px-4 rounded-xl border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring placeholder:text-muted-foreground"
            />
            {errors.quartier && <p className="text-xs text-destructive mt-1">{errors.quartier}</p>}
          </div>

          {/* Payment Methods */}
          <div>
            <p className="text-sm font-medium text-card-foreground mb-2">Mode de paiement</p>
            <div className="flex flex-col gap-2">
              {paymentMethods.map((pm) => (
                <button
                  key={pm.value}
                  onClick={() => setPayment(pm.value)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl border transition-all text-left ${
                    payment === pm.value
                      ? "border-primary bg-secondary text-secondary-foreground"
                      : "border-border bg-background text-foreground hover:border-primary/30"
                  }`}
                >
                  <pm.icon className={`w-5 h-5 ${pm.color}`} />
                  <span className="text-sm font-medium">{pm.value}</span>
                  {payment === pm.value && (
                    <Check className="w-4 h-4 ml-auto text-primary" />
                  )}
                </button>
              ))}
            </div>
            {errors.payment && <p className="text-xs text-destructive mt-1">{errors.payment}</p>}
          </div>

          {/* Submit */}
          <Button
            className="w-full h-12 rounded-xl text-base font-semibold bg-[#25D366] text-[#ffffff] hover:bg-[#20bd5a]"
            onClick={handleSubmit}
          >
            <MessageCircle className="w-5 h-5 mr-2" />
            Valider sur WhatsApp
          </Button>
        </div>
      </div>
    </div>
  )
}

/* Order confirmation / Receipt */
interface OrderConfirmationProps {
  orderId: string | null
  cart: CartItem[]
  onClose: () => void
}

export function OrderConfirmation({ orderId, cart, onClose }: OrderConfirmationProps) {
  if (!orderId) return null

  const total = getCartTotal(cart)
  const now = new Date()

  function handleDownloadReceipt() {
    const itemsHTML = cart
      .map(
        (item) =>
          `<tr>
            <td style="padding:8px 12px;border-bottom:1px solid #f1f5f9;font-size:13px;">${item.product.name}</td>
            <td style="padding:8px 12px;border-bottom:1px solid #f1f5f9;text-align:center;font-size:13px;">${item.quantity}</td>
            <td style="padding:8px 12px;border-bottom:1px solid #f1f5f9;text-align:right;font-size:13px;">${formatPrice(item.product.price * item.quantity)}</td>
          </tr>`
      )
      .join("")

    const receiptHTML = `<!DOCTYPE html>
<html>
<head><meta charset="utf-8"><title>Recu ${orderId}</title></head>
<body style="font-family:'Poppins',Arial,sans-serif;max-width:600px;margin:0 auto;padding:40px 20px;color:#1e293b;">
  <div style="text-align:center;margin-bottom:30px;">
    <div style="display:inline-block;background:#e91e63;color:#fff;padding:12px 24px;border-radius:16px;font-size:20px;font-weight:800;letter-spacing:1px;">
      Decor Cake
    </div>
    <p style="margin-top:8px;font-size:12px;color:#64748b;">Materiel de Patisserie & Decoration - Ouagadougou</p>
  </div>
  <div style="background:#fce4ec;border-radius:12px;padding:16px;text-align:center;margin-bottom:24px;">
    <p style="font-size:12px;color:#880e4f;margin:0;">Reference de commande</p>
    <p style="font-size:18px;font-weight:700;color:#e91e63;margin:4px 0 0;">${orderId}</p>
  </div>
  <p style="font-size:12px;color:#64748b;margin-bottom:16px;">Date: ${now.toLocaleDateString("fr-FR")} a ${now.toLocaleTimeString("fr-FR")}</p>
  <table style="width:100%;border-collapse:collapse;margin-bottom:20px;">
    <thead>
      <tr style="background:#f8f9fa;">
        <th style="padding:10px 12px;text-align:left;font-size:12px;color:#64748b;font-weight:600;">Article</th>
        <th style="padding:10px 12px;text-align:center;font-size:12px;color:#64748b;font-weight:600;">Qty</th>
        <th style="padding:10px 12px;text-align:right;font-size:12px;color:#64748b;font-weight:600;">Prix</th>
      </tr>
    </thead>
    <tbody>${itemsHTML}</tbody>
  </table>
  <div style="background:#1e293b;color:#fff;border-radius:12px;padding:16px;display:flex;justify-content:space-between;align-items:center;">
    <span style="font-size:14px;">Total</span>
    <span style="font-size:20px;font-weight:800;">${formatPrice(total)}</span>
  </div>
  <p style="margin-top:24px;font-size:11px;color:#64748b;text-align:center;">
    Merci pour votre confiance ! - Decor Cake, Ouagadougou<br/>WhatsApp: +226 64 19 38 29
  </p>
</body>
</html>`

    const printWindow = window.open("", "_blank")
    if (printWindow) {
      printWindow.document.write(receiptHTML)
      printWindow.document.close()
      printWindow.print()
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-foreground/40 backdrop-blur-sm" onClick={onClose} aria-hidden />
      <div className="relative bg-card rounded-3xl shadow-2xl max-w-sm w-full text-center p-8">
        <div className="w-16 h-16 rounded-full bg-[#25D366]/10 flex items-center justify-center mx-auto mb-4">
          <Check className="w-8 h-8 text-[#25D366]" />
        </div>
        <h2 className="text-xl font-bold text-card-foreground">Commande envoyee !</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Votre commande <strong className="text-foreground">{orderId}</strong> a ete transmise via WhatsApp.
        </p>
        <div className="mt-6 flex flex-col gap-3">
          <Button
            variant="outline"
            className="w-full rounded-xl h-11 font-medium text-foreground border-border hover:bg-secondary hover:text-secondary-foreground"
            onClick={handleDownloadReceipt}
          >
            <FileText className="w-4 h-4 mr-2" />
            Telecharger le recu (PDF)
          </Button>
          <Button
            className="w-full rounded-xl h-11 font-medium bg-primary text-primary-foreground hover:bg-primary/90"
            onClick={onClose}
          >
            Continuer les achats
          </Button>
        </div>
      </div>
    </div>
  )
}
