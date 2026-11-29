import React from 'react';
import { FileCheck2, FlaskConical, PackageCheck, Anchor, ArrowRight } from 'lucide-react';

export const BusinessProcess: React.FC = () => {
  const steps = [
    {
      num: '01',
      icon: FileCheck2,
      title: 'RFQ & Spec Alignment',
      description:
        'Submit commodity specifications, requested volumes (FCL/LCL), target delivery port, and preferred packaging requirements.',
    },
    {
      num: '02',
      icon: FlaskConical,
      title: 'Lab Testing & Sampling',
      description:
        'We supply certified lab test analyses and physical samples for buyer laboratory validation prior to contract signing.',
    },
    {
      num: '03',
      icon: PackageCheck,
      title: 'Production & Inspection',
      description:
        'Cargo is sourced, graded, packed into export-grade pallets or sacks, and inspected for moisture and compliance.',
    },
    {
      num: '04',
      icon: Anchor,
      title: 'Port Stuffing & Shipping',
      description:
        'Customs clearance at Cochin or Nhava Sheva port, Bill of Lading (B/L) issuance, and continuous maritime voyage tracking.',
    },
  ];

  return (
    <section id="process" className="py-24 bg-[#102A43] text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_50%,#1e3a5f,transparent_60%)] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-[#D6A65D] text-xs font-bold uppercase tracking-wider">
            Operational Blueprint
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-['Manrope'] text-white">
            Structured 4-Step Export Workflow
          </h2>
          <p className="text-base text-slate-300">
            From initial quotation to port delivery, our transparent workflow eliminates operational bottlenecks and guarantees compliance.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <div
                key={idx}
                className="relative bg-white/5 backdrop-blur-md rounded-3xl p-7 border border-white/10 hover:border-[#D6A65D]/40 transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-3xl font-black font-['Manrope'] text-[#D6A65D]">
                      {step.num}
                    </span>
                    <div className="w-11 h-11 rounded-xl bg-white/10 flex items-center justify-center text-[#D6A65D] group-hover:scale-110 transition-transform">
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>

                  <h3 className="text-lg font-bold font-['Manrope'] text-white mb-2.5">
                    {step.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {step.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-xs text-slate-400">
                  <span>Phase {idx + 1}</span>
                  <ArrowRight className="w-4 h-4 text-[#D6A65D] group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
