"use client";

import React from "react";
import { X, Check, Plus, ShieldCheck, MapPin, ArrowRight } from "lucide-react";
import { CategoryItem, CATEGORY_IMAGES } from "@/data/categories";

interface CategoryModalProps {
  item: CategoryItem | null;
  location: string;
  isInBasket: boolean;
  onClose: () => void;
  onToggleBasket: (id: string) => void;
  onRequestQuote: (item: CategoryItem) => void;
}

export default function CategoryModal({
  item,
  location,
  isInBasket,
  onClose,
  onToggleBasket,
  onRequestQuote,
}: CategoryModalProps) {
  if (!item) return null;

  const imageUrl =
    CATEGORY_IMAGES[item.id] ||
    "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=700&q=80";

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4 animate-in fade-in duration-200"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white w-full sm:max-w-2xl max-h-[90vh] sm:max-h-[85vh] rounded-t-2xl sm:rounded-2xl overflow-hidden shadow-2xl flex flex-col animate-in slide-in-from-bottom sm:zoom-in-95 duration-250"
      >
        {/* Modal Header Media */}
        <div className="relative h-44 sm:h-56 bg-slate-100 flex-shrink-0">
          <img src={imageUrl} alt={item.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-black/30" />

          {/* Close Button */}
          <button
            type="button"
            onClick={onClose}
            className="absolute top-3 right-3 w-8 h-8 rounded-full bg-slate-900/60 hover:bg-slate-900 text-white flex items-center justify-center transition-colors shadow-sm"
          >
            <X className="w-4 h-4" />
          </button>

          {/* Pillar tag */}
          <span
            className={`absolute top-3 left-3 text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded text-white shadow-sm ${
              item.pillar === "civil" ? "bg-brick" : "bg-cobalt"
            }`}
          >
            {item.pillar === "civil" ? "Civil Structure" : "Interior & Finishing"} &bull; {item.group}
          </span>

          <div className="absolute bottom-3 inset-x-4 text-white">
            <h3 className="font-heading text-lg sm:text-2xl font-bold leading-tight">
              {item.title}
            </h3>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-5 text-sm">
          {/* Overview */}
          <div>
            <h5 className="font-bold text-xs uppercase tracking-wider text-slate-500 mb-1">
              Overview &amp; Available Options
            </h5>
            <p className="text-slate-700 leading-relaxed text-xs sm:text-sm">{item.overview}</p>
          </div>

          {/* Specifications */}
          <div>
            <h5 className="font-bold text-xs uppercase tracking-wider text-slate-500 mb-2">
              Specifications, Materials &amp; Finishes
            </h5>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {item.specs.map((s, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-2 p-2 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-800"
                >
                  <Check className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" />
                  <span className="font-medium">{s}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Location Availability & Confidentiality notice */}
          <div className="bg-orange-50/70 border border-orange-200/80 rounded-xl p-3.5 text-xs text-slate-700 space-y-1">
            <div className="flex items-center gap-1.5 font-bold text-brick">
              <MapPin className="w-3.5 h-3.5" />
              <span>Available in {location} &amp; surrounding areas</span>
            </div>
            <p className="text-[11.5px] text-slate-600">
              Supplier and trade professional details remain internal. Your main point of contact is the GharBanao project team for transparent milestone delivery.
            </p>
          </div>
        </div>

        {/* Modal Footer Actions */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => onToggleBasket(item.id)}
            className={`px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all flex items-center gap-1.5 ${
              isInBasket
                ? "bg-emerald-50 text-emerald-800 border border-emerald-300 shadow-sm"
                : "bg-white hover:bg-slate-100 text-slate-800 border border-slate-300 shadow-sm"
            }`}
          >
            {isInBasket ? <Check className="w-4 h-4 text-emerald-600" /> : <Plus className="w-4 h-4 text-slate-500" />}
            <span>{isInBasket ? "Added to Project Scope" : "+ Add to Larger Project"}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              onClose();
              onRequestQuote(item);
            }}
            className="bg-brick hover:bg-brick-hover text-white px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all shadow-sm flex items-center gap-1.5"
          >
            <span>Request Quote for this Item</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
