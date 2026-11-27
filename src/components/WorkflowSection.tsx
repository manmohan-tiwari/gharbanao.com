import React from "react";
import { ClipboardList, Users2, ShieldCheck, FileCheck, Hammer, Award } from "lucide-react";

export default function WorkflowSection() {
  const steps = [
    {
      num: "01",
      icon: ClipboardList,
      title: "Submit Scope",
      desc: "Select multiple materials, civil work, or interior services in one combined enquiry."
    },
    {
      num: "02",
      icon: Users2,
      title: "Internal Match",
      desc: "We match your request with vetted manufacturers, distributors, and certified trade crews."
    },
    {
      num: "03",
      icon: ShieldCheck,
      title: "Availability & Sizing",
      desc: "Our engineers check supplier inventory, lead times, structural drawings, and site access."
    },
    {
      num: "04",
      icon: FileCheck,
      title: "Combined Proposal",
      desc: "Receive one transparent proposal with milestone payments, itemized quantities, and delivery schedules."
    },
    {
      num: "05",
      icon: Hammer,
      title: "Coordinated Execution",
      desc: "Material supply, delivery, and work crews are synced by your dedicated GharBanao engineer."
    },
    {
      num: "06",
      icon: Award,
      title: "Audit & Handover",
      desc: "Stage-wise quality inspection before final sign-off and warranty certificate handover."
    }
  ];

  return (
    <section id="process" className="py-12 sm:py-16 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12 space-y-2">
          <div className="inline-flex items-center gap-2 text-xs font-bold text-brick tracking-wider uppercase">
            <span className="w-5 h-0.5 bg-brick rounded-full" />
            <span>Coordinated Project Coordination</span>
            <span className="w-5 h-0.5 bg-brick rounded-full" />
          </div>
          <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-950 tracking-tight">
            From Enquiry to Coordinated Handover
          </h2>
          <p className="text-sm text-slate-600">
            Whether you order a single product or complete turnkey construction, your experience remains simple and centralized.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {steps.map((s, i) => {
            const Icon = s.icon;
            return (
              <div
                key={i}
                className="relative bg-slate-50 hover:bg-white border border-slate-200 hover:border-slate-300 rounded-xl p-5 transition-all shadow-sm group space-y-3"
              >
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-lg bg-white border border-slate-200 flex items-center justify-center text-cobalt group-hover:bg-cobalt group-hover:text-white transition-colors shadow-sm">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="font-heading font-extrabold text-2xl text-slate-300 group-hover:text-brick transition-colors">
                    {s.num}
                  </span>
                </div>
                <h4 className="font-heading font-bold text-base text-slate-900">{s.title}</h4>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{s.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
