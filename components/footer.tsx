"use client"

import { Cake, MapPin, Phone, Clock } from "lucide-react"

export function Footer() {
  return (
    <footer id="contact" className="bg-foreground text-primary-foreground">
      <div className="mx-auto max-w-7xl px-4 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-primary">
                <Cake className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="text-lg font-bold">Decor Cake</span>
            </div>
            <p className="text-sm opacity-70 leading-relaxed">
              Votre fournisseur de confiance pour tout le materiel
              de patisserie et decoration a Ouagadougou.
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-4 text-sm">Categories</h3>
            <ul className="flex flex-col gap-2 text-sm opacity-70">
              <li>Equipement de Patisserie</li>
              <li>Decoration & Deco</li>
              <li>Moules & Formes</li>
              <li>Ingredients Premium</li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4 text-sm">Contact</h3>
            <ul className="flex flex-col gap-3 text-sm opacity-70">
              <li className="flex items-center gap-2">
                <MapPin className="w-4 h-4 flex-shrink-0" />
                Ouagadougou, Burkina Faso
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 flex-shrink-0" />
                +226 64 19 38 29
              </li>
              <li className="flex items-center gap-2">
                <Clock className="w-4 h-4 flex-shrink-0" />
                Lun-Sam: 8h - 18h
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4 text-sm">Commander</h3>
            <p className="text-sm opacity-70 leading-relaxed">
              Ajoutez vos articles au panier et validez votre commande directement via WhatsApp.
              Livraison disponible dans tout Ouagadougou.
            </p>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-primary-foreground/10 text-center">
          <p className="text-xs opacity-50">
            Decor Cake - Materiel de Patisserie & Decoration. Ouagadougou, Burkina Faso.
          </p>
        </div>
      </div>
    </footer>
  )
}
