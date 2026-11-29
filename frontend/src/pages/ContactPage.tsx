import React from 'react';
import { ContactSection } from '../components/home/ContactSection';
import { InquirySection } from '../components/home/InquirySection';
import { MapPin } from 'lucide-react';

export const ContactPage: React.FC = () => {
  return (
    <div className="pt-24 pb-20 bg-[#F5F3EE]">
      {/* Header */}
      <section className="bg-[#102A43] text-white py-16 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="max-w-7xl mx-auto text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 text-[#D6A65D] text-xs font-bold uppercase tracking-wider">
            <MapPin className="w-3.5 h-3.5" />
            Direct Trade Communication
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold font-['Manrope']">
            Contact Us & Trade Desk
          </h1>
          <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto">
            Reach out to our Gujarat headquarters for product inquiries, container loading schedules, and agency partnerships.
          </p>
        </div>
      </section>

      <ContactSection />
      <InquirySection />
    </div>
  );
};
