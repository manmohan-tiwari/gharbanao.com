import React from "react";
import { ShieldCheck, MapPin, Phone, Mail } from "lucide-react";
import { LOCATION_DATA } from "@/data/categories";

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-400 py-12 sm:py-16 border-t border-slate-900 pb-20 md:pb-12 text-xs sm:text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Col 1: Brand */}
          <div className="space-y-3 md:col-span-1">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded bg-brick flex items-center justify-center text-white font-bold text-base">
                GB
              </div>
              <span className="font-heading font-extrabold text-xl text-white tracking-tight">
                Ghar<span className="text-brick">Banao</span>
              </span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              India&apos;s unified construction, modular interior, and central cooling platform. Single milestone contract with dedicated engineering supervision.
            </p>
            <div className="flex items-center gap-2 text-xs font-semibold text-emerald-400 pt-1">
              <ShieldCheck className="w-4 h-4" />
              <span>Internal Supplier &amp; Professional Privacy</span>
            </div>
          </div>

          {/* Col 2: Civil Structure */}
          <div className="space-y-2.5">
            <h4 className="font-heading font-bold text-sm text-white uppercase tracking-wider">
              Civil Structure
            </h4>
            <ul className="space-y-1.5 text-xs">
              <li>Cement, TMT Steel &amp; Aggregates</li>
              <li>AAC Blocks &amp; Brickwork</li>
              <li>Foundation &amp; Machine Excavation</li>
              <li>Waterproofing &amp; 72-hr Pond Test</li>
              <li>Plastering &amp; Concrete Screeds</li>
              <li>Civil &amp; Structural Engineers</li>
            </ul>
          </div>

          {/* Col 3: Interior & Finishing */}
          <div className="space-y-2.5">
            <h4 className="font-heading font-bold text-sm text-white uppercase tracking-wider">
              Interior &amp; Finishing
            </h4>
            <ul className="space-y-1.5 text-xs">
              <li>Modular Kitchens &amp; Wardrobes</li>
              <li>POP Ceilings &amp; Magnetic Tracks</li>
              <li>Italian Marble &amp; Teak Carpentry</li>
              <li>Curtains &amp; Motorized Window Drapes</li>
              <li>Central VRV Cooling &amp; Cassette AC</li>
              <li>Glass &amp; Custom Metal Railings</li>
            </ul>
          </div>

          {/* Col 4: Service Locations & Contact */}
          <div className="space-y-2.5">
            <h4 className="font-heading font-bold text-sm text-white uppercase tracking-wider">
              Service Locations
            </h4>
            <div className="flex flex-wrap gap-1.5 text-[11px]">
              {Object.keys(LOCATION_DATA).map((city) => (
                <span key={city} className="bg-slate-900 border border-slate-800 px-2.5 py-1 rounded text-slate-300 font-medium">
                  {city}
                </span>
              ))}
            </div>
            <div className="pt-3 space-y-1.5 text-xs text-slate-300">
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-brick" />
                <span>+91 98260 11234 (Project Helpline)</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-cobalt" />
                <span>contact@gharbanao.com</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Strip */}
        <div className="pt-8 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <span>&copy; {new Date().getFullYear()} GharBanao.com &bull; All Rights Reserved.</span>
          <span>Indore &bull; Bhopal &bull; Ujjain &bull; Jaipur &bull; Pune &bull; Delhi NCR &bull; Bengaluru</span>
        </div>
      </div>
    </footer>
  );
}
