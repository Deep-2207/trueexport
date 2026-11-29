import React from 'react';
import { Ship, Anchor, FileCheck, ArrowRight, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';

export const ExportsPage: React.FC = () => {
  return (
    <div className="pt-24 pb-20 bg-[#F5F3EE]">
      {/* Header */}
      <section className="bg-[#102A43] text-white py-16 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="max-w-7xl mx-auto text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 text-[#D6A65D] text-xs font-bold uppercase tracking-wider">
            <Ship className="w-3.5 h-3.5" />
            Outbound Maritime Logistics
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold font-['Manrope']">
            Export Infrastructure & Port Capabilities
          </h1>
          <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto">
            Leveraging Gujarat’s world-class maritime infrastructure at Mundra and Kandla ports for fast, safe, and cost-effective sea shipments.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
        {/* Ports Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white rounded-3xl p-8 border border-gray-200/80 shadow-md space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-[#102A43] text-[#D6A65D] flex items-center justify-center font-bold">
              <Anchor className="w-6 h-6" />
            </div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#D6A65D]">
              Deep-Water Private Terminal
            </span>
            <h3 className="text-2xl font-bold font-['Manrope'] text-[#102A43]">
              Mundra Port (INMUN), Gujarat
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              India’s largest commercial deep-water port. High crane productivity, dedicated reefer plug points, and shortest sailing times to the Arabian Gulf (3-4 days to Jebel Ali / Shuwaikh).
            </p>
            <div className="pt-2 border-t border-gray-100 flex items-center gap-2 text-xs font-semibold text-emerald-700">
              <CheckCircle2 className="w-4 h-4" />
              <span>Direct vessel calls to Jebel Ali, Rotterdam, Singapore</span>
            </div>
          </div>

          <div className="bg-white rounded-3xl p-8 border border-gray-200/80 shadow-md space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-[#356859] text-white flex items-center justify-center font-bold">
              <Ship className="w-6 h-6" />
            </div>
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">
              Major Public Gateway
            </span>
            <h3 className="text-2xl font-bold font-['Manrope'] text-[#102A43]">
              Deendayal / Kandla Port (INIXY), Gujarat
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Ideal for agricultural bulk cargo, jumbo bag shipments, and cost-effective container freight options for groundnuts, spices, and oilseeds.
            </p>
            <div className="pt-2 border-t border-gray-100 flex items-center gap-2 text-xs font-semibold text-emerald-700">
              <CheckCircle2 className="w-4 h-4" />
              <span>Extensive dry bulk storage and container freight station</span>
            </div>
          </div>
        </div>

        {/* Documentation & Compliance */}
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-gray-200/80 shadow-md space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h3 className="text-2xl sm:text-3xl font-bold font-['Manrope'] text-[#102A43]">
              Standard Export Documentation Provided
            </h3>
            <p className="text-xs sm:text-sm text-slate-600">
              Every container dispatched is accompanied by a full document package for hassle-free customs clearance at the destination port.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: 'Commercial Invoice & Packing List', desc: 'Standard format with HS Codes, lot numbers, and net/gross weights.' },
              { title: 'Bill of Lading (Clean on Board)', desc: 'Issued by recognized international shipping lines with seal numbers.' },
              { title: 'Phytosanitary & Fumigation', desc: 'Government quarantine certificate confirming pest-free export treatment.' },
              { title: 'Certificate of Analysis (COA)', desc: 'Lab analysis covering moisture, purity, aflatoxin, and essential parameters.' },
            ].map((doc, idx) => (
              <div key={idx} className="p-5 rounded-2xl bg-[#F5F3EE] border border-gray-100 space-y-2">
                <FileCheck className="w-6 h-6 text-[#D6A65D]" />
                <h4 className="text-sm font-bold text-[#102A43]">{doc.title}</h4>
                <p className="text-xs text-slate-600">{doc.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center pt-4">
          <Link
            to="/quote"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl font-bold bg-[#D6A65D] hover:bg-[#c4954d] text-[#102A43] text-sm shadow-md"
          >
            Inquire About Ocean Freight Rates & Containers
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
};
