import { useState } from 'react';
import { Navbar } from './components/common/Navbar';
import { Hero } from './components/home/Hero';
import { StatsSection } from './components/home/StatsSection';
import { AboutSection } from './components/home/AboutSection';
import { CategoriesSection } from './components/home/CategoriesSection';
import { FeaturedProducts } from './components/home/FeaturedProducts';
import { InteractiveGlobe } from './components/globe/InteractiveGlobe';
import { WhyChooseUs } from './components/home/WhyChooseUs';
import { BusinessProcess } from './components/home/BusinessProcess';
import { QualitySourcing } from './components/home/QualitySourcing';
import { InquirySection } from './components/home/InquirySection';
import { ContactSection } from './components/home/ContactSection';
import { Footer } from './components/common/Footer';
import { InquiryModal } from './components/inquiry/InquiryModal';

export function App() {
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [selectedProductForQuote, setSelectedProductForQuote] = useState('');
  const [selectedCategoryFilter, setSelectedCategoryFilter] = useState('');

  const handleOpenQuote = (productName?: string) => {
    setSelectedProductForQuote(productName || '');
    setQuoteModalOpen(true);
  };

  const handleSelectCategory = (categoryName: string) => {
    if (categoryName.includes('Groundnuts') || categoryName.includes('Magfadi')) {
      setSelectedCategoryFilter('Groundnuts');
    } else if (categoryName.includes('Spices') || categoryName.includes('Masala')) {
      setSelectedCategoryFilter('Spices');
    } else {
      setSelectedCategoryFilter('All');
    }
    const elem = document.getElementById('products');
    if (elem) {
      elem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F3EE] text-[#263445]">
      {/* 1. Header and navigation */}
      <Navbar onOpenQuote={handleOpenQuote} />

      <main className="flex-grow">
        {/* 2. Hero section */}
        <Hero onOpenQuote={handleOpenQuote} />

        {/* 3. Company statistics (verified figures only) */}
        <StatsSection />

        {/* 4. About company */}
        <AboutSection />

        {/* 5. Export and import categories */}
        <CategoriesSection onSelectCategory={handleSelectCategory} />

        {/* 6. Featured products with technical specifications */}
        <FeaturedProducts
          onOpenQuote={handleOpenQuote}
          selectedCategoryFilter={selectedCategoryFilter}
        />

        {/* 7. Global presence with interactive Earth */}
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

        {/* 8. Why choose us */}
        <WhyChooseUs />

        {/* 9. Business process */}
        <BusinessProcess />

        {/* 10. Quality and sourcing */}
        <QualitySourcing />

        {/* 11. Inquiry CTA & RFQ form */}
        <InquirySection initialProduct={selectedProductForQuote} />

        {/* 12. Contact section */}
        <ContactSection />
      </main>

      {/* 13. Footer */}
      <Footer />

      {/* Global Quick Quote Modal */}
      <InquiryModal
        isOpen={quoteModalOpen}
        onClose={() => setQuoteModalOpen(false)}
        preselectedProduct={selectedProductForQuote}
      />
    </div>
  );
}

export default App;
