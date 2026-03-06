export type Category = "Equipement" | "Decor" | "Moules" | "Ingredients"

export interface Product {
  id: string
  name: string
  description: string
  price: number
  category: Category
  image: string
  badge?: string
}

export const products: Product[] = [
  {
    id: "batteur-pro",
    name: "Batteur Professionnel 7L",
    description:
      "Robot patissier professionnel avec bol en inox de 7 litres. Ideal pour les preparations intensives en boulangerie et patisserie.",
    price: 185000,
    category: "Equipement",
    image: "/images/mixer.jpg",
    badge: "Populaire",
  },
  {
    id: "four-convection",
    name: "Four a Convection Pro",
    description:
      "Four professionnel a convection pour patisserie. Temperature reglable, minuterie integree, capacite 60L.",
    price: 350000,
    category: "Equipement",
    image: "/images/four.jpg",
    badge: "Nouveau",
  },
  {
    id: "plateau-tournant",
    name: "Plateau Tournant Aluminium",
    description:
      "Plateau tournant en aluminium pour decoration de gateaux. Surface antiderapante, rotation fluide 360 degres.",
    price: 15000,
    category: "Equipement",
    image: "/images/plateau-tournant.jpg",
  },
  {
    id: "spatules-set",
    name: "Set de Spatules Pro",
    description:
      "Ensemble de 6 spatules professionnelles en silicone et inox. Resistantes a la chaleur, ergonomiques.",
    price: 12000,
    category: "Equipement",
    image: "/images/spatules.jpg",
  },
  {
    id: "moules-silicone",
    name: "Moules Silicone Premium",
    description:
      "Set de 8 moules en silicone de qualite professionnelle. Formes variees: rond, carre, coeur, etoile.",
    price: 25000,
    category: "Moules",
    image: "/images/moules.jpg",
    badge: "Promo",
  },
  {
    id: "rouleaux-fondant",
    name: "Rouleaux a Patisserie",
    description:
      "Set de rouleaux a patisserie avec textures pour fondant. Bois naturel et plastique alimentaire.",
    price: 18000,
    category: "Moules",
    image: "/images/rouleaux.jpg",
  },
  {
    id: "kit-decoration",
    name: "Kit Decoration Complet",
    description:
      "Kit complet de decoration: poches, douilles, lisseurs, outils de modelage. Plus de 50 pieces.",
    price: 35000,
    category: "Decor",
    image: "/images/decorations.jpg",
    badge: "Best-seller",
  },
  {
    id: "douilles-inox",
    name: "Set Douilles Inox 24 pcs",
    description:
      "24 douilles en acier inoxydable avec differentes formes: etoile, ronde, feuille, ruban, et plus.",
    price: 8500,
    category: "Decor",
    image: "/images/douilles.jpg",
  },
  {
    id: "colorants-gel",
    name: "Colorants Alimentaires Gel",
    description:
      "Set de 12 colorants alimentaires en gel. Couleurs vives et intenses, sans gout. Qualite professionnelle.",
    price: 14000,
    category: "Decor",
    image: "/images/colorants.jpg",
  },
  {
    id: "ingredients-base",
    name: "Pack Ingredients Premium",
    description:
      "Pack d'ingredients de base: farine patissiere, beurre, sucre glace, vanille, chocolat de couverture.",
    price: 22000,
    category: "Ingredients",
    image: "/images/ingredients.jpg",
  },
  {
    id: "gateau-pyramide",
    name: "Gateau Pyramide Or (Realisation)",
    description:
      "Magnifique gateau pyramide dore - Exemple de realisation avec nos produits. Formation disponible.",
    price: 75000,
    category: "Decor",
    image: "/images/pyramid-cake.jpg",
    badge: "Creation",
  },
]

export const categories: { label: string; value: Category | "all" }[] = [
  { label: "Tous", value: "all" },
  { label: "Equipement", value: "Equipement" },
  { label: "Decoration", value: "Decor" },
  { label: "Moules", value: "Moules" },
  { label: "Ingredients", value: "Ingredients" },
]

export function formatPrice(price: number): string {
  return new Intl.NumberFormat("fr-FR").format(price) + " FCFA"
}
