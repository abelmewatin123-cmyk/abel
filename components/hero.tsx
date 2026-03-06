"use client"

import { ArrowDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import Image from "next/image"

interface HeroProps {
  onScrollTo: (section: string) => void
}

export function Hero({ onScrollTo }: HeroProps) {
  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-secondary"
    >
      <div className="mx-auto max-w-7xl px-4 py-16 md:py-24 flex flex-col md:flex-row items-center gap-8 md:gap-12">
        <div className="flex-1 text-center md:text-left">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-semibold tracking-wide mb-6">
            Ouagadougou, Burkina Faso
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-foreground leading-tight text-balance">
            Materiel de Patisserie{" "}
            <span className="text-primary">& Decoration</span>
          </h1>
          <p className="mt-4 md:mt-6 text-base md:text-lg text-muted-foreground max-w-lg mx-auto md:mx-0 leading-relaxed text-pretty">
            Equipez votre atelier avec du materiel professionnel. Moules, ustensiles,
            decorations et ingredients de qualite livres a Ouagadougou.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <Button
              size="lg"
              className="rounded-xl text-base font-semibold px-8 bg-primary text-primary-foreground hover:bg-primary/90"
              onClick={() => onScrollTo("products")}
            >
              Decouvrir les articles
              <ArrowDown className="w-4 h-4 ml-2" />
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="rounded-xl text-base font-semibold px-8 border-border text-foreground hover:bg-secondary hover:text-secondary-foreground"
              onClick={() => onScrollTo("contact")}
            >
              Nous contacter
            </Button>
          </div>
        </div>
        <div className="flex-1 max-w-md md:max-w-lg w-full">
          <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl">
            <Image
              src="/images/hero-cake.jpg"
              alt="Magnifique gateau de patisserie decore"
              fill
              className="object-cover"
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
