import React from 'react';
import { InquirySection } from '../components/home/InquirySection';
import { FileText } from 'lucide-react';

export const QuotePage: React.FC = () => {
  return (
    <div className="pt-24 pb-20 bg-[#F5F3EE]">
      {/* Header */}
      <section className="bg-[#102A43] text-white py-16 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="max-w-7xl mx-auto text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 text-[#D6A65D] text-xs font-bold uppercase tracking-wider">
            <FileText className="w-3.5 h-3.5" />
            Formal RFQ System
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold font-['Manrope']">
            Request a Commercial Quotation
          </h1>
          <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto">
            Get formal Proforma Invoices, FOB Mundra/Kandla pricing, and CIF destination quotes for Magfadi and Indian Spices.
          </p>
        </div>
      </section>

      {/* Main Form */}
      <div className="-mt-8">
        <InquirySection />
      </div>
    </div>
  );
};
