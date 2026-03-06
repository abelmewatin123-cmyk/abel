"use client"

import { useState } from "react"
import Image from "next/image"
import { X, Minus, Plus, ShoppingCart } from "lucide-react"
import { Button } from "@/components/ui/button"
import type { Product } from "@/lib/products"
import { formatPrice } from "@/lib/products"

interface ProductModalProps {
  product: Product | null
  onClose: () => void
  onAddToCart: (product: Product, qty: number) => void
}

export function ProductModal({ product, onClose, onAddToCart }: ProductModalProps) {
  const [qty, setQty] = useState(1)

  if (!product) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-foreground/40 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden
      />
      <div className="relative bg-card rounded-3xl shadow-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto">
        <Button
          variant="ghost"
          size="icon"
          className="absolute top-4 right-4 z-10 rounded-xl bg-card/80 backdrop-blur text-card-foreground"
          onClick={onClose}
          aria-label="Fermer"
        >
          <X className="w-5 h-5" />
        </Button>

        <div className="relative aspect-video rounded-t-3xl overflow-hidden bg-muted">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover"
            sizes="(max-width: 512px) 100vw, 512px"
          />
          {product.badge && (
            <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-primary text-primary-foreground text-xs font-semibold">
              {product.badge}
            </span>
          )}
        </div>

        <div className="p-6">
          <span className="text-xs font-medium text-primary uppercase tracking-wider">
            {product.category}
          </span>
          <h3 className="mt-1 text-xl font-bold text-card-foreground">
            {product.name}
          </h3>
          <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
            {product.description}
          </p>

          <div className="mt-6 flex items-center justify-between">
            <span className="text-2xl font-extrabold text-foreground">
              {formatPrice(product.price)}
            </span>
            <div className="flex items-center gap-3 bg-muted rounded-xl px-1">
              <Button
                variant="ghost"
                size="icon"
                className="h-9 w-9 rounded-lg text-foreground"
                onClick={() => setQty(Math.max(1, qty - 1))}
                aria-label="Diminuer la quantite"
              >
                <Minus className="w-4 h-4" />
              </Button>
              <span className="text-sm font-bold w-6 text-center text-foreground">{qty}</span>
              <Button
                variant="ghost"
                size="icon"
                className="h-9 w-9 rounded-lg text-foreground"
                onClick={() => setQty(qty + 1)}
                aria-label="Augmenter la quantite"
              >
                <Plus className="w-4 h-4" />
              </Button>
            </div>
          </div>

          <Button
            className="w-full mt-6 rounded-xl h-12 text-base font-semibold bg-primary text-primary-foreground hover:bg-primary/90"
            onClick={() => {
              onAddToCart(product, qty)
              setQty(1)
              onClose()
            }}
          >
            <ShoppingCart className="w-5 h-5 mr-2" />
            Ajouter au panier - {formatPrice(product.price * qty)}
          </Button>
        </div>
      </div>
    </div>
  )
}
