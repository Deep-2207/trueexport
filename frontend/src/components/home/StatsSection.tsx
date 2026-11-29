import React from 'react';
import { PackageCheck, Navigation, Sprout, Clock } from 'lucide-react';

export const StatsSection: React.FC = () => {
  const stats = [
    {
      icon: PackageCheck,
      value: '100%',
      label: 'Batch Lab Inspected',
      description: 'Tested for moisture, count/ounce, aflatoxin, and purity before port dispatch.',
    },
    {
      icon: Sprout,
      value: 'Gujarat',
      label: 'Single Origin Hub',
      description: 'Direct procurement from Saurashtra groundnut and Unjha spice mandis.',
    },
    {
      icon: Navigation,
      value: '2 Ports',
      label: 'Direct Vessel Dispatches',
      description: 'Container stuffing and customs clearance at Mundra and Kandla ports.',
    },
    {
      icon: Clock,
      value: '< 24h',
      label: 'Quotation Turnaround',
      description: 'Transparent FOB and CIF pricing tailored to buyer container requirements.',
    },
  ];

  return (
    <section className="relative -mt-10 z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-xl border border-gray-100 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
        {stats.map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <div
              key={idx}
              className="flex flex-col p-4 rounded-2xl hover:bg-[#F5F3EE]/60 transition-colors group"
            >
              <div className="w-12 h-12 rounded-xl bg-[#102A43]/5 group-hover:bg-[#D6A65D]/20 flex items-center justify-center text-[#102A43] group-hover:text-[#D6A65D] transition-colors mb-4">
                <Icon className="w-6 h-6" />
              </div>
              <div className="text-3xl font-extrabold text-[#102A43] font-['Manrope'] mb-1">
                {stat.value}
              </div>
              <div className="text-sm font-semibold text-[#263445] mb-1">
                {stat.label}
              </div>
              <div className="text-xs text-slate-500 leading-relaxed">
                {stat.description}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
