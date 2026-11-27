"use client";

import React, { useState } from "react";
import { Search, Building2, Sparkles, SlidersHorizontal } from "lucide-react";
import { CategoryItem, CATEGORIES } from "@/data/categories";
import CategoryCarousel from "./CategoryCarousel";

interface CategoriesSectionProps {
  location: string;
  activePillar: "all" | "civil" | "interior";
  onPillarChange: (pillar: "all" | "civil" | "interior") => void;
  basket: string[];
  onSelectCategory: (item: CategoryItem) => void;
  onToggleBasket: (id: string) => void;
}

export default function CategoriesSection({
  location,
  activePillar,
  onPillarChange,
  basket,
  onSelectCategory,
  onToggleBasket,
}: CategoriesSectionProps) {
  const [searchQuery, setSearchQuery] = useState("");

  const pillarsToRender =
    activePillar === "all" ? (["civil", "interior"] as const) : ([activePillar] as const);

  return (
    <section id="categories" className="py-12 sm:py-16 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-bold text-brick tracking-wider uppercase">
              <span className="w-6 h-0.5 bg-brick rounded-full" />
              <span>Direct Verified Supply &amp; Execution</span>
            </div>
            <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-950 tracking-tight">
              Civil Structure &amp; Interior Finishing
            </h2>
            <p className="text-sm text-slate-600 max-w-xl">
              Browse 40+ specialized categories. Add any combination to your unified project request.
            </p>
          </div>

          {/* Search Box */}
          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search cement, kitchen, POP, AC..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm text-slate-800 outline-none focus:border-cobalt shadow-sm placeholder:text-slate-400"
            />
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2 mb-10 pb-2 overflow-x-auto no-scrollbar">
          <button
            type="button"
            onClick={() => onPillarChange("all")}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all shadow-sm flex items-center gap-1.5 ${
              activePillar === "all"
                ? "bg-slate-900 text-white shadow"
                : "bg-white text-slate-700 hover:bg-slate-100 border border-slate-200"
            }`}
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span>All Categories</span>
          </button>
          <button
            type="button"
            onClick={() => onPillarChange("civil")}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all shadow-sm flex items-center gap-1.5 ${
              activePillar === "civil"
                ? "bg-brick text-white shadow"
                : "bg-white text-slate-700 hover:bg-slate-100 border border-slate-200"
            }`}
          >
            <Building2 className="w-3.5 h-3.5" />
            <span>Civil Structure</span>
          </button>
          <button
            type="button"
            onClick={() => onPillarChange("interior")}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all shadow-sm flex items-center gap-1.5 ${
              activePillar === "interior"
                ? "bg-cobalt text-white shadow"
                : "bg-white text-slate-700 hover:bg-slate-100 border border-slate-200"
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Interior &amp; Finishing</span>
          </button>
        </div>

        {/* Categories Pillars and Groups */}
        <div className="space-y-12">
          {pillarsToRender.map((pillar) => {
            const isCivil = pillar === "civil";
            const filteredItems = CATEGORIES.filter((c) => {
              if (c.pillar !== pillar) return false;
              if (!searchQuery) return true;
              const q = searchQuery.toLowerCase();
              return (
                c.title.toLowerCase().includes(q) ||
                c.desc.toLowerCase().includes(q) ||
                c.group.toLowerCase().includes(q) ||
                c.specs.some((s) => s.toLowerCase().includes(q))
              );
            });

            if (filteredItems.length === 0) return null;

            const groups = Array.from(new Set(filteredItems.map((c) => c.group)));

            return (
              <div key={pillar} className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-7 shadow-sm">
                {/* Pillar Header Banner */}
                <div
                  className={`rounded-xl p-5 mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4 text-white ${
                    isCivil
                      ? "bg-gradient-to-r from-orange-600 to-brick"
                      : "bg-gradient-to-r from-blue-700 to-cobalt"
                  }`}
                >
                  <div className="space-y-1">
                    <span className="text-[11px] font-extrabold uppercase tracking-widest text-orange-200">
                      {isCivil
                        ? "Foundation, Structural Shell & Core Materials"
                        : "Interior Architecture, Finishes, Furniture & HVAC"}
                    </span>
                    <h3 className="font-heading text-xl sm:text-2xl font-extrabold">
                      {isCivil ? "Civil Structure" : "Interior & Finishing"}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-100 max-w-2xl leading-relaxed">
                      {isCivil
                        ? "Grade-certified materials, machine excavation, AAC masonry, MEP rough-in, and structural engineers."
                        : "Modular kitchens, false ceilings, furniture, custom glass/metal fabrication, and central cooling."}
                    </p>
                  </div>

                  <div className="flex-shrink-0 bg-white/20 backdrop-blur-md px-3.5 py-1.5 rounded-lg border border-white/25 text-xs font-bold self-start md:self-center">
                    Coverage: {location}
                  </div>
                </div>

                {/* Subcategory Carousels */}
                <div>
                  {groups.map((groupName) => {
                    const groupItems = filteredItems.filter((c) => c.group === groupName);
                    return (
                      <CategoryCarousel
                        key={groupName}
                        title={groupName}
                        items={groupItems}
                        basket={basket}
                        onSelectCategory={onSelectCategory}
                        onToggleBasket={onToggleBasket}
                      />
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
