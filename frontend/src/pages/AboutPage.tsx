import React from 'react';
import { Building2, ShieldCheck, Target, HeartHandshake, MapPin, Truck } from 'lucide-react';
import { Link } from 'react-router-dom';

export const AboutPage: React.FC = () => {
  return (
    <div className="pt-24 pb-20 bg-[#F5F3EE]">
      {/* Page Header */}
      <section className="bg-[#102A43] text-white py-16 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,#1e3a5f,transparent_60%)] pointer-events-none" />
        <div className="max-w-7xl mx-auto relative z-10 text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 text-[#D6A65D] text-xs font-bold uppercase tracking-wider">
            <Building2 className="w-3.5 h-3.5" />
            Our Corporate Profile
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold font-['Manrope']">
            About Trueway Exports
          </h1>
          <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed">
            A dynamic Gujarat-based merchant export startup connecting Indian agricultural excellence with international commodity buyers.
          </p>
        </div>
      </section>

      {/* Main Story & Values */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16">
          <div className="lg:col-span-6 space-y-6">
            <span className="text-xs font-bold uppercase tracking-wider text-[#D6A65D]">
              Direct Origin Procurement
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#102A43] font-['Manrope'] leading-tight">
              Rooted in Gujarat&apos;s Rich Agricultural Belt
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              Trueway Exports was founded on a simple, powerful premise: international buyers deserve direct, honest access to India&apos;s agricultural origins without unnecessary intermediary markups or compromised quality.
            </p>
            <p className="text-base text-slate-600 leading-relaxed">
              Operating with our sole branch in Gujarat, we are positioned directly at the source. We procure Saurashtra’s high-oil groundnuts (Magfadi) and Unjha’s world-standard whole spices (Jeera, Dhaniya, Haldi) straight from registered farm mandis and processing facilities.
            </p>
            <div className="p-4 rounded-2xl bg-white border border-gray-200/80 shadow-sm flex items-start gap-3">
              <MapPin className="w-5 h-5 text-[#D6A65D] shrink-0 mt-0.5" />
              <div>
                <strong className="text-[#102A43] block text-sm">Sole Operational Headquarters:</strong>
                <span className="text-xs text-slate-600">Gujarat, India &bull; Complete registered office and facility details provided with commercial contracts.</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
              <img
                src="https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=800&q=80"
                alt="Gujarat spices and agricultural processing"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <div className="bg-white p-8 rounded-3xl shadow-md border border-gray-200/80 space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-[#356859]/10 text-[#356859] flex items-center justify-center font-bold">
              <Target className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold font-['Manrope'] text-[#102A43]">Our Mission</h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              To be the most dependable Gujarat export gateway for groundnuts and spices, guaranteeing strict purity, batch consistency, and timely container shipments.
            </p>
          </div>

          <div className="bg-white p-8 rounded-3xl shadow-md border border-gray-200/80 space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-[#D6A65D]/15 text-[#9e7534] flex items-center justify-center font-bold">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold font-['Manrope'] text-[#102A43]">Quality Pledge</h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Every container load is backed by Sortex cleaning, moisture checks, and government-accredited lab certifications before customs seal.
            </p>
          </div>

          <div className="bg-white p-8 rounded-3xl shadow-md border border-gray-200/80 space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-[#102A43]/5 text-[#102A43] flex items-center justify-center font-bold">
              <HeartHandshake className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold font-['Manrope'] text-[#102A43]">Agile Startup Advantage</h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Zero bureaucracy. Direct communication with founders, flexible contract volumes, and prompt attention to bespoke buyer specifications.
            </p>
          </div>
        </div>

        {/* Port Logistics Banner */}
        <div className="bg-[#102A43] text-white rounded-3xl p-8 sm:p-12 shadow-xl flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#D6A65D]">
              <Truck className="w-4 h-4" />
              Gujarat Deep-Water Port Dispatches
            </div>
            <h3 className="text-2xl font-bold font-['Manrope']">
              Shipping Directly from Mundra & Kandla Ports
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 max-w-xl">
              Enjoy reduced transit times and prioritized container bookings with international shipping lines operating out of Gujarat’s premier trade hubs.
            </p>
          </div>
          <Link
            to="/quote"
            className="px-6 py-3 rounded-xl font-bold bg-[#D6A65D] hover:bg-[#c4954d] text-[#102A43] text-sm shrink-0 transition-all shadow-md"
          >
            Inquire About Shipments &rarr;
          </Link>
        </div>
      </section>
    </div>
  );
};
