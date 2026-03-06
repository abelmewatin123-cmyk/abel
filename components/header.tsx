"use client"

import { ShoppingCart, Menu, X, Cake } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useState } from "react"

interface HeaderProps {
  cartCount: number
  onCartClick: () => void
  onScrollTo: (section: string) => void
}

export function Header({ cartCount, onCartClick, onScrollTo }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false)

  const navItems = [
    { label: "Accueil", section: "hero" },
    { label: "Produits", section: "products" },
    { label: "Materiaux", section: "materiaux" },
    { label: "Contact", section: "contact" },
  ]

  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-md border-b border-border">
      <div className="mx-auto max-w-7xl px-4 flex items-center justify-between h-16 md:h-20">
        <button
          onClick={() => onScrollTo("hero")}
          className="flex items-center gap-2"
        >
          <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-primary">
            <Cake className="w-5 h-5 text-primary-foreground" />
          </div>
          <div>
            <span className="text-lg font-bold text-foreground tracking-tight">
              Decor Cake
            </span>
            <span className="hidden sm:block text-[10px] leading-none text-muted-foreground -mt-0.5">
              Ouagadougou
            </span>
          </div>
        </button>

        <nav className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <button
              key={item.section}
              onClick={() => onScrollTo(item.section)}
              className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Button
            variant="outline"
            size="icon"
            className="relative rounded-xl border-border hover:bg-secondary hover:text-secondary-foreground"
            onClick={onCartClick}
            aria-label="Ouvrir le panier"
          >
            <ShoppingCart className="w-5 h-5" />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-primary text-primary-foreground text-[10px] font-bold flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </Button>

          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Menu"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </Button>
        </div>
      </div>

      {menuOpen && (
        <div className="md:hidden border-t border-border bg-background px-4 py-4">
          <nav className="flex flex-col gap-3">
            {navItems.map((item) => (
              <button
                key={item.section}
                onClick={() => {
                  onScrollTo(item.section)
                  setMenuOpen(false)
                }}
                className="text-left text-sm font-medium text-muted-foreground hover:text-primary py-2 transition-colors"
              >
                {item.label}
              </button>
            ))}
          </nav>
        </div>
      )}
    </header>
  )
}
