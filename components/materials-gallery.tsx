"use client"

import Image from "next/image"

const materials = [
  {
    src: "/images/mixer.jpg",
    alt: "Batteur professionnel pour patisserie",
    label: "Batteurs & Robots",
  },
  {
    src: "/images/four.jpg",
    alt: "Four a convection professionnel",
    label: "Fours Pro",
  },
  {
    src: "/images/moules.jpg",
    alt: "Moules en silicone pour gateaux",
    label: "Moules Silicone",
  },
  {
    src: "/images/decorations.jpg",
    alt: "Kit de decoration pour gateaux",
    label: "Outils de Deco",
  },
  {
    src: "/images/douilles.jpg",
    alt: "Douilles de patisserie en inox",
    label: "Douilles Inox",
  },
  {
    src: "/images/spatules.jpg",
    alt: "Spatules et raclettes de patisserie",
    label: "Spatules Pro",
  },
  {
    src: "/images/rouleaux.jpg",
    alt: "Rouleaux a patisserie professionnels",
    label: "Rouleaux",
  },
  {
    src: "/images/plateau-tournant.jpg",
    alt: "Plateau tournant pour decoration de gateaux",
    label: "Plateaux Tournants",
  },
  {
    src: "/images/colorants.jpg",
    alt: "Colorants alimentaires pour patisserie",
    label: "Colorants",
  },
  {
    src: "/images/ingredients.jpg",
    alt: "Ingredients premium de patisserie",
    label: "Ingredients",
  },
  {
    src: "/images/pyramid-cake.jpg",
    alt: "Gateau pyramide dore - creation patissiere",
    label: "Creations",
  },
]

export function MaterialsGallery() {
  return (
    <section id="materiaux" className="py-16 md:py-24 bg-muted">
      <div className="mx-auto max-w-7xl px-4">
        <div className="text-center mb-10">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground text-balance">
            Nos Materiaux de Patisserie
          </h2>
          <p className="mt-2 text-sm text-muted-foreground max-w-md mx-auto text-pretty">
            Decouvrez notre gamme complete de materiaux et equipements professionnels.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {materials.map((item) => (
            <div
              key={item.label}
              className="group relative aspect-square rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300"
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-500"
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/70 via-foreground/10 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <span className="text-sm font-semibold text-primary-foreground drop-shadow-md">
                  {item.label}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
