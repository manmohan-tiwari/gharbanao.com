"use client";

import React, { useState } from "react";
import { MapPin, Phone, ShieldCheck, ShoppingBag, Menu, X, ArrowRight, UserCheck, Layers } from "lucide-react";
import { LOCATION_DATA } from "@/data/categories";

interface HeaderProps {
  location: string;
  onLocationChange: (loc: string) => void;
  basketCount: number;
  onOpenBasket: () => void;
  activeView: "customer" | "team";
  onViewChange: (view: "customer" | "team") => void;
}

export default function Header({
  location,
  onLocationChange,
  basketCount,
  onOpenBasket,
  activeView,
  onViewChange,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const locInfo = LOCATION_DATA[location] || LOCATION_DATA["Indore"];

  return (
    <>
      {/* Top Value Strip */}
      <div className="bg-slate-900 text-slate-300 text-xs py-2 px-4 border-b border-slate-800">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 truncate">
            <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-pulse flex-shrink-0" />
            <span className="truncate">
              <strong>GharBanao One-Contact Promise:</strong> Supplier &amp; contractor details stay internal. Your dedicated engineer coordinates end-to-end.
            </span>
          </div>
          <div className="hidden sm:flex items-center gap-4 flex-shrink-0 font-medium">
            <span className="text-slate-400">SLA: {locInfo.sla}</span>
            <span className="text-slate-600">|</span>
            <a href="tel:+919826011234" className="hover:text-white transition-colors flex items-center gap-1.5">
              <Phone className="w-3.5 h-3.5 text-brick" />
              <span>+91 98260 11234</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-sm transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 sm:h-20 flex items-center justify-between gap-3">
          {/* Brand Logo */}
          <div className="flex items-center gap-3">
            <a href="#" className="flex items-center gap-2 group">
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-brick flex items-center justify-center text-white font-bold text-lg shadow-sm group-hover:scale-105 transition-transform">
                GB
              </div>
              <div className="flex flex-col">
                <span className="font-heading font-extrabold text-xl sm:text-2xl text-slate-950 tracking-tight leading-none">
                  Ghar<span className="text-brick">Banao</span>
                </span>
                <span className="text-[10px] sm:text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                  Civil &bull; Interior &bull; Turnkey
                </span>
              </div>
            </a>

            {/* Location Selector Pill */}
            <div className="hidden md:flex items-center gap-1.5 bg-slate-100 hover:bg-slate-200/80 transition-colors px-3 py-1.5 rounded-full border border-slate-200 text-xs font-semibold text-slate-800 ml-3">
              <MapPin className="w-3.5 h-3.5 text-brick flex-shrink-0" />
              <select
                value={location}
                onChange={(e) => onLocationChange(e.target.value)}
                className="bg-transparent border-none outline-none cursor-pointer pr-1 text-xs font-semibold text-slate-800"
              >
                {Object.keys(LOCATION_DATA).map((loc) => (
                  <option key={loc} value={loc}>
                    {loc}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Center Navigation Links (Desktop) */}
          <nav className="hidden lg:flex items-center gap-6 text-sm font-semibold text-slate-700">
            <a href="#categories" className="hover:text-brick transition-colors">Categories</a>
            <a href="#process" className="hover:text-brick transition-colors">How It Works</a>
            <a href="#request-section" className="hover:text-brick transition-colors">Request Quote</a>
            <a href="#track-section" className="hover:text-brick transition-colors">Track Enquiry</a>
          </nav>

          {/* Right Action Controls */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* View Switcher: Customer vs Team Dashboard */}
            <div className="bg-slate-100 p-0.5 rounded-lg border border-slate-200 flex items-center text-xs font-bold">
              <button
                type="button"
                onClick={() => onViewChange("customer")}
                className={`px-2.5 py-1.5 rounded-md transition-all flex items-center gap-1 ${
                  activeView === "customer"
                    ? "bg-white text-slate-900 shadow-sm"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                <Layers className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Portal</span>
              </button>
              <button
                type="button"
                onClick={() => onViewChange("team")}
                className={`px-2.5 py-1.5 rounded-md transition-all flex items-center gap-1 ${
                  activeView === "team"
                    ? "bg-cobalt text-white shadow-sm"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                <UserCheck className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Team CRM</span>
              </button>
            </div>

            {/* Project Basket Button */}
            <button
              type="button"
              onClick={onOpenBasket}
              className="relative flex items-center gap-1.5 bg-slate-900 hover:bg-slate-800 text-white px-3 sm:px-3.5 py-1.5 sm:py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all shadow-sm active:scale-95"
            >
              <ShoppingBag className="w-4 h-4 text-orange-400" />
              <span className="hidden sm:inline">Project Scope</span>
              <span className="inline-flex items-center justify-center bg-brick text-white text-[11px] font-extrabold w-5 h-5 rounded-full ml-0.5">
                {basketCount}
              </span>
            </button>

            {/* Mobile Hamburger Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg text-slate-700 hover:bg-slate-100 transition-colors"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Dropdown */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-b border-slate-200 px-4 py-4 space-y-3 animate-in fade-in slide-in-from-top-2 duration-200">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Project Location</span>
              <div className="flex items-center gap-1.5 bg-slate-100 px-3 py-1 rounded-full text-xs font-semibold text-slate-800">
                <MapPin className="w-3.5 h-3.5 text-brick" />
                <select
                  value={location}
                  onChange={(e) => onLocationChange(e.target.value)}
                  className="bg-transparent border-none outline-none font-semibold text-slate-800"
                >
                  {Object.keys(LOCATION_DATA).map((loc) => (
                    <option key={loc} value={loc}>
                      {loc}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <nav className="flex flex-col gap-2 font-semibold text-slate-800 text-sm">
              <a
                href="#categories"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 px-3 rounded-lg hover:bg-slate-50"
              >
                Explore Categories (Civil &amp; Interior)
              </a>
              <a
                href="#process"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 px-3 rounded-lg hover:bg-slate-50"
              >
                How It Works &amp; Coordination
              </a>
              <a
                href="#request-section"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 px-3 rounded-lg hover:bg-slate-50"
              >
                Request Multiple Items Quote
              </a>
              <a
                href="#track-section"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 px-3 rounded-lg hover:bg-slate-50"
              >
                Track Live Enquiry
              </a>
              <a
                href="tel:+919826011234"
                className="py-2 px-3 rounded-lg bg-orange-50 text-brick font-bold flex items-center justify-between"
              >
                <span>Call Project Coordinator</span>
                <Phone className="w-4 h-4" />
              </a>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
