import React from 'react';
import { Award, ShieldAlert, Navigation, Handshake, CheckCircle } from 'lucide-react';

export const WhyChooseUs: React.FC = () => {
  const reasons = [
    {
      icon: Award,
      title: 'Gujarat Origin Advantage',
      description:
        'Sourced at the very epicenter: Saurashtra for high-oil sweet groundnuts (Magfadi) and Unjha for world-benchmark cumin and coriander seeds.',
    },
    {
      icon: ShieldAlert,
      title: 'Sortex & Aflatoxin Control',
      description:
        'Every export lot is processed through modern Sortex optical sorters and third-party laboratory tested for purity and international food standards.',
    },
    {
      icon: Navigation,
      title: 'Strategic Port Proximity',
      description:
        'Located near India’s largest container hubs—Mundra and Kandla ports—allowing rapid stuffing, reduced domestic transit time, and lower freight overheads.',
    },
    {
      icon: Handshake,
      title: 'Agile Startup Dedication',
      description:
        'No corporate bureaucracy. We offer direct founder involvement, customized packaging, sample dispatch, and complete transparency on every container.',
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#102A43]/5 text-[#102A43] text-xs font-bold uppercase tracking-wider">
            <CheckCircle className="w-3.5 h-3.5 text-[#D6A65D]" />
            Why Partner With Us
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#102A43] font-['Manrope']">
            Your Dedicated Gujarat Commodity Export Partner
          </h2>
          <p className="text-base text-slate-600">
            Committed to establishing long-term overseas partnerships by delivering genuine quality and honest trade communication.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {reasons.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="p-7 rounded-3xl bg-[#F5F3EE] hover:bg-white border border-transparent hover:border-gray-200 transition-all duration-300 hover:shadow-xl group flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-[#102A43] text-[#D6A65D] flex items-center justify-center mb-6 shadow-md group-hover:scale-110 transition-transform">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold font-['Manrope'] text-[#102A43] mb-3">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-gray-200/60 text-xs font-semibold text-[#D6A65D] flex items-center gap-1">
                  Verified Standard &rarr;
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
