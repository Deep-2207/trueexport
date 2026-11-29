import React from 'react';
import { Hero } from '../components/home/Hero';
import { StatsSection } from '../components/home/StatsSection';
import { AboutSection } from '../components/home/AboutSection';
import { CategoriesSection } from '../components/home/CategoriesSection';
import { FeaturedProducts } from '../components/home/FeaturedProducts';
import { InteractiveGlobe } from '../components/globe/InteractiveGlobe';
import { WhyChooseUs } from '../components/home/WhyChooseUs';
import { BusinessProcess } from '../components/home/BusinessProcess';
import { QualitySourcing } from '../components/home/QualitySourcing';
import { InquirySection } from '../components/home/InquirySection';
import { ContactSection } from '../components/home/ContactSection';
import { useNavigate } from 'react-router-dom';

interface HomePageProps {
  onOpenQuote: (productName?: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onOpenQuote }) => {
  const navigate = useNavigate();

  const handleSelectCategory = () => {
    navigate('/products');
  };

  return (
    <>
      <Hero onOpenQuote={onOpenQuote} />
      <StatsSection />
      <AboutSection />
      <CategoriesSection onSelectCategory={handleSelectCategory} />
      <FeaturedProducts onOpenQuote={onOpenQuote} />

      {/* Global Presence Section */}
      <section id="globe" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#102A43]/5 text-[#102A43] text-xs font-bold uppercase tracking-wider">
              Interactive Trade Corridors
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#102A43] font-['Manrope']">
              Global Footprint & Maritime Routes
            </h2>
            <p className="text-base text-slate-600">
              Explore our primary sea transit corridors connecting Gujarat&apos;s Mundra and Kandla ports to the Middle East, Southeast Asia, and Europe.
            </p>
          </div>

          <InteractiveGlobe />
        </div>
      </section>

      <WhyChooseUs />
      <BusinessProcess />
      <QualitySourcing />
      <InquirySection />
      <ContactSection />
    </>
  );
};
