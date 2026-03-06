"use client"

import Image from "next/image"
import { Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import type { Product } from "@/lib/products"
import { formatPrice } from "@/lib/products"

interface ProductCardProps {
  product: Product
  onQuickAdd: (product: Product) => void
  onDetails: (product: Product) => void
}

export function ProductCard({ product, onQuickAdd, onDetails }: ProductCardProps) {
  return (
    <div className="group bg-card border border-border rounded-3xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300">
      <button
        onClick={() => onDetails(product)}
        className="block w-full text-left"
      >
        <div className="relative aspect-square overflow-hidden bg-muted">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          />
          {product.badge && (
            <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-primary text-primary-foreground text-[11px] font-semibold">
              {product.badge}
            </span>
          )}
        </div>
      </button>
      <div className="p-4">
        <span className="text-[11px] font-medium text-primary uppercase tracking-wider">
          {product.category}
        </span>
        <h3 className="mt-1 text-sm font-semibold text-card-foreground line-clamp-2 leading-snug">
          {product.name}
        </h3>
        <div className="mt-3 flex items-center justify-between">
          <span className="text-base font-bold text-foreground">
            {formatPrice(product.price)}
          </span>
          <Button
            size="icon"
            className="h-9 w-9 rounded-xl bg-primary text-primary-foreground hover:bg-primary/90"
            onClick={(e) => {
              e.stopPropagation()
              onQuickAdd(product)
            }}
            aria-label={`Ajouter ${product.name} au panier`}
          >
            <Plus className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  )
}
