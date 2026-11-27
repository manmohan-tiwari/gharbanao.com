"use client";

import React, { useRef, useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { CategoryItem } from "@/data/categories";
import CategoryCard from "./CategoryCard";

interface CategoryCarouselProps {
  title: string;
  items: CategoryItem[];
  basket: string[];
  onSelectCategory: (item: CategoryItem) => void;
  onToggleBasket: (id: string) => void;
}

export default function CategoryCarousel({
  title,
  items,
  basket,
  onSelectCategory,
  onToggleBasket,
}: CategoryCarouselProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);
  const [hasMoved, setHasMoved] = useState(false);
  const autoGlideRef = useRef<NodeJS.Timeout | null>(null);

  const scroll = (direction: "left" | "right") => {
    if (!containerRef.current) return;
    const scrollAmount = containerRef.current.clientWidth * 0.75;
    containerRef.current.scrollBy({
      left: direction === "right" ? scrollAmount : -scrollAmount,
      behavior: "smooth",
    });
  };

  // Auto-glide
  const startAutoGlide = () => {
    if (autoGlideRef.current) clearInterval(autoGlideRef.current);
    autoGlideRef.current = setInterval(() => {
      if (!containerRef.current) return;
      const { scrollLeft, scrollWidth, clientWidth } = containerRef.current;
      if (scrollWidth <= clientWidth + 10) return;

      if (scrollLeft >= scrollWidth - clientWidth - 10) {
        containerRef.current.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        containerRef.current.scrollBy({ left: 310, behavior: "smooth" });
      }
    }, 5500);
  };

  const stopAutoGlide = () => {
    if (autoGlideRef.current) {
      clearInterval(autoGlideRef.current);
      autoGlideRef.current = null;
    }
  };

  useEffect(() => {
    startAutoGlide();
    return () => stopAutoGlide();
  }, []);

  // Desktop drag-to-scroll handlers
  const handleMouseDown = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    setIsDragging(true);
    setHasMoved(false);
    setStartX(e.pageX - containerRef.current.offsetLeft);
    setScrollLeft(containerRef.current.scrollLeft);
    stopAutoGlide();
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || !containerRef.current) return;
    e.preventDefault();
    const x = e.pageX - containerRef.current.offsetLeft;
    const walk = (x - startX) * 1.3;
    if (Math.abs(walk) > 4) setHasMoved(true);
    containerRef.current.scrollLeft = scrollLeft - walk;
  };

  const handleMouseUp = () => {
    setIsDragging(false);
    startAutoGlide();
  };

  return (
    <div className="mb-10 sm:mb-12">
      {/* Subcategory Header */}
      <div className="flex items-center justify-between pb-2.5 mb-3.5 border-b border-slate-200 gap-3">
        <div className="flex items-baseline gap-2.5">
          <h4 className="font-heading font-bold text-base sm:text-lg text-slate-900 tracking-tight">
            {title}
          </h4>
          <span className="text-[11px] font-semibold text-slate-500 bg-slate-100 border border-slate-200 px-2 py-0.5 rounded">
            {items.length} Options
          </span>
        </div>

        {/* Carousel Arrow Controls */}
        <div className="flex items-center gap-1.5">
          <span className="hidden md:inline text-[11px] font-medium text-slate-400 mr-1.5">
            Slide / Swipe →
          </span>
          <button
            type="button"
            onClick={() => {
              scroll("left");
              stopAutoGlide();
            }}
            className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-white hover:bg-cobalt hover:text-white border border-slate-200 text-slate-700 flex items-center justify-center transition-all shadow-sm active:scale-95"
            aria-label="Previous items"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => {
              scroll("right");
              stopAutoGlide();
            }}
            className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-white hover:bg-cobalt hover:text-white border border-slate-200 text-slate-700 flex items-center justify-center transition-all shadow-sm active:scale-95"
            aria-label="Next items"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Horizontal Carousel Viewport */}
      <div
        ref={containerRef}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseEnter={stopAutoGlide}
        onMouseLeave={handleMouseUp}
        onTouchStart={stopAutoGlide}
        onTouchEnd={startAutoGlide}
        className={`flex gap-4 sm:gap-5 overflow-x-auto pb-4 pt-1 px-0.5 snap-x snap-mandatory scroll-smooth cursor-grab select-none no-scrollbar ${
          isDragging ? "cursor-grabbing scroll-auto" : ""
        }`}
      >
        {items.map((item) => (
          <CategoryCard
            key={item.id}
            item={item}
            isInBasket={basket.includes(item.id)}
            onSelect={(selected) => {
              if (!hasMoved) onSelectCategory(selected);
            }}
            onToggleBasket={onToggleBasket}
          />
        ))}
      </div>
    </div>
  );
}
