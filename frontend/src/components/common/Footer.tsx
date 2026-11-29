import React from 'react';
import { ArrowUp, MapPin, Phone, Mail, Globe } from 'lucide-react';
import { Link } from 'react-router-dom';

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
            <Link to="/" className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#D6A65D] to-[#b3853f] flex items-center justify-center text-[#102A43] font-bold text-xl shadow-md">
                T
              </div>
              <div>
                <span className="text-xl font-extrabold tracking-tight font-['Manrope'] text-white block leading-none">
                  TRUEWAY EXPORTS
                </span>
                <span className="text-[10px] tracking-[0.2em] font-semibold text-[#D6A65D] uppercase block mt-0.5">
                  GUJARAT AGRO EXPORT HOUSE
                </span>
              </div>
            </Link>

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
              <li><Link to="/" className="hover:text-[#D6A65D] transition-colors">Home</Link></li>
              <li><Link to="/about" className="hover:text-[#D6A65D] transition-colors">About Our Startup</Link></li>
              <li><Link to="/products" className="hover:text-[#D6A65D] transition-colors">Magfadi & Masala</Link></li>
              <li><Link to="/exports" className="hover:text-[#D6A65D] transition-colors">Exports & Ports</Link></li>
              <li><Link to="/imports" className="hover:text-[#D6A65D] transition-colors">Import Sourcing</Link></li>
              <li><Link to="/global-presence" className="hover:text-[#D6A65D] transition-colors">Global Trade Hubs</Link></li>
              <li><Link to="/contact" className="hover:text-[#D6A65D] transition-colors">Contact Gujarat Desk</Link></li>
            </ul>
          </div>

          {/* Commodities */}
          <div>
            <h4 className="text-sm font-bold font-['Manrope'] text-white uppercase tracking-wider mb-4">
              Primary Offerings
            </h4>
            <ul className="space-y-2 text-xs">
              <li><Link to="/products" className="hover:text-[#D6A65D] transition-colors">Gujarat Magfadi (Bold Peanuts)</Link></li>
              <li><Link to="/products" className="hover:text-[#D6A65D] transition-colors">Java Peanut Kernels</Link></li>
              <li><Link to="/products" className="hover:text-[#D6A65D] transition-colors">Unjha Cumin Seeds (Jeera)</Link></li>
              <li><Link to="/products" className="hover:text-[#D6A65D] transition-colors">Coriander Seeds (Dhaniya)</Link></li>
              <li><Link to="/products" className="hover:text-[#D6A65D] transition-colors">Turmeric Fingers & Powder (Haldi)</Link></li>
              <li><Link to="/products" className="hover:text-[#D6A65D] transition-colors">Sesame Seeds & Red Chillies</Link></li>
            </ul>
          </div>

          {/* Shipping & Ports */}
          <div>
            <h4 className="text-sm font-bold font-['Manrope'] text-white uppercase tracking-wider mb-4">
              Ports & Policies
            </h4>
            <div className="space-y-3 text-xs text-slate-400">
              <p>
                <strong className="text-white block">Departure Ports:</strong>
                Mundra Port (INMUN), Kandla Port (INIXY), Gujarat
              </p>
              <div className="space-y-1">
                <Link to="/privacy" className="block hover:text-[#D6A65D] transition-colors">Privacy Policy</Link>
                <Link to="/terms" className="block hover:text-[#D6A65D] transition-colors">Terms & Conditions</Link>
              </div>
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
