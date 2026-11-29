import React from 'react';
import { MapPin, Phone, Mail, Clock, Anchor } from 'lucide-react';

export const ContactSection: React.FC = () => {
  return (
    <section id="contact" className="py-20 bg-[#F5F3EE]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#102A43]/5 text-[#102A43] text-xs font-bold uppercase tracking-wider">
            <MapPin className="w-3.5 h-3.5 text-[#D6A65D]" />
            Official Operations
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#102A43] font-['Manrope']">
            Contact Our Gujarat Trade Desk
          </h2>
          <p className="text-base text-slate-600">
            Headquartered in Gujarat, India. Get in touch for immediate container inquiries, CIF quotes, and sample requests.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Gujarat HQ Card */}
          <div className="bg-white rounded-3xl p-8 border border-gray-200/80 shadow-md hover:shadow-xl transition-all">
            <div className="w-12 h-12 rounded-2xl bg-[#102A43] text-[#D6A65D] flex items-center justify-center mb-6 shadow-sm">
              <MapPin className="w-6 h-6" />
            </div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#D6A65D]">
              Headquarters (Sole Branch)
            </span>
            <h3 className="text-xl font-bold font-['Manrope'] text-[#102A43] mt-1 mb-3">
              Gujarat, India
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-6">
              Primary operational office &bull; Detailed registered office address and GIDC unit details updating shortly.
            </p>
            <div className="space-y-3 pt-4 border-t border-gray-100 text-xs sm:text-sm">
              <div className="flex items-center gap-2 text-slate-700">
                <Phone className="w-4 h-4 text-[#D6A65D]" />
                <a href="tel:+919847061223" className="hover:text-[#102A43] font-semibold">
                  +91 9847061223
                </a>
              </div>
              <div className="flex items-center gap-2 text-slate-700">
                <Mail className="w-4 h-4 text-[#D6A65D]" />
                <a href="mailto:info@truewayexports.com" className="hover:text-[#102A43]">
                  info@truewayexports.com
                </a>
              </div>
            </div>
          </div>

          {/* Port Operations Gateway */}
          <div className="bg-white rounded-3xl p-8 border border-gray-200/80 shadow-md hover:shadow-xl transition-all">
            <div className="w-12 h-12 rounded-2xl bg-[#356859] text-white flex items-center justify-center mb-6 shadow-sm">
              <Anchor className="w-6 h-6" />
            </div>
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">
              Maritime Gateway
            </span>
            <h3 className="text-xl font-bold font-['Manrope'] text-[#102A43] mt-1 mb-3">
              Mundra & Kandla Ports
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-6">
              Container stuffing, customs handling, and vessel loading directly handled at Gujarat’s premier deep-water container terminals.
            </p>
            <div className="space-y-2 pt-4 border-t border-gray-100 text-xs text-slate-600">
              <div className="flex justify-between">
                <span className="font-medium">Primary Port:</span>
                <span className="font-bold text-[#102A43]">Mundra Port (INMUN)</span>
              </div>
              <div className="flex justify-between">
                <span className="font-medium">Secondary Port:</span>
                <span className="font-bold text-[#102A43]">Deendayal / Kandla (INIXY)</span>
              </div>
            </div>
          </div>

          {/* Working Hours & Support */}
          <div className="bg-white rounded-3xl p-8 border border-gray-200/80 shadow-md hover:shadow-xl transition-all">
            <div className="w-12 h-12 rounded-2xl bg-[#D6A65D] text-[#102A43] flex items-center justify-center mb-6 shadow-sm">
              <Clock className="w-6 h-6" />
            </div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#9e7534]">
              Operational Hours
            </span>
            <h3 className="text-xl font-bold font-['Manrope'] text-[#102A43] mt-1 mb-3">
              Trade Desk Hours
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-6">
              Our export documentation desk operates across standard Indian Standard Time (IST) and adapts to international time-zones for inquiries.
            </p>
            <div className="space-y-3 pt-4 border-t border-gray-100 text-xs sm:text-sm">
              <div className="flex justify-between text-slate-700">
                <span className="font-medium text-slate-500">Mon &ndash; Sat:</span>
                <span className="font-bold text-[#102A43]">9:00 AM &ndash; 7:00 PM IST</span>
              </div>
              <div className="flex justify-between text-slate-700">
                <span className="font-medium text-slate-500">Sunday:</span>
                <span className="text-slate-500">Container & Dispatch Support</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
