"use client"

import { useState } from "react"
import { products, categories, type Product, type Category } from "@/lib/products"
import { ProductCard } from "@/components/product-card"

interface ProductCatalogProps {
  onQuickAdd: (product: Product) => void
  onDetails: (product: Product) => void
}

export function ProductCatalog({ onQuickAdd, onDetails }: ProductCatalogProps) {
  const [activeCategory, setActiveCategory] = useState<Category | "all">("all")

  const filtered =
    activeCategory === "all"
      ? products
      : products.filter((p) => p.category === activeCategory)

  return (
    <section id="products" className="py-16 md:py-24 bg-background">
      <div className="mx-auto max-w-7xl px-4">
        <div className="text-center mb-10">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground text-balance">
            Nos Produits
          </h2>
          <p className="mt-2 text-sm text-muted-foreground max-w-md mx-auto text-pretty">
            Du materiel professionnel pour vos creations patissieres.
          </p>
        </div>

        <div className="flex items-center justify-center gap-2 flex-wrap mb-10">
          {categories.map((cat) => (
            <button
              key={cat.value}
              onClick={() => setActiveCategory(cat.value)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-colors ${
                activeCategory === cat.value
                  ? "bg-primary text-primary-foreground shadow-md"
                  : "bg-muted text-muted-foreground hover:bg-secondary hover:text-secondary-foreground"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filtered.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onQuickAdd={onQuickAdd}
              onDetails={onDetails}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
