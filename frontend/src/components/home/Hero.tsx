import React from 'react';
import { ArrowRight, ShieldCheck, Anchor, Sparkles } from 'lucide-react';

interface HeroProps {
  onOpenQuote: (productName?: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenQuote }) => {
  return (
    <section id="home" className="relative pt-32 pb-12 md:pt-40 md:pb-16 overflow-hidden bg-[#102A43] text-white">
      {/* Background Decorative Grid and Gradients */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#1e3a5f] via-[#102A43] to-[#0a1c2e]" />
      <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:32px_32px]" />

      <div className="relative max-w-7xl 2xl:max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Text Column */}
          <div className="lg:col-span-7 space-y-6">
            {/* Trust Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-xs sm:text-sm font-medium text-[#D6A65D]">
              <span className="w-2 h-2 rounded-full bg-[#D6A65D] animate-ping" />
              Gujarat-Based Agro Export Startup &bull; India
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold font-['Manrope'] tracking-tight leading-[1.15] text-white">
              Exporting Premium <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#D6A65D] via-[#f7d69b] to-[#D6A65D]">Magfadi & Masala</span> from Gujarat to the World.
            </h1>

            {/* Subheading */}
            <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
              Trueway Exports is a dedicated agricultural export venture based in Gujarat, India. We source authentic Saurashtra Groundnuts (Magfadi) and Unjha Spices (Jeera, Dhaniya, Haldi, Chilli) directly from farming clusters, delivering certified quality containers worldwide.
            </p>

            {/* CTAs */}
            <div className="pt-2 flex flex-wrap gap-4 items-center">
              <button
                onClick={() => onOpenQuote()}
                className="px-7 py-3.5 rounded-xl font-semibold bg-[#D6A65D] hover:bg-[#c4954d] text-[#102A43] transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5 flex items-center gap-2 cursor-pointer"
              >
                Request Quotation
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href="#products"
                className="px-6 py-3.5 rounded-xl font-medium bg-white/10 hover:bg-white/15 text-white border border-white/20 transition-all hover:-translate-y-0.5"
              >
                Explore Magfadi & Spices
              </a>
            </div>

            {/* Quick Trust Highlights */}
            <div className="pt-8 grid grid-cols-3 gap-4 border-t border-white/10">
              <div className="flex items-center gap-2 text-xs text-slate-300">
                <ShieldCheck className="w-5 h-5 text-[#D6A65D] shrink-0" />
                <span>Sortex Cleaned & Lab Certified</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-300">
                <Anchor className="w-5 h-5 text-[#D6A65D] shrink-0" />
                <span>Mundra & Kandla Port Loading</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-300">
                <Sparkles className="w-5 h-5 text-[#D6A65D] shrink-0" />
                <span>Direct Farmer Cluster Pricing</span>
              </div>
            </div>
          </div>

          {/* Right Visual Card Column */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div className="absolute -inset-1.5 bg-gradient-to-r from-[#D6A65D] to-[#356859] rounded-3xl blur-xl opacity-30 animate-pulse" />

              <div className="relative rounded-3xl bg-[#0a1c2e] p-6 border border-white/10 shadow-2xl">
                <div className="aspect-[4/3] rounded-2xl overflow-hidden mb-6 relative">
                  <img
                    src="https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=800&q=80"
                    alt="Authentic Indian Spices and Gujarat Agro Goods"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a1c2e] via-transparent to-transparent" />
                  
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs bg-black/60 backdrop-blur-md px-3.5 py-2 rounded-xl text-white border border-white/10">
                    <span className="font-semibold text-[#D6A65D]">Mundra & Kandla Ports (Gujarat)</span>
                    <span className="text-slate-300">FCL Container Loads</span>
                  </div>
                </div>

                {/* Key Trading Verticals Snapshot */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs text-slate-400 uppercase tracking-wider font-semibold">
                    <span>Active Startup Offerings</span>
                    <span className="text-[#D6A65D]">Gujarat Origin</span>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div className="p-3 rounded-xl bg-white/5 border border-white/5">
                      <div className="text-slate-400">Oilseeds</div>
                      <div className="font-bold text-white text-sm mt-0.5">Magfadi (Groundnuts)</div>
                      <div className="text-[11px] text-[#D6A65D] mt-1">Bold & Java Kernels</div>
                    </div>
                    <div className="p-3 rounded-xl bg-white/5 border border-white/5">
                      <div className="text-slate-400">Spices</div>
                      <div className="font-bold text-white text-sm mt-0.5">Indian Masala</div>
                      <div className="text-[11px] text-emerald-400 mt-1">Jeera, Dhaniya, Haldi</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
