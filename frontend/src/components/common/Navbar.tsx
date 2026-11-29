import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight, Phone, Mail, MapPin } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

interface NavbarProps {
  onOpenQuote: (productName?: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenQuote }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Home', href: '/' },
    { label: 'About Us', href: '/about' },
    { label: 'Products', href: '/products' },
    { label: 'Exports', href: '/exports' },
    { label: 'Imports', href: '/imports' },
    { label: 'Global Presence', href: '/global-presence' },
    { label: 'Contact', href: '/contact' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300">
      {/* Top micro bar */}
      <div className="bg-[#0a1c2e] text-slate-300 text-xs py-1.5 px-4 border-b border-white/10 hidden md:block">
        <div className="max-w-7xl 2xl:max-w-screen-2xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-5">
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#D6A65D]" />
              Gujarat Merchant Exporter &bull; Mundra & Kandla Outbound
            </span>
            <span className="text-slate-400 flex items-center gap-1">
              <MapPin className="w-3 h-3 text-[#D6A65D]" />
              Gujarat, India
            </span>
          </div>
          <div className="flex items-center gap-5">
            <a href="tel:+919847061223" className="flex items-center gap-1 hover:text-[#D6A65D] transition-colors">
              <Phone className="w-3.5 h-3.5 text-[#D6A65D]" />
              +91 9847061223
            </a>
            <span className="text-white/20">|</span>
            <a href="mailto:info@truewayexports.com" className="flex items-center gap-1 hover:text-[#D6A65D] transition-colors">
              <Mail className="w-3.5 h-3.5 text-[#D6A65D]" />
              info@truewayexports.com
            </a>
          </div>
        </div>
      </div>

      {/* Main navigation bar */}
      <nav
        className={`transition-all duration-300 ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-md shadow-md border-b border-gray-200/80 py-3'
            : 'bg-[#102A43]/90 backdrop-blur-md border-b border-white/10 py-4'
        }`}
      >
        <div className="max-w-7xl 2xl:max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Brand Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#D6A65D] to-[#b3853f] flex items-center justify-center text-[#102A43] font-bold text-xl shadow-md">
              T
            </div>
            <div>
              <span className={`text-xl font-extrabold tracking-tight font-['Manrope'] block leading-none ${
                isScrolled ? 'text-[#102A43]' : 'text-white'
              }`}>
                TRUEWAY
              </span>
              <span className="text-[10px] tracking-[0.2em] font-semibold text-[#D6A65D] uppercase block mt-0.5">
                EXPORTS &bull; GUJARAT
              </span>
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <div className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.href;
              return (
                <Link
                  key={link.label}
                  to={link.href}
                  className={`text-sm font-medium transition-colors ${
                    isActive
                      ? 'text-[#D6A65D] font-bold'
                      : isScrolled
                      ? 'text-slate-700 hover:text-[#102A43]'
                      : 'text-slate-200 hover:text-[#D6A65D]'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>

          {/* Action Button */}
          <div className="hidden sm:flex items-center gap-3">
            <button
              onClick={() => onOpenQuote()}
              className="px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold bg-[#D6A65D] hover:bg-[#c4954d] text-[#102A43] transition-all shadow-md hover:shadow-lg flex items-center gap-1.5 cursor-pointer"
            >
              Request a Quote
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={`lg:hidden p-2 rounded-lg border ${
              isScrolled
                ? 'text-slate-800 border-gray-300'
                : 'text-white border-white/20'
            }`}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#102A43] border-b border-white/10 px-6 py-6 space-y-4">
            <div className="flex flex-col space-y-3">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  to={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-slate-200 hover:text-[#D6A65D] font-medium py-1 border-b border-white/5"
                >
                  {link.label}
                </Link>
              ))}
            </div>

            <div className="pt-4 border-t border-white/10 flex flex-col gap-3">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenQuote();
                }}
                className="w-full py-3 rounded-xl text-center text-sm font-semibold bg-[#D6A65D] text-[#102A43]"
              >
                Request a Quote
              </button>
              <div className="text-xs text-slate-400 text-center">
                Gujarat, India &bull; info@truewayexports.com
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};
