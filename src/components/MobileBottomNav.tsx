"use client";

import React from "react";
import { Phone, MessageCircle, Layers, ShoppingBag } from "lucide-react";

interface MobileBottomNavProps {
  basketCount: number;
  onOpenBasket: () => void;
}

export default function MobileBottomNav({ basketCount, onOpenBasket }: MobileBottomNavProps) {
  return (
    <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200 px-3 py-2 shadow-elevated pb-[max(0.5rem,env(safe-area-inset-bottom))]">
      <div className="grid grid-cols-4 gap-1 items-center text-center">
        {/* Call Engineer */}
        <a
          href="tel:+919826011234"
          className="flex flex-col items-center justify-center py-1 text-slate-700 hover:text-brick transition-colors"
        >
          <Phone className="w-5 h-5 text-brick mb-0.5" />
          <span className="text-[10px] font-bold">Call Team</span>
        </a>

        {/* WhatsApp Chat */}
        <a
          href="https://wa.me/919826011234?text=Hi%20GharBanao%20Team,%20I%20want%20to%20enquire%20about%20my%20home%20construction%20and%20interior%20project."
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center py-1 text-slate-700 hover:text-emerald-600 transition-colors"
        >
          <MessageCircle className="w-5 h-5 text-emerald-600 mb-0.5" />
          <span className="text-[10px] font-bold">WhatsApp</span>
        </a>

        {/* Explore Categories */}
        <a
          href="#categories"
          className="flex flex-col items-center justify-center py-1 text-slate-700 hover:text-cobalt transition-colors"
        >
          <Layers className="w-5 h-5 text-cobalt mb-0.5" />
          <span className="text-[10px] font-bold">Explore</span>
        </a>

        {/* Project Scope Basket Pill */}
        <button
          type="button"
          onClick={onOpenBasket}
          className="flex flex-col items-center justify-center py-1 text-slate-900 transition-transform active:scale-95"
        >
          <div className="relative">
            <ShoppingBag className="w-5 h-5 text-slate-900 mb-0.5" />
            {basketCount > 0 && (
              <span className="absolute -top-1 -right-2 bg-brick text-white text-[9px] font-extrabold w-4 h-4 rounded-full flex items-center justify-center">
                {basketCount}
              </span>
            )}
          </div>
          <span className="text-[10px] font-extrabold text-brick">Scope ({basketCount})</span>
        </button>
      </div>
    </div>
  );
}
