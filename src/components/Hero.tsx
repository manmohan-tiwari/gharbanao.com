"use client";

import React, { useState, useEffect, useRef } from "react";
import { ArrowRight, MapPin, ChevronLeft, ChevronRight, CheckCircle2, ShieldCheck, Search } from "lucide-react";
import { LOCATION_DATA } from "@/data/categories";

interface HeroProps {
  location: string;
  onLocationChange: (loc: string) => void;
  onSelectPillar: (pillar: "civil" | "interior") => void;
}

const HERO_SLIDES = [
  {
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
    tag: "Civil Structure",
    tagColor: "bg-brick",
    city: "Indore • Super Corridor",
    title: "Turnkey Residential Villa",
    desc: "Foundation to slab casting, AAC block masonry & elevation",
    badge: "Milestone Contract"
  },
  {
    image: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1200&q=80",
    tag: "Interior & Finishing",
    tagColor: "bg-cobalt",
    city: "Bhopal • Arera Colony",
    title: "Modular Kitchen & Wardrobe Systems",
    desc: "BWP marine ply, anti-scratch acrylic & Blum soft-close fittings",
    badge: "Factory Direct Supply"
  },
  {
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80",
    tag: "POP & Lighting",
    tagColor: "bg-cobalt",
    city: "Jaipur • Vaishali Nagar",
    title: "Designer POP Ceilings & Lighting",
    desc: "Gypsum coves, magnetic tracks & warm dimmable LED ambiance",
    badge: "Verified Electricians"
  },
  {
    image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=80",
    tag: "Flooring & Woodwork",
    tagColor: "bg-cobalt",
    city: "Pune • Baner Hills",
    title: "Italian Marble & Teak Carpentry",
    desc: "Mirror floor polish, solid teak doors & architectural glass railings",
    badge: "Supervised Handover"
  },
  {
    image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80",
    tag: "Cooling & HVAC",
    tagColor: "bg-brick",
    city: "Delhi NCR • Gurugram",
    title: "Central VRV Cooling & Master Suites",
    desc: "Concealed line diffusers, acoustic ducting & multi-zone climate control",
    badge: "1 Point of Contact"
  }
];

export default function Hero({ location, onLocationChange, onSelectPillar }: HeroProps) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [locality, setLocality] = useState("");
  const autoPlayRef = useRef<NodeJS.Timeout | null>(null);

  const locInfo = LOCATION_DATA[location] || LOCATION_DATA["Indore"];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  useEffect(() => {
    autoPlayRef.current = setInterval(nextSlide, 4500);
    return () => {
      if (autoPlayRef.current) clearInterval(autoPlayRef.current);
    };
  }, []);

  const handleMouseEnter = () => {
    if (autoPlayRef.current) clearInterval(autoPlayRef.current);
  };

  const handleMouseLeave = () => {
    autoPlayRef.current = setInterval(nextSlide, 4500);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStart(e.targetTouches[0].clientX);
    if (autoPlayRef.current) clearInterval(autoPlayRef.current);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStart === null) return;
    const touchEnd = e.changedTouches[0].clientX;
    const diff = touchStart - touchEnd;
    if (diff > 40) nextSlide();
    if (diff < -40) prevSlide();
    setTouchStart(null);
    autoPlayRef.current = setInterval(nextSlide, 4500);
  };

  return (
    <section className="relative overflow-hidden pt-8 pb-12 sm:pt-12 sm:pb-16 bg-gradient-to-b from-white via-slate-50 to-slate-100 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Headline & Action Controls */}
          <div className="lg:col-span-7 space-y-6">
            {/* Location & Single Point of Contact Eyebrow */}
            <div className="inline-flex items-center gap-2 bg-orange-50 border border-orange-200/80 px-3.5 py-1.5 rounded-full text-xs font-bold text-brick">
              <ShieldCheck className="w-4 h-4 text-brick" />
              <span>Turnkey Coordination &bull; Single Point of Contact</span>
            </div>

            {/* Headline */}
            <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-[50px] font-extrabold text-slate-950 tracking-tight leading-[1.12]">
              Build, furnish, and finish your home with{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brick to-orange-600">
                one point of contact
              </span>
              .
            </h1>

            {/* Condensed Subtext */}
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed max-w-2xl">
              From foundation, rebar, and brickwork to modular kitchens, false ceilings, and central VRV cooling. We coordinate verified manufacturers, distributors, and site teams under a unified milestone proposal.
            </p>

            {/* Project Location Availability Box */}
            <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold text-slate-700">
                <MapPin className="w-4 h-4 text-brick" />
                <span>Select your project location to check supplier &amp; professional availability:</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <select
                  value={location}
                  onChange={(e) => onLocationChange(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm font-semibold text-slate-800 outline-none focus:border-brick"
                >
                  {Object.keys(LOCATION_DATA).map((loc) => (
                    <option key={loc} value={loc}>
                      {loc}, India
                    </option>
                  ))}
                </select>

                <input
                  type="text"
                  placeholder="Area / Locality (e.g. Vijay Nagar, Arera Colony)"
                  value={locality}
                  onChange={(e) => setLocality(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-800 outline-none focus:border-brick placeholder:text-slate-400"
                >
                </input>
              </div>

              {/* Dynamic Availability Metrics */}
              <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100 text-xs text-slate-600">
                <div className="flex items-center gap-3">
                  <span>
                    <strong className="text-brick font-extrabold">{locInfo.suppliers}</strong> Suppliers
                  </span>
                  <span>&bull;</span>
                  <span>
                    <strong className="text-cobalt font-extrabold">{locInfo.pros}</strong> Trade Pros
                  </span>
                </div>
                <div className="text-emerald-700 font-semibold bg-emerald-50 px-2 py-0.5 rounded border border-emerald-100">
                  {locInfo.sla}
                </div>
              </div>
            </div>

            {/* 4 Main Action Buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => onSelectPillar("civil")}
                className="flex items-center justify-center gap-2 bg-brick hover:bg-brick-hover text-white py-3 px-4 rounded-lg font-bold text-sm shadow-sm transition-all active:scale-[0.98]"
              >
                <span>Explore Civil Structure</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => onSelectPillar("interior")}
                className="flex items-center justify-center gap-2 bg-cobalt hover:bg-cobalt-hover text-white py-3 px-4 rounded-lg font-bold text-sm shadow-sm transition-all active:scale-[0.98]"
              >
                <span>Explore Interior &amp; Finishing</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href="#request-section"
                className="flex items-center justify-center gap-2 bg-white hover:bg-slate-50 text-slate-800 border border-slate-300 py-2.5 px-4 rounded-lg font-semibold text-xs sm:text-sm shadow-sm transition-all"
              >
                Request multiple products or services
              </a>

              <a
                href="#track-section"
                className="flex items-center justify-center gap-2 bg-slate-100 hover:bg-slate-200/80 text-slate-700 py-2.5 px-4 rounded-lg font-semibold text-xs sm:text-sm transition-all"
              >
                <Search className="w-3.5 h-3.5" />
                <span>Track an enquiry</span>
              </a>
            </div>
          </div>

          {/* Right Column: Horizontal Architectural Photo Carousel */}
          <div className="lg:col-span-5">
            <div
              className="relative bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-elevated"
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
            >
              {/* Slides Track */}
              <div className="relative w-full h-[280px] sm:h-[340px] overflow-hidden bg-slate-100">
                {HERO_SLIDES.map((slide, idx) => (
                  <div
                    key={idx}
                    className={`absolute inset-0 transition-opacity duration-500 ease-in-out ${
                      idx === currentSlide ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
                    }`}
                  >
                    <img
                      src={slide.image}
                      alt={slide.title}
                      className="w-full h-full object-cover object-center"
                      loading={idx === 0 ? "eager" : "lazy"}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-black/20" />

                    {/* Top Slide Tag */}
                    <span className={`absolute top-3 left-3 ${slide.tagColor} text-white text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded shadow-sm`}>
                      {slide.tag}
                    </span>

                    {/* Bottom Caption Overlay */}
                    <div className="absolute bottom-3 inset-x-3 text-white">
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <span className="text-[11px] font-bold text-orange-300 tracking-wider uppercase">
                          {slide.city}
                        </span>
                        <span className="text-[11px] font-bold bg-white/20 backdrop-blur-md px-2 py-0.5 rounded text-white border border-white/20">
                          {slide.badge}
                        </span>
                      </div>
                      <h3 className="font-heading text-lg sm:text-xl font-bold leading-snug drop-shadow-sm">
                        {slide.title}
                      </h3>
                      <p className="text-xs text-slate-200 line-clamp-1 drop-shadow-sm">
                        {slide.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Bottom Carousel Controls Bar */}
              <div className="flex items-center justify-between px-4 py-3 bg-white border-t border-slate-100">
                {/* Indicator Dots */}
                <div className="flex items-center gap-1.5">
                  {HERO_SLIDES.map((_, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setCurrentSlide(idx)}
                      className={`h-2 rounded-full transition-all duration-300 ${
                        idx === currentSlide ? "w-6 bg-cobalt" : "w-2 bg-slate-300 hover:bg-slate-400"
                      }`}
                      aria-label={`Go to slide ${idx + 1}`}
                    />
                  ))}
                </div>

                {/* Counter & Prev/Next Arrows */}
                <div className="flex items-center gap-2.5">
                  <span className="font-heading font-bold text-xs text-slate-500">
                    0{currentSlide + 1} / 0{HERO_SLIDES.length}
                  </span>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={prevSlide}
                      className="w-7 h-7 rounded bg-slate-100 hover:bg-cobalt hover:text-white transition-colors flex items-center justify-center text-slate-700 active:scale-95"
                      aria-label="Previous slide"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={nextSlide}
                      className="w-7 h-7 rounded bg-slate-100 hover:bg-cobalt hover:text-white transition-colors flex items-center justify-center text-slate-700 active:scale-95"
                      aria-label="Next slide"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
