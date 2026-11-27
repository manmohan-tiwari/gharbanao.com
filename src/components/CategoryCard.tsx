"use client";

import React from "react";
import { ArrowRight, Plus, Check } from "lucide-react";
import { CategoryItem, CATEGORY_IMAGES } from "@/data/categories";

interface CategoryCardProps {
  item: CategoryItem;
  isInBasket: boolean;
  onSelect: (item: CategoryItem) => void;
  onToggleBasket: (id: string) => void;
}

export default function CategoryCard({
  item,
  isInBasket,
  onSelect,
  onToggleBasket,
}: CategoryCardProps) {
  const imageUrl =
    CATEGORY_IMAGES[item.id] ||
    "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=700&q=80";

  return (
    <article
      onClick={() => onSelect(item)}
      className="group relative bg-white border border-slate-200 hover:border-brick rounded-xl overflow-hidden shadow-card hover:shadow-cardHover transition-all duration-200 flex flex-col justify-between cursor-pointer w-[280px] sm:w-[295px] flex-shrink-0 select-none snap-start"
    >
      <div>
        {/* Media */}
        <div className="relative h-40 sm:h-44 bg-slate-100 overflow-hidden">
          <img
            src={imageUrl}
            alt={item.title}
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
          <span
            className={`absolute top-2.5 left-2.5 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded text-white shadow-sm ${
              item.pillar === "civil" ? "bg-brick" : "bg-cobalt"
            }`}
          >
            {item.pillar === "civil" ? "Civil" : "Interior"}
          </span>
        </div>

        {/* Content Body */}
        <div className="p-3.5 space-y-2.5">
          <h4 className="font-heading font-bold text-sm sm:text-base text-slate-900 leading-snug line-clamp-2 group-hover:text-brick transition-colors">
            {item.title}
          </h4>

          {/* Micro-spec Chips (Lightweight, non-text-heavy!) */}
          <div className="flex flex-wrap gap-1.5">
            {item.specs.slice(0, 2).map((spec, i) => (
              <span
                key={i}
                className="inline-flex items-center text-[10.5px] font-medium bg-slate-100 text-slate-600 px-2 py-0.5 rounded border border-slate-200/80 line-clamp-1"
              >
                {spec}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Card Foot Actions */}
      <div className="p-3 pt-2.5 border-t border-slate-100 flex items-center justify-between gap-2 mt-2">
        <span className="text-xs font-semibold text-cobalt flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
          <span>Specs &amp; Quote</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </span>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggleBasket(item.id);
          }}
          className={`px-2.5 py-1 rounded text-xs font-bold transition-all flex items-center gap-1 ${
            isInBasket
              ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
              : "bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-200"
          }`}
        >
          {isInBasket ? (
            <>
              <Check className="w-3 h-3 text-emerald-600" />
              <span>Selected</span>
            </>
          ) : (
            <>
              <Plus className="w-3 h-3 text-slate-500" />
              <span>Add</span>
            </>
          )}
        </button>
      </div>
    </article>
  );
}
