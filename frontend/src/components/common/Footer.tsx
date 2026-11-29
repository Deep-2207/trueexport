import React from 'react';
import { ArrowUp, MapPin, Phone, Mail, Globe } from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#0a1c2e] text-slate-300 text-xs sm:text-sm border-t border-white/10 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#D6A65D] to-[#b3853f] flex items-center justify-center text-[#102A43] font-bold text-xl shadow-md">
                T
              </div>
              <div>
                <span className="text-xl font-extrabold tracking-tight font-['Manrope'] text-white block leading-none">
                  TRUEWAY EXPORTS
                </span>
                <span className="text-[10px] tracking-[0.2em] font-semibold text-[#D6A65D] uppercase block mt-0.5">
                  GUJARAT COMMODITY EXPORT HOUSE
                </span>
              </div>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              Emerging Indian merchant exporter based in Gujarat. We specialize in Saurashtra Groundnuts / Peanuts (Magfadi), Unjha Spices (Jeera, Dhaniya, Haldi, Chilli), and upcoming Indian agro commodities for international buyers.
            </p>

            <div className="pt-2 text-xs text-slate-400 space-y-1.5">
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#D6A65D]" />
                <span>Headquarters: Gujarat, India (Sole Branch)</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[#D6A65D]" />
                <span>+91 9847061223</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[#D6A65D]" />
                <span>info@truewayexports.com</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-bold font-['Manrope'] text-white uppercase tracking-wider mb-4">
              Navigation
            </h4>
            <ul className="space-y-2 text-xs">
              <li><a href="#home" className="hover:text-[#D6A65D] transition-colors">Home</a></li>
              <li><a href="#about" className="hover:text-[#D6A65D] transition-colors">About Our Startup</a></li>
              <li><a href="#categories" className="hover:text-[#D6A65D] transition-colors">Export Verticals</a></li>
              <li><a href="#products" className="hover:text-[#D6A65D] transition-colors">Magfadi & Masala</a></li>
              <li><a href="#globe" className="hover:text-[#D6A65D] transition-colors">Global Shipping Hubs</a></li>
              <li><a href="#process" className="hover:text-[#D6A65D] transition-colors">Export Workflow</a></li>
              <li><a href="#contact" className="hover:text-[#D6A65D] transition-colors">Contact Gujarat Desk</a></li>
            </ul>
          </div>

          {/* Commodities */}
          <div>
            <h4 className="text-sm font-bold font-['Manrope'] text-white uppercase tracking-wider mb-4">
              Primary Offerings
            </h4>
            <ul className="space-y-2 text-xs">
              <li><a href="#products" className="hover:text-[#D6A65D] transition-colors">Gujarat Magfadi (Bold Peanuts)</a></li>
              <li><a href="#products" className="hover:text-[#D6A65D] transition-colors">Java Peanut Kernels</a></li>
              <li><a href="#products" className="hover:text-[#D6A65D] transition-colors">Unjha Cumin Seeds (Jeera)</a></li>
              <li><a href="#products" className="hover:text-[#D6A65D] transition-colors">Coriander Seeds (Dhaniya)</a></li>
              <li><a href="#products" className="hover:text-[#D6A65D] transition-colors">Turmeric Fingers & Powder (Haldi)</a></li>
              <li><a href="#products" className="hover:text-[#D6A65D] transition-colors">Sesame Seeds & Red Chillies</a></li>
            </ul>
          </div>

          {/* Shipping & Ports */}
          <div>
            <h4 className="text-sm font-bold font-['Manrope'] text-white uppercase tracking-wider mb-4">
              Ports & Gateways
            </h4>
            <div className="space-y-3 text-xs text-slate-400">
              <p>
                <strong className="text-white block">Departure Ports:</strong>
                Mundra Port (INMUN), Kandla Port (INIXY), Gujarat
              </p>
              <p>
                <strong className="text-white block">Key Target Corridors:</strong>
                Middle East (GCC), Southeast Asia, Europe, Africa
              </p>
              <div className="p-3 rounded-xl bg-white/5 border border-white/5 text-[11px] text-slate-300">
                Direct container stuffing from Gujarat APMC mandi belts.
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div>
            &copy; {new Date().getFullYear()} Trueway Exports. All rights reserved. Gujarat, India.
          </div>

          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1 text-slate-400">
              <Globe className="w-3.5 h-3.5 text-[#D6A65D]" />
              Lab Certified Agro Exports
            </span>
            <button
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 p-2 rounded-lg bg-white/5 hover:bg-white/10 text-slate-200 transition-colors cursor-pointer"
              title="Back to top"
            >
              <span>Top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
