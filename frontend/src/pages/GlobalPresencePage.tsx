import React from 'react';
import { InteractiveGlobe } from '../components/globe/InteractiveGlobe';
import { Globe } from 'lucide-react';

export const GlobalPresencePage: React.FC = () => {
  return (
    <div className="pt-24 pb-20 bg-[#F5F3EE]">
      {/* Header */}
      <section className="bg-[#102A43] text-white py-16 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="max-w-7xl mx-auto text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 text-[#D6A65D] text-xs font-bold uppercase tracking-wider">
            <Globe className="w-3.5 h-3.5" />
            Maritime Corridors
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold font-['Manrope']">
            Global Trade Presence
          </h1>
          <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto">
            Interactive visualization of Trueway Exports shipping corridors connecting Gujarat&apos;s Mundra and Kandla ports to international trade hubs.
          </p>
        </div>
      </section>

      {/* 3D Earth Showcase */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <InteractiveGlobe />
      </section>

      {/* Trade Corridors Details */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-3xl border border-gray-200/80 shadow-md space-y-2">
            <div className="text-xs font-bold uppercase tracking-wider text-[#D6A65D]">Short Sea Transit</div>
            <h3 className="text-lg font-bold text-[#102A43]">Middle East (GCC)</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              3 to 5 days transit time to Jebel Ali (UAE), Shuwaikh (Kuwait), Dammam (KSA), and Hamad Port (Qatar). Ideal for fresh and edible peanut shipments.
            </p>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-gray-200/80 shadow-md space-y-2">
            <div className="text-xs font-bold uppercase tracking-wider text-[#356859]">High Volume Corridors</div>
            <h3 className="text-lg font-bold text-[#102A43]">Southeast Asia</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Serving industrial peanut crushing mills, confectioners, and spice processors across Vietnam, Indonesia, Malaysia, and Singapore.
            </p>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-gray-200/80 shadow-md space-y-2">
            <div className="text-xs font-bold uppercase tracking-wider text-[#102A43]">Premium Standard</div>
            <h3 className="text-lg font-bold text-[#102A43]">Europe Gateway</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Direct container vessels to Rotterdam and Antwerp with rigorous European Union Aflatoxin and pesticide residue certifications.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};
