import React, { useState } from 'react';
import { PRODUCTS_DATA } from '../data/products';
import { Link } from 'react-router-dom';
import { Search, Package, ArrowUpRight, FileText } from 'lucide-react';

interface ProductsPageProps {
  onOpenQuote: (productName?: string) => void;
}

export const ProductsPage: React.FC<ProductsPageProps> = ({ onOpenQuote }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'All' | 'Groundnuts' | 'Spices' | 'Upcoming'>('All');

  const filteredProducts = PRODUCTS_DATA.filter((p) => {
    const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
    const matchesSearch =
      p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.shortDescription.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="pt-24 pb-20 bg-[#F5F3EE]">
      {/* Header Banner */}
      <section className="bg-[#102A43] text-white py-16 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="max-w-7xl mx-auto text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 text-[#D6A65D] text-xs font-bold uppercase tracking-wider">
            <Package className="w-3.5 h-3.5" />
            Complete Export Catalog
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold font-['Manrope']">
            Magfadi & Masala Commodities
          </h1>
          <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto">
            Directly procured from Gujarat farming clusters. Verified specifications, moisture control, and international export standard packaging.
          </p>
        </div>
      </section>

      {/* Filter and Search Bar */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 z-20 relative">
        <div className="bg-white rounded-3xl p-4 sm:p-6 shadow-xl border border-gray-100 flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Search Input */}
          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search groundnuts, cumin, spices..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm focus:ring-2 focus:ring-[#D6A65D] focus:border-transparent outline-none"
            />
          </div>

          {/* Category Tabs */}
          <div className="flex flex-wrap gap-2 w-full md:w-auto">
            {(['All', 'Groundnuts', 'Spices', 'Upcoming'] as const).map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-[#102A43] text-white shadow-sm'
                    : 'bg-gray-100 text-slate-600 hover:bg-gray-200'
                }`}
              >
                {cat === 'All'
                  ? 'All Commodities'
                  : cat === 'Groundnuts'
                  ? 'Magfadi (Peanuts)'
                  : cat === 'Spices'
                  ? 'Masala (Spices)'
                  : 'Future Pipeline'}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {filteredProducts.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-3xl p-8 border border-gray-200">
            <Package className="w-12 h-12 text-slate-300 mx-auto mb-3" />
            <h3 className="text-lg font-bold text-[#102A43]">No commodities found</h3>
            <p className="text-xs text-slate-500 mt-1">Try modifying your search or filter criteria.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((product) => (
              <div
                key={product.id}
                className="bg-white rounded-3xl overflow-hidden border border-gray-200/80 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  <div className="aspect-[4/3] w-full overflow-hidden relative bg-slate-100">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-4 left-4 flex gap-2">
                      <span
                        className={`text-xs font-bold px-3 py-1 rounded-full text-white shadow-sm ${
                          product.category === 'Groundnuts'
                            ? 'bg-[#356859]'
                            : product.category === 'Spices'
                            ? 'bg-[#D6A65D] text-[#102A43]'
                            : 'bg-[#102A43]'
                        }`}
                      >
                        {product.category === 'Groundnuts' ? 'Magfadi' : product.category === 'Spices' ? 'Masala' : 'Upcoming'}
                      </span>
                      <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-white/90 text-slate-800 shadow-sm">
                        {product.origin.split(',')[0]}
                      </span>
                    </div>
                  </div>

                  <div className="p-6">
                    <h3 className="text-xl font-bold font-['Manrope'] text-[#102A43] mb-2 group-hover:text-[#D6A65D] transition-colors">
                      {product.name}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 line-clamp-2 leading-relaxed mb-4">
                      {product.shortDescription}
                    </p>

                    <div className="bg-[#F5F3EE] rounded-2xl p-3.5 space-y-1.5 text-xs text-slate-700 mb-4 border border-gray-100">
                      {Object.entries(product.specifications).slice(0, 2).map(([key, val], idx) => (
                        <div key={idx} className="flex justify-between items-center">
                          <span className="text-slate-500 font-medium">{key}:</span>
                          <span className="font-bold text-[#102A43]">{val}</span>
                        </div>
                      ))}
                      <div className="flex justify-between items-center pt-1 border-t border-gray-200/60">
                        <span className="text-slate-500 font-medium">Standard MOQ:</span>
                        <span className="font-semibold text-emerald-800">{product.moq}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-6 pt-0 flex items-center gap-3">
                  <Link
                    to={`/products/${product.slug}`}
                    className="flex-1 py-2.5 px-3 rounded-xl text-xs font-semibold bg-gray-100 hover:bg-gray-200 text-[#102A43] transition-colors flex items-center justify-center gap-1 cursor-pointer"
                  >
                    <FileText className="w-3.5 h-3.5 text-[#D6A65D]" />
                    Full Datasheet
                  </Link>

                  <button
                    onClick={() => onOpenQuote(product.name)}
                    className="flex-1 py-2.5 px-3 rounded-xl text-xs font-bold bg-[#D6A65D] hover:bg-[#c4954d] text-[#102A43] transition-colors flex items-center justify-center gap-1 shadow-sm cursor-pointer"
                  >
                    Inquire
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
