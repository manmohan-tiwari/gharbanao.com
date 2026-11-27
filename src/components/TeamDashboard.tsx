"use client";

import React, { useState } from "react";
import { UserCheck, Building2, Calculator, CheckCircle2, Send, FileSpreadsheet, Plus, Shield } from "lucide-react";
import { DEMO_ENQUIRIES, TrackedEnquiry } from "@/data/categories";

export default function TeamDashboard() {
  const [selectedRef, setSelectedRef] = useState("GB-2026-1042");
  const [enquiries, setEnquiries] = useState(DEMO_ENQUIRIES);

  const activeEnquiry = enquiries[selectedRef] || enquiries["GB-2026-1042"];

  const [marginPct, setMarginPct] = useState(12);

  const updateStatus = (newStatus: TrackedEnquiry["status"], stageIdx: number) => {
    setEnquiries((prev) => ({
      ...prev,
      [selectedRef]: {
        ...prev[selectedRef],
        status: newStatus,
        currentStageIdx: stageIdx,
      },
    }));
  };

  return (
    <section className="py-10 sm:py-14 bg-slate-900 text-slate-100 border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-800">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-orange-400 bg-orange-950/60 border border-orange-800/60 px-2.5 py-1 rounded-full uppercase tracking-wider">
              <Shield className="w-3.5 h-3.5" />
              <span>Internal Operations &bull; Staff Access Only</span>
            </div>
            <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-white">
              Enquiry Matching &amp; Unified Proposal Engine
            </h2>
            <p className="text-xs sm:text-sm text-slate-400">
              Supplier and professional identities stay internal. Your team coordinates all pricing, proposals, and schedules.
            </p>
          </div>

          {/* Quick Select Enquiry */}
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-slate-400">Select Enquiry:</span>
            {Object.keys(enquiries).map((refKey) => (
              <button
                key={refKey}
                type="button"
                onClick={() => setSelectedRef(refKey)}
                className={`text-xs font-bold px-3 py-1.5 rounded-lg transition-all ${
                  selectedRef === refKey
                    ? "bg-cobalt text-white shadow"
                    : "bg-slate-800 text-slate-300 hover:bg-slate-700"
                }`}
              >
                {refKey}
              </button>
            ))}
          </div>
        </div>

        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left: Active Enquiries Queue */}
          <div className="lg:col-span-4 bg-slate-800/80 border border-slate-700 rounded-xl p-4 space-y-3">
            <h4 className="font-heading font-bold text-sm text-white flex items-center justify-between">
              <span>Active Customer Enquiries</span>
              <span className="text-xs bg-slate-700 px-2 py-0.5 rounded text-slate-300">
                {Object.keys(enquiries).length} Active
              </span>
            </h4>

            <div className="space-y-2">
              {Object.values(enquiries).map((enq) => (
                <div
                  key={enq.ref}
                  onClick={() => setSelectedRef(enq.ref)}
                  className={`p-3 rounded-lg border cursor-pointer transition-all ${
                    selectedRef === enq.ref
                      ? "bg-slate-700/90 border-cobalt shadow-sm"
                      : "bg-slate-800/40 border-slate-700/60 hover:bg-slate-700/50"
                  }`}
                >
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="font-heading font-bold text-orange-400">{enq.ref}</span>
                    <span className="bg-slate-900 text-slate-300 px-2 py-0.5 rounded text-[10px] font-bold">
                      {enq.status}
                    </span>
                  </div>
                  <h5 className="font-bold text-sm text-white truncate">{enq.name}</h5>
                  <p className="text-xs text-slate-400 truncate">{enq.location} &bull; {enq.scope}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Coordination Workspace for Selected Enquiry */}
          <div className="lg:col-span-8 bg-slate-800/80 border border-slate-700 rounded-xl p-5 sm:p-6 space-y-6">
            {/* Header info */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-700">
              <div>
                <span className="text-xs font-bold text-slate-400 uppercase">Managing Project:</span>
                <h3 className="font-heading text-lg font-bold text-white">
                  {activeEnquiry.name} ({activeEnquiry.ref}) &bull; {activeEnquiry.location}
                </h3>
                <span className="text-xs text-slate-400">Phone: {activeEnquiry.phone} &bull; {activeEnquiry.email}</span>
              </div>

              {/* Status Update Control */}
              <div className="flex items-center gap-1.5 bg-slate-900 p-1.5 rounded-lg border border-slate-700">
                <span className="text-[11px] font-bold text-slate-400 px-2">Status:</span>
                <select
                  value={activeEnquiry.status}
                  onChange={(e) => {
                    const val = e.target.value as TrackedEnquiry["status"];
                    const stageMap: Record<string, number> = {
                      Review: 0,
                      Matching: 1,
                      Proposal: 2,
                      Approved: 3,
                      Active: 4,
                      Completed: 5,
                    };
                    updateStatus(val, stageMap[val] ?? 1);
                  }}
                  className="bg-slate-800 text-white text-xs font-bold rounded px-2 py-1 outline-none border border-slate-600"
                >
                  <option value="Review">1. Review</option>
                  <option value="Matching">2. Matching</option>
                  <option value="Proposal">3. Proposal</option>
                  <option value="Approved">4. Approved</option>
                  <option value="Active">5. Active</option>
                  <option value="Completed">6. Completed</option>
                </select>
              </div>
            </div>

            {/* Step 2 & 3: Supplier & Contractor Matching */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Suppliers Assigned */}
              <div className="bg-slate-900/70 border border-slate-700/80 rounded-lg p-3.5 space-y-2">
                <span className="text-xs font-bold text-orange-400 uppercase tracking-wider block">
                  Matched Material Suppliers (Internal)
                </span>
                <div className="space-y-1.5">
                  {activeEnquiry.supplierMatches.map((s, i) => (
                    <div key={i} className="p-2 rounded bg-slate-800/80 border border-slate-700 text-xs flex justify-between items-center">
                      <div>
                        <span className="font-bold text-slate-200 block">{s.name}</span>
                        <span className="text-[11px] text-slate-400">{s.role} &bull; {s.location}</span>
                      </div>
                      <span className="text-[10px] bg-slate-900 text-emerald-400 px-2 py-0.5 rounded border border-emerald-900 font-semibold">
                        {s.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Trade Pros & Engineers Assigned */}
              <div className="bg-slate-900/70 border border-slate-700/80 rounded-lg p-3.5 space-y-2">
                <span className="text-xs font-bold text-blue-400 uppercase tracking-wider block">
                  Trade Crews &amp; Site Supervisors (Internal)
                </span>
                <div className="space-y-1.5">
                  {activeEnquiry.proMatches.map((p, i) => (
                    <div key={i} className="p-2 rounded bg-slate-800/80 border border-slate-700 text-xs flex justify-between items-center">
                      <div>
                        <span className="font-bold text-slate-200 block">{p.name}</span>
                        <span className="text-[11px] text-slate-400">{p.role}</span>
                      </div>
                      <span className="text-[10px] bg-slate-900 text-blue-400 px-2 py-0.5 rounded border border-blue-900 font-semibold">
                        {p.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Step 4 & 5: Combined Proposal & Margin Builder */}
            <div className="bg-slate-900/80 border border-slate-700 rounded-lg p-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-300 uppercase tracking-wider">
                  Proposal Margin &amp; Service Fee Configuration
                </span>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-slate-400">Margin:</span>
                  <select
                    value={marginPct}
                    onChange={(e) => setMarginPct(Number(e.target.value))}
                    className="bg-slate-800 border border-slate-600 rounded px-2 py-0.5 text-xs text-white"
                  >
                    <option value={8}>8% (Standard High Volume)</option>
                    <option value={10}>10%</option>
                    <option value={12}>12% (Recommended Turnkey)</option>
                    <option value={15}>15% (Full Architecture &amp; BIM)</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs pt-1">
                <div className="bg-slate-800 p-2.5 rounded border border-slate-700">
                  <span className="text-slate-400 block">Material Base:</span>
                  <span className="font-bold text-white text-sm">
                    ₹ {activeEnquiry.proposal.materialTotal.toLocaleString("en-IN")}
                  </span>
                </div>
                <div className="bg-slate-800 p-2.5 rounded border border-slate-700">
                  <span className="text-slate-400 block">Trade Labor:</span>
                  <span className="font-bold text-white text-sm">
                    ₹ {activeEnquiry.proposal.laborTotal.toLocaleString("en-IN")}
                  </span>
                </div>
                <div className="bg-slate-800 p-2.5 rounded border border-slate-700">
                  <span className="text-slate-400 block">Coordination ({marginPct}%):</span>
                  <span className="font-bold text-orange-400 text-sm">
                    ₹ {Math.round((activeEnquiry.proposal.materialTotal + activeEnquiry.proposal.laborTotal) * (marginPct / 100)).toLocaleString("en-IN")}
                  </span>
                </div>
                <div className="bg-slate-800 p-2.5 rounded border border-slate-700">
                  <span className="text-slate-400 block">Grand Proposal:</span>
                  <span className="font-bold text-emerald-400 text-sm">
                    ₹ {activeEnquiry.proposal.grandTotal.toLocaleString("en-IN")}
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => alert(`Combined proposal generated & dispatched to ${activeEnquiry.email} via WhatsApp & Email!`)}
                  className="bg-cobalt hover:bg-cobalt-hover text-white text-xs font-bold px-4 py-2 rounded-lg transition-colors flex items-center gap-1.5"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Send Proposal to Customer</span>
                </button>
                <button
                  type="button"
                  onClick={() => alert(`PDF Proposal for ${activeEnquiry.ref} generated with milestone schedule & internal trade concealment.`)}
                  className="bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-600 text-xs font-bold px-4 py-2 rounded-lg transition-colors flex items-center gap-1.5"
                >
                  <FileSpreadsheet className="w-3.5 h-3.5" />
                  <span>Download Internal BOQ</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
