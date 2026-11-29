import React from 'react';
import { ArrowDownLeft, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';

export const ImportsPage: React.FC = () => {
  return (
    <div className="pt-24 pb-20 bg-[#F5F3EE]">
      {/* Header */}
      <section className="bg-[#102A43] text-white py-16 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="max-w-7xl mx-auto text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 text-[#D6A65D] text-xs font-bold uppercase tracking-wider">
            <ArrowDownLeft className="w-3.5 h-3.5" />
            Inbound Sourcing & Logistics
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold font-['Manrope']">
            Import Sourcing into India
          </h1>
          <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto">
            Facilitating reliable raw material and agro imports into India via Mundra and Kandla ports for domestic manufacturers and food processors.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <span className="text-xs font-bold uppercase tracking-wider text-[#D6A65D]">
              Inbound Trade Gateway
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#102A43] font-['Manrope'] leading-tight">
              Connecting International Producers with Indian Domestic Demand
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              India is one of the world’s fastest-growing consumption markets. Trueway Exports assists foreign suppliers and trading partners in navigating Indian port customs, clearance documentation, and inland logistics to reach domestic buyers.
            </p>
            <div className="space-y-3">
              {[
                'Customs handling & port clearances at Mundra and Kandla',
                'FSSAI & Plant Quarantine import compliance assistance',
                'Inland container depot (ICD) transit to northern Indian industrial corridors',
                'Warehousing & container de-stuffing support in Gujarat',
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-2 text-xs sm:text-sm text-slate-700 font-medium">
                  <CheckCircle2 className="w-4 h-4 text-[#356859] shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="bg-white rounded-3xl p-8 border border-gray-200/80 shadow-xl space-y-6">
              <h3 className="text-xl font-bold font-['Manrope'] text-[#102A43]">
                Are you an overseas supplier?
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                If you supply agricultural goods, pulses, oilseeds, or specialized industrial materials and seek an active Indian import representative or consignment buyer, reach out to our Gujarat desk.
              </p>
              <div className="p-4 rounded-2xl bg-[#F5F3EE] text-xs text-slate-700 space-y-1">
                <strong>Target Gateways:</strong> Mundra Port (INMUN) &bull; Kandla Port (INIXY)
              </div>
              <Link
                to="/quote"
                className="w-full py-3 rounded-xl font-bold bg-[#102A43] hover:bg-[#1b3d5f] text-white text-xs sm:text-sm flex items-center justify-center gap-2"
              >
                Inquire for Import Partnership
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
