import { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Navbar } from './components/common/Navbar';
import { Footer } from './components/common/Footer';
import { ScrollToTop } from './components/common/ScrollToTop';
import { InquiryModal } from './components/inquiry/InquiryModal';

import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ProductsPage } from './pages/ProductsPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { ExportsPage } from './pages/ExportsPage';
import { ImportsPage } from './pages/ImportsPage';
import { GlobalPresencePage } from './pages/GlobalPresencePage';
import { QuotePage } from './pages/QuotePage';
import { ContactPage } from './pages/ContactPage';
import { LegalPage } from './pages/LegalPage';

export function App() {
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [selectedProductForQuote, setSelectedProductForQuote] = useState('');

  const handleOpenQuote = (productName?: string) => {
    setSelectedProductForQuote(productName || '');
    setQuoteModalOpen(true);
  };

  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col bg-[#F5F3EE] text-[#263445]">
        {/* Persistent Global Header */}
        <Navbar onOpenQuote={handleOpenQuote} />

        {/* Dynamic Route View */}
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<HomePage onOpenQuote={handleOpenQuote} />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/products" element={<ProductsPage onOpenQuote={handleOpenQuote} />} />
            <Route
              path="/products/:slug"
              element={<ProductDetailPage onOpenQuote={handleOpenQuote} />}
            />
            <Route path="/exports" element={<ExportsPage />} />
            <Route path="/imports" element={<ImportsPage />} />
            <Route path="/global-presence" element={<GlobalPresencePage />} />
            <Route path="/quote" element={<QuotePage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/privacy" element={<LegalPage type="privacy" />} />
            <Route path="/terms" element={<LegalPage type="terms" />} />
          </Routes>
        </main>

        {/* Persistent Global Footer */}
        <Footer />

        {/* Global Quick Quote Modal */}
        <InquiryModal
          isOpen={quoteModalOpen}
          onClose={() => setQuoteModalOpen(false)}
          preselectedProduct={selectedProductForQuote}
        />
      </div>
    </BrowserRouter>
  );
}

export default App;
