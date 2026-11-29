import React from 'react';
import { ShieldCheck } from 'lucide-react';

interface LegalPageProps {
  type: 'privacy' | 'terms';
}

export const LegalPage: React.FC<LegalPageProps> = ({ type }) => {
  const isPrivacy = type === 'privacy';

  return (
    <div className="pt-24 pb-20 bg-[#F5F3EE]">
      <section className="bg-[#102A43] text-white py-16 px-4 sm:px-6 lg:px-8 text-center space-y-4">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 text-[#D6A65D] text-xs font-bold uppercase tracking-wider">
          <ShieldCheck className="w-3.5 h-3.5" />
          Legal & Compliance
        </div>
        <h1 className="text-4xl sm:text-5xl font-extrabold font-['Manrope']">
          {isPrivacy ? 'Privacy Policy' : 'Terms & Conditions'}
        </h1>
        <p className="text-sm text-slate-300 max-w-xl mx-auto">
          Trueway Exports &bull; Registered Indian Merchant Exporter &bull; Gujarat, India
        </p>
      </section>

      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-white rounded-3xl p-8 sm:p-12 shadow-xl border border-gray-100 space-y-6 text-sm text-slate-700 leading-relaxed">
          {isPrivacy ? (
            <>
              <h2 className="text-xl font-bold text-[#102A43]">1. Information Collection</h2>
              <p>
                Trueway Exports collects commercial contact details (such as company name, official email, phone/WhatsApp number, and product requirements) solely for responding to quotation requests, providing product specifications, and processing international trade contracts.
              </p>

              <h2 className="text-xl font-bold text-[#102A43]">2. Use of Information</h2>
              <p>
                Submitted information is treated as confidential commercial data. We never sell, rent, or distribute buyer information to unauthorized third parties.
              </p>

              <h2 className="text-xl font-bold text-[#102A43]">3. Communication Security</h2>
              <p>
                All official proforma invoices, quotation sheets, and banking details are communicated exclusively through official `@truewayexports.com` email addresses.
              </p>
            </>
          ) : (
            <>
              <h2 className="text-xl font-bold text-[#102A43]">1. Commercial Quotations & Proformas</h2>
              <p>
                All prices quoted (FOB Mundra/Kandla or CIF destination ports) are subject to written confirmation in an official Proforma Invoice. Market commodity rates for Groundnuts and Spices are benchmarked against daily APMC mandi market settlements.
              </p>

              <h2 className="text-xl font-bold text-[#102A43]">2. Specifications & Tolerances</h2>
              <p>
                Agro commodity shipments are governed by mutual contractual specifications (count per ounce, moisture maximum, sortex clean percentage). Standard international trade tolerances apply as certified by government-recognized pre-shipment inspection authorities.
              </p>

              <h2 className="text-xl font-bold text-[#102A43]">3. Governing Law & Jurisdiction</h2>
              <p>
                All commercial agreements and transactions are subject to the export trade regulations of the Directorate General of Foreign Trade (DGFT), India, with legal jurisdiction in Gujarat, India.
              </p>
            </>
          )}
        </div>
      </section>
    </div>
  );
};
