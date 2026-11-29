import React from 'react';
import { CheckCircle2, MapPin, Building2, Truck } from 'lucide-react';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-[#F5F3EE]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Visual Column */}
          <div className="lg:col-span-5 order-2 lg:order-1">
            <div className="relative">
              <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
                <img
                  src="https://images.unsplash.com/photo-1598965675045-45c5e72c7d05?auto=format&fit=crop&w=800&q=80"
                  alt="Gujarat Saurashtra Groundnut and Peanut harvest"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Floating Badge */}
              <div className="absolute -bottom-6 -right-4 sm:right-6 bg-[#102A43] text-white p-5 rounded-2xl shadow-xl border border-white/10 max-w-[260px]">
                <div className="flex items-center gap-2 text-[#D6A65D] text-xs font-semibold mb-1">
                  <MapPin className="w-4 h-4" />
                  Single Branch Headquarters
                </div>
                <div className="text-sm font-bold leading-snug">
                  Gujarat, India
                </div>
              </div>
            </div>
          </div>

          {/* Text Content Column */}
          <div className="lg:col-span-7 order-1 lg:order-2 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#102A43]/5 text-[#102A43] text-xs font-bold uppercase tracking-wider">
              <Building2 className="w-3.5 h-3.5 text-[#D6A65D]" />
              Our Startup Story
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#102A43] font-['Manrope'] leading-tight">
              An Agile Gujarat Export Startup Built on Quality & Direct Origin Sourcing
            </h2>

            <p className="text-base text-slate-600 leading-relaxed">
              Trueway Exports is a new-generation Indian merchant export startup rooted in Gujarat. Operating from our single branch in Gujarat, we focus on what this state does best: delivering world-class <strong>Groundnuts (Magfadi)</strong> from Saurashtra and authentic <strong>Spices (Masala)</strong> from Unjha to international markets.
            </p>

            <p className="text-base text-slate-600 leading-relaxed">
              As an emerging export venture, our strength lies in direct farm-level relationships, lean overheads, and personal accountability for every single container. We ensure that overseas buyers receive strictly graded, Sortex-cleaned produce with verified lab parameters.
            </p>

            {/* Feature Checklist */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
              {[
                'Direct sourcing from Saurashtra groundnut farming belt',
                'Unjha spice mandi procurement for premium Cumin & Coriander',
                'Sortex cleaning & Aflatoxin lab certification per lot',
                'FCL container stuffing directly at Gujarat port terminals',
                'Transparent pricing with zero hidden intermediary markups',
                'Expanding to future Indian agricultural commodities (Sesame, Grains)',
              ].map((item, idx) => (
                <div key={idx} className="flex items-start gap-2.5 text-sm text-[#263445] font-medium">
                  <CheckCircle2 className="w-5 h-5 text-[#356859] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <div className="pt-4 flex items-center gap-4">
              <div className="flex items-center gap-2 text-sm font-semibold text-[#102A43]">
                <Truck className="w-5 h-5 text-[#D6A65D]" />
                Primary Gateway: Mundra Port & Kandla Port, Gujarat
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
