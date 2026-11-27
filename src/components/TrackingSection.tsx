"use client";

import React, { useState } from "react";
import { Search, CheckCircle2, Clock, Calendar, ArrowRight, UserCheck, ShieldCheck } from "lucide-react";
import { DEMO_ENQUIRIES, TrackedEnquiry } from "@/data/categories";

interface TrackingSectionProps {
  currentRef: string;
}

const STAGES = [
  "Enquiry Logged",
  "Supplier & Pro Matching",
  "Proposal Prepared",
  "Customer Approval",
  "Mobilization & Execution",
  "Audited Handover"
];

export default function TrackingSection({ currentRef }: TrackingSectionProps) {
  const [searchRef, setSearchRef] = useState(currentRef || "GB-2026-1042");
  const [activeEnquiry, setActiveEnquiry] = useState<TrackedEnquiry | null>(
    DEMO_ENQUIRIES[currentRef] || DEMO_ENQUIRIES["GB-2026-1042"]
  );

  const handleSearch = (ref: string) => {
    setSearchRef(ref);
    if (DEMO_ENQUIRIES[ref]) {
      setActiveEnquiry(DEMO_ENQUIRIES[ref]);
    } else {
      // Create a temporary mock tracking record if user entered a custom ID
      setActiveEnquiry({
        ref: ref,
        name: "Valued Homeowner",
        phone: "+91 98260 XXXXX",
        email: "customer@gharbanao.com",
        location: "Indore",
        locality: "Project Site",
        date: "Today",
        scope: "Turnkey Civil & Interior Project Request",
        scopeType: "both",
        items: ["civ-mat-1", "int-work-4"],
        status: "Review",
        currentStageIdx: 0,
        assignedManager: "Er. Rajesh Verma (Lead Project Coordinator)",
        supplierMatches: [
          { name: "Verified Material Hub", role: "Structural Steel & Cement", location: "Industrial Zone", status: "Matching" }
        ],
        proMatches: [
          { name: "Certified Site Supervisor", role: "Stage Audit & Execution", status: "Allocating" }
        ],
        milestones: [
          { name: "1. Scope Verification & Site Visit", date: "Within 24 Hours", status: "in_progress", cost: "Pending BOQ" }
        ],
        proposal: {
          materialTotal: 0,
          laborTotal: 0,
          managementFee: 0,
          tax: 0,
          grandTotal: 0,
          validTill: "15 Days"
        }
      });
    }
  };

  return (
    <section id="track-section" className="py-12 sm:py-16 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10 space-y-2">
          <div className="inline-flex items-center gap-2 text-xs font-bold text-cobalt tracking-wider uppercase">
            <span className="w-5 h-0.5 bg-cobalt rounded-full" />
            <span>Real-time Transparency</span>
            <span className="w-5 h-0.5 bg-cobalt rounded-full" />
          </div>
          <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-950 tracking-tight">
            Track Your Project Enquiry
          </h2>
          <p className="text-sm text-slate-600">
            Check matching progress, proposals, milestone delivery dates, and site coordination.
          </p>

          {/* Quick Demo Chips */}
          <div className="flex items-center justify-center gap-2 pt-2">
            <span className="text-xs font-semibold text-slate-500">Try Live Demos:</span>
            {Object.keys(DEMO_ENQUIRIES).map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => handleSearch(r)}
                className={`text-xs font-bold px-2.5 py-1 rounded-full border transition-all ${
                  searchRef === r
                    ? "bg-cobalt text-white border-cobalt shadow-sm"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200 border-slate-200"
                }`}
              >
                {r}
              </button>
            ))}
          </div>
        </div>

        {/* Tracking Card */}
        {activeEnquiry && (
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 sm:p-8 max-w-4xl mx-auto shadow-sm space-y-8">
            {/* Top Info Banner */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Ref ID:</span>
                  <span className="font-heading font-extrabold text-lg text-brick">{activeEnquiry.ref}</span>
                  <span className="text-[11px] font-bold bg-blue-50 text-cobalt px-2 py-0.5 rounded border border-blue-200">
                    {activeEnquiry.status}
                  </span>
                </div>
                <h3 className="font-heading text-lg sm:text-xl font-bold text-slate-950">
                  {activeEnquiry.name} &bull; {activeEnquiry.location} ({activeEnquiry.locality})
                </h3>
                <p className="text-xs text-slate-600">{activeEnquiry.scope}</p>
              </div>

              <div className="bg-white p-3 rounded-xl border border-slate-200 text-xs space-y-1 shadow-sm flex-shrink-0">
                <span className="text-slate-500 block font-medium">Dedicated GharBanao Lead:</span>
                <div className="flex items-center gap-1.5 font-bold text-slate-900">
                  <UserCheck className="w-4 h-4 text-brick" />
                  <span>{activeEnquiry.assignedManager}</span>
                </div>
              </div>
            </div>

            {/* 6-Stage Progress Indicator */}
            <div className="space-y-3">
              <span className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                Current Coordination Stage
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
                {STAGES.map((stg, i) => {
                  const isDone = i < activeEnquiry.currentStageIdx;
                  const isCurrent = i === activeEnquiry.currentStageIdx;
                  return (
                    <div
                      key={i}
                      className={`p-3 rounded-xl border text-center transition-all flex flex-col justify-between h-20 ${
                        isDone
                          ? "bg-emerald-50 border-emerald-200 text-emerald-800"
                          : isCurrent
                          ? "bg-cobalt text-white border-cobalt shadow-sm"
                          : "bg-white border-slate-200 text-slate-400"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-bold uppercase">Stage 0{i + 1}</span>
                        {isDone ? (
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                        ) : isCurrent ? (
                          <Clock className="w-3.5 h-3.5 text-white animate-spin" />
                        ) : null}
                      </div>
                      <span className="text-[11px] font-bold leading-tight line-clamp-2">{stg}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Milestone Breakdown & Proposal Summary */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-slate-200">
              {/* Milestones Schedule */}
              <div className="bg-white rounded-xl border border-slate-200 p-4 space-y-3 shadow-sm">
                <h4 className="font-heading font-bold text-sm text-slate-900 flex items-center justify-between">
                  <span>Work Items &amp; Milestone Schedule</span>
                  <Calendar className="w-4 h-4 text-cobalt" />
                </h4>
                <div className="space-y-2">
                  {activeEnquiry.milestones.map((m, idx) => (
                    <div
                      key={idx}
                      className="flex items-center justify-between p-2.5 rounded-lg bg-slate-50 border border-slate-100 text-xs"
                    >
                      <div className="space-y-0.5">
                        <span className="font-bold text-slate-800 block">{m.name}</span>
                        <span className="text-[11px] text-slate-500">Target: {m.date}</span>
                      </div>
                      <span className="font-heading font-extrabold text-slate-900">{m.cost}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Proposal Financial Card */}
              <div className="bg-white rounded-xl border border-slate-200 p-4 space-y-3 shadow-sm flex flex-col justify-between">
                <div>
                  <h4 className="font-heading font-bold text-sm text-slate-900 flex items-center justify-between">
                    <span>Combined Proposal Summary</span>
                    <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  </h4>
                  <div className="divide-y divide-slate-100 text-xs py-2">
                    <div className="flex justify-between py-1.5 text-slate-600">
                      <span>Materials &amp; Supply:</span>
                      <span className="font-bold text-slate-900">
                        ₹ {activeEnquiry.proposal.materialTotal.toLocaleString("en-IN")}
                      </span>
                    </div>
                    <div className="flex justify-between py-1.5 text-slate-600">
                      <span>Certified Trade Labour &amp; Site Work:</span>
                      <span className="font-bold text-slate-900">
                        ₹ {activeEnquiry.proposal.laborTotal.toLocaleString("en-IN")}
                      </span>
                    </div>
                    <div className="flex justify-between py-1.5 text-slate-600">
                      <span>Coordination &amp; Engineering Audits:</span>
                      <span className="font-bold text-slate-900">
                        ₹ {activeEnquiry.proposal.managementFee.toLocaleString("en-IN")}
                      </span>
                    </div>
                    <div className="flex justify-between py-2 text-sm font-extrabold text-slate-950 pt-2">
                      <span>Total Milestone Contract:</span>
                      <span className="text-brick font-heading text-base">
                        ₹ {activeEnquiry.proposal.grandTotal.toLocaleString("en-IN")}
                      </span>
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => alert(`Proposal for ${activeEnquiry.ref} approved! Your project coordinator will contact you to initiate milestone 1.`)}
                  className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-2.5 px-4 rounded-lg font-bold text-xs transition-colors flex items-center justify-center gap-1.5"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Accept Proposal &amp; Schedule Site Visit</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
