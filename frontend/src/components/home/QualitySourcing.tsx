import React from 'react';
import { Microscope, ShieldCheck, Box, ThermometerSnowflake } from 'lucide-react';

export const QualitySourcing: React.FC = () => {
  const pillars = [
    {
      icon: Microscope,
      title: 'Certified Laboratory Analysis',
      desc: 'Moisture, mesh size, silica purity, and iodine number are validated with ISO-accredited lab reports accompanying each commercial invoice.',
    },
    {
      icon: Box,
      title: 'Heavy-Duty Export Packaging',
      desc: 'Multi-ply paper bags with HDPE liners, 1000 Kg UV-stabilized jumbo sacks with palletization, and custom-branded stenciling.',
    },
    {
      icon: ThermometerSnowflake,
      title: 'Cold-Chain Reefer Management',
      desc: 'For agricultural perishables like Cavendish bananas and fresh coconuts, temperatures and humidity are controlled throughout maritime transit.',
    },
    {
      icon: ShieldCheck,
      title: 'Phytosanitary & Customs Clearance',
      desc: 'Complete government documentation, including Fumigation Certificates, Certificate of Origin, and Plant Quarantine clearances.',
    },
  ];

  return (
    <section className="py-20 bg-[#F5F3EE]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-gray-200/80 shadow-lg">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#356859]/10 text-[#356859] text-xs font-bold uppercase tracking-wider">
                <ShieldCheck className="w-3.5 h-3.5" />
                Uncompromising Standards
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#102A43] font-['Manrope'] leading-tight">
                Quality Assurance & Origin Sourcing
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                We believe that long-term international trade relationships are built upon rigorous batch consistency. Our on-site sourcing inspectors monitor grading at the processing level before goods arrive at the container freight station.
              </p>
              <div className="p-4 rounded-2xl bg-[#F5F3EE] border border-gray-200/60 text-xs text-slate-700">
                <strong className="text-[#102A43] block mb-1">Our Quality Guarantee:</strong>
                Zero deviation from agreed contract specifications. Samples and specifications are retained and cross-matched against every vessel bill of lading.
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {pillars.map((pillar, idx) => {
                const Icon = pillar.icon;
                return (
                  <div key={idx} className="p-5 rounded-2xl bg-[#F5F3EE]/70 border border-gray-100 hover:bg-[#F5F3EE] transition-colors">
                    <div className="w-10 h-10 rounded-xl bg-[#356859] text-white flex items-center justify-center mb-3.5 shadow-sm">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-base font-bold text-[#102A43] font-['Manrope'] mb-1.5">
                      {pillar.title}
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {pillar.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
