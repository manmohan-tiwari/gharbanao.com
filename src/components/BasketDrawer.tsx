"use client";

import React from "react";
import { X, Trash2, ArrowRight, ShoppingBag, CheckCircle2 } from "lucide-react";
import { CATEGORIES } from "@/data/categories";

interface BasketDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  basket: string[];
  onRemoveItem: (id: string) => void;
  onClearBasket: () => void;
  onProceedToRequest: () => void;
}

export default function BasketDrawer({
  isOpen,
  onClose,
  basket,
  onRemoveItem,
  onClearBasket,
  onProceedToRequest,
}: BasketDrawerProps) {
  if (!isOpen) return null;

  const basketItems = CATEGORIES.filter((c) => basket.includes(c.id));

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex justify-end animate-in fade-in duration-200"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full sm:max-w-md bg-white h-full shadow-2xl flex flex-col animate-in slide-in-from-right duration-250"
      >
        {/* Drawer Header */}
        <div className="p-4 sm:p-5 border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-brick" />
            <h3 className="font-heading font-extrabold text-lg text-slate-900">
              Project Scope Basket
            </h3>
            <span className="text-xs bg-slate-100 text-slate-700 font-bold px-2 py-0.5 rounded-full">
              {basket.length}
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Drawer Body: Item List */}
        <div className="p-4 sm:p-5 flex-1 overflow-y-auto space-y-3">
          {basketItems.length === 0 ? (
            <div className="text-center py-12 space-y-3">
              <ShoppingBag className="w-12 h-12 text-slate-300 mx-auto" />
              <h4 className="font-heading font-bold text-base text-slate-700">Your basket is empty</h4>
              <p className="text-xs text-slate-500 max-w-xs mx-auto">
                Explore categories and click &quot;+ Add to Project&quot; to combine civil structure and modular interiors into one request.
              </p>
            </div>
          ) : (
            basketItems.map((item) => (
              <div
                key={item.id}
                className="p-3 rounded-xl border border-slate-200 bg-slate-50 hover:bg-white transition-colors flex items-center justify-between gap-3 shadow-xs"
              >
                <div className="space-y-0.5">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                    {item.pillar === "civil" ? "Civil" : "Interior"} &bull; {item.group}
                  </span>
                  <h5 className="font-bold text-xs sm:text-sm text-slate-900 line-clamp-1">{item.title}</h5>
                </div>

                <button
                  type="button"
                  onClick={() => onRemoveItem(item.id)}
                  className="p-1.5 text-slate-400 hover:text-red-600 transition-colors"
                  aria-label="Remove item"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))
          )}
        </div>

        {/* Drawer Footer Actions */}
        {basketItems.length > 0 && (
          <div className="p-4 sm:p-5 border-t border-slate-200 bg-slate-50 space-y-2.5">
            <button
              type="button"
              onClick={onProceedToRequest}
              className="w-full bg-brick hover:bg-brick-hover text-white py-3 px-4 rounded-xl font-bold text-sm shadow-sm transition-all flex items-center justify-center gap-2"
            >
              <span>Proceed to Unified Request ({basket.length} items)</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={onClearBasket}
              className="w-full py-2 text-xs font-semibold text-slate-500 hover:text-slate-800 transition-colors"
            >
              Clear all items
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
