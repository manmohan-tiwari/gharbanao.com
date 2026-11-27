import React from "react";
import { UserCheck, FileSpreadsheet, ShieldAlert } from "lucide-react";

export default function ValueStrip() {
  const values = [
    {
      num: "01",
      title: "Single Point of Contact",
      desc: "Supplier and contractor identities stay internal. You interact solely with your assigned GharBanao project engineer.",
      icon: UserCheck,
    },
    {
      num: "02",
      title: "Unified Milestone Proposal",
      desc: "Multiple materials, civil work, carpentry, and AC combined into one clear proposal with stage-wise pricing and timeline.",
      icon: FileSpreadsheet,
    },
    {
      num: "03",
      title: "Quality Inspected Handover",
      desc: "Strict quality audits for rebar tying, 72-hr pond testing, plumbing pressure checks, and millimeter-level joinery inspection.",
      icon: ShieldAlert,
    },
  ];

  return (
    <section className="bg-white border-b border-slate-200 py-8 sm:py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {values.map((v, i) => (
            <div key={i} className="flex items-start gap-4 p-4 rounded-xl hover:bg-slate-50 transition-colors">
              <span className="font-heading text-3xl font-extrabold text-brick leading-none flex-shrink-0">
                {v.num}
              </span>
              <div className="space-y-1">
                <h4 className="font-heading font-bold text-base text-slate-900">{v.title}</h4>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{v.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
