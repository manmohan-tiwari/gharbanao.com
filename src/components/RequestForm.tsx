"use client";

import React, { useState } from "react";
import { Send, CheckCircle2, UploadCloud, X, Plus, Sparkles, Building2 } from "lucide-react";
import { CATEGORIES } from "@/data/categories";

interface RequestFormProps {
  location: string;
  basket: string[];
  onRemoveBasketItem: (id: string) => void;
  onRequestSubmitted: (ref: string) => void;
}

export default function RequestForm({
  location,
  basket,
  onRemoveBasketItem,
  onRequestSubmitted,
}: RequestFormProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [locality, setLocality] = useState("");
  const [pillarType, setPillarType] = useState<"both" | "civil" | "interior">("both");
  const [workDetails, setWorkDetails] = useState("");
  const [area, setArea] = useState("");
  const [finishPref, setFinishPref] = useState("");
  const [serviceType, setServiceType] = useState("Complete Solution");
  const [timeline, setTimeline] = useState("Within 30–60 Days");
  const [budget, setBudget] = useState("₹ 10–25 Lakhs");
  const [files, setFiles] = useState<string[]>([]);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const basketCategories = CATEGORIES.filter((c) => basket.includes(c.id));

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const names = Array.from(e.target.files).map((f) => f.name);
      setFiles((prev) => [...prev, ...names]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone) {
      alert("Please enter your name and phone number.");
      return;
    }

    const ref = `GB-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    setSubmittedRef(ref);
    onRequestSubmitted(ref);
  };

  return (
    <section id="request-section" className="py-12 sm:py-16 bg-slate-100 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Summary Box */}
          <div className="lg:col-span-5 space-y-5">
            <div className="inline-flex items-center gap-2 text-xs font-bold text-brick tracking-wider uppercase">
              <span className="w-5 h-0.5 bg-brick rounded-full" />
              <span>Multi-Product &amp; Service Request</span>
            </div>
            <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-950 tracking-tight">
              One combined request for your entire home.
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Combine structural materials, civil labour, modular kitchen, POP ceilings, teak doors, and central cooling. Our engineering team prepares a single milestone proposal.
            </p>

            {/* Live Basket Items Attached */}
            <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm space-y-3">
              <div className="flex items-center justify-between text-xs font-bold text-slate-700">
                <span>Selected Items in Project Scope:</span>
                <span className="bg-brick text-white px-2 py-0.5 rounded-full text-[11px]">
                  {basket.length} Selected
                </span>
              </div>

              {basketCategories.length === 0 ? (
                <p className="text-xs text-slate-500 italic py-2">
                  No items selected yet. Click &quot;+ Add&quot; on any category card or type your requirements below.
                </p>
              ) : (
                <div className="flex flex-wrap gap-1.5 max-h-48 overflow-y-auto pr-1">
                  {basketCategories.map((item) => (
                    <span
                      key={item.id}
                      className="inline-flex items-center gap-1.5 text-xs bg-slate-100 text-slate-800 px-2.5 py-1 rounded-lg border border-slate-200 font-medium"
                    >
                      <span className="truncate max-w-[180px]">{item.title}</span>
                      <button
                        type="button"
                        onClick={() => onRemoveBasketItem(item.id)}
                        className="text-slate-400 hover:text-red-600"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Right Form Card */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-8 shadow-card">
              {submittedRef ? (
                <div className="text-center py-8 space-y-4 animate-in fade-in zoom-in-95 duration-300">
                  <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-sm">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>
                  <h3 className="font-heading text-2xl font-extrabold text-slate-900">
                    Enquiry Submitted Successfully!
                  </h3>
                  <p className="text-sm text-slate-600 max-w-md mx-auto">
                    Your request has been logged. Our engineering team in <strong>{location}</strong> will review details and match verified suppliers and trade specialists.
                  </p>

                  <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 max-w-sm mx-auto space-y-1">
                    <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                      Request Reference Number
                    </span>
                    <div className="font-heading text-2xl font-extrabold text-brick tracking-wider">
                      {submittedRef}
                    </div>
                  </div>

                  <div className="pt-2">
                    <a
                      href="#track-section"
                      className="inline-flex items-center gap-2 bg-cobalt hover:bg-cobalt-hover text-white text-xs sm:text-sm font-bold px-5 py-2.5 rounded-xl transition-all shadow-sm"
                    >
                      <span>Track this Enquiry Live</span>
                    </a>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Name & Phone */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Full Name <span className="text-brick">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Vikramaditya Sharma"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-900 outline-none focus:border-brick"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Mobile Phone <span className="text-brick">*</span>
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="+91 98260 11234"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-900 outline-none focus:border-brick"
                      />
                    </div>
                  </div>

                  {/* Email & Locality */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Email Address</label>
                      <input
                        type="email"
                        placeholder="vikram@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-900 outline-none focus:border-brick"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Locality / Area in {location}
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. Super Corridor, Scheme 151"
                        value={locality}
                        onChange={(e) => setLocality(e.target.value)}
                        className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-900 outline-none focus:border-brick"
                      />
                    </div>
                  </div>

                  {/* Scope Selector: Civil, Interior, Both */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Project Scope Scope Pillar
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      <button
                        type="button"
                        onClick={() => setPillarType("both")}
                        className={`py-2 px-3 rounded-lg text-xs font-bold border transition-all flex items-center justify-center gap-1.5 ${
                          pillarType === "both"
                            ? "bg-slate-900 text-white border-slate-900"
                            : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100"
                        }`}
                      >
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>Civil + Interior</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setPillarType("civil")}
                        className={`py-2 px-3 rounded-lg text-xs font-bold border transition-all flex items-center justify-center gap-1.5 ${
                          pillarType === "civil"
                            ? "bg-brick text-white border-brick"
                            : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100"
                        }`}
                      >
                        <Building2 className="w-3.5 h-3.5" />
                        <span>Civil Structure</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setPillarType("interior")}
                        className={`py-2 px-3 rounded-lg text-xs font-bold border transition-all flex items-center justify-center gap-1.5 ${
                          pillarType === "interior"
                            ? "bg-cobalt text-white border-cobalt"
                            : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100"
                        }`}
                      >
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>Interior &amp; Finish</span>
                      </button>
                    </div>
                  </div>

                  {/* Work Description */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Products or Work Required
                    </label>
                    <textarea
                      rows={2}
                      placeholder="e.g. G+2 villa construction, AAC blocks, modular kitchen in acrylic finish, false ceiling in hall, and 4 cassette ACs."
                      value={workDetails}
                      onChange={(e) => setWorkDetails(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-900 outline-none focus:border-brick"
                    />
                  </div>

                  {/* Area & Preferences */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Measurements / Approx Area
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. 2,400 sq.ft plot, 3BHK 1600 sq.ft"
                        value={area}
                        onChange={(e) => setArea(e.target.value)}
                        className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-900 outline-none focus:border-brick"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Design, Material or Finish Preferences
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. Italian marble, acrylic kitchen, warm coves"
                        value={finishPref}
                        onChange={(e) => setFinishPref(e.target.value)}
                        className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-900 outline-none focus:border-brick"
                      />
                    </div>
                  </div>

                  {/* Service Mode, Timeline, Budget */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Service Type</label>
                      <select
                        value={serviceType}
                        onChange={(e) => setServiceType(e.target.value)}
                        className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-semibold text-slate-800"
                      >
                        <option>Complete Solution</option>
                        <option>Supply Only</option>
                        <option>Installation Only</option>
                        <option>Repair &amp; Renovation</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Preferred Timeline</label>
                      <select
                        value={timeline}
                        onChange={(e) => setTimeline(e.target.value)}
                        className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-semibold text-slate-800"
                      >
                        <option>Immediate / Within 15 Days</option>
                        <option>Within 30–60 Days</option>
                        <option>2–4 Months</option>
                        <option>Planning Stage</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Budget Range</label>
                      <select
                        value={budget}
                        onChange={(e) => setBudget(e.target.value)}
                        className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-semibold text-slate-800"
                      >
                        <option>Under ₹ 5 Lakhs</option>
                        <option>₹ 5–10 Lakhs</option>
                        <option>₹ 10–25 Lakhs</option>
                        <option>₹ 25–50 Lakhs</option>
                        <option>₹ 50 Lakhs+</option>
                      </select>
                    </div>
                  </div>

                  {/* Drawings / Photo Upload */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Floor Plans, Site Drawings or Inspiration Photos (Optional)
                    </label>
                    <div className="border border-dashed border-slate-300 rounded-xl p-3 text-center bg-slate-50 hover:bg-slate-100/70 transition-colors cursor-pointer relative">
                      <input
                        type="file"
                        multiple
                        onChange={handleFileUpload}
                        className="absolute inset-0 opacity-0 cursor-pointer"
                      />
                      <UploadCloud className="w-5 h-5 text-slate-400 mx-auto mb-1" />
                      <span className="text-xs text-slate-600 font-medium">
                        Click or drag floor plans, architectural drawings, or inspiration images
                      </span>
                    </div>

                    {files.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 mt-2">
                        {files.map((f, i) => (
                          <span
                            key={i}
                            className="text-[11px] bg-slate-200 text-slate-700 px-2 py-0.5 rounded truncate max-w-[200px]"
                          >
                            {f}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="w-full bg-brick hover:bg-brick-hover text-white py-3.5 px-6 rounded-xl font-bold text-sm shadow-sm transition-all flex items-center justify-center gap-2 active:scale-[0.99] mt-2"
                  >
                    <Send className="w-4 h-4" />
                    <span>Submit Project Scope &amp; Receive Unified Proposal</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
