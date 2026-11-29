import React, { useState } from 'react';
import { PRODUCTS_DATA, type Product } from '../../data/products';
import { Package, FileText, Check, ChevronRight } from 'lucide-react';

interface FeaturedProductsProps {
  onOpenQuote: (productName?: string) => void;
  selectedCategoryFilter?: string;
}

export const FeaturedProducts: React.FC<FeaturedProductsProps> = ({
  onOpenQuote,
  selectedCategoryFilter,
}) => {
  const [filter, setFilter] = useState<'All' | 'Groundnuts' | 'Spices' | 'Upcoming'>(
    (selectedCategoryFilter as any) || 'All'
  );
  const [activeSpecProduct, setActiveSpecProduct] = useState<Product | null>(null);

  const filteredProducts = PRODUCTS_DATA.filter((product) => {
    if (filter === 'All') return true;
    return product.category === filter;
  });

  return (
    <section id="products" className="py-24 bg-[#F5F3EE]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#102A43]/5 text-[#102A43] text-xs font-bold uppercase tracking-wider mb-3">
              <Package className="w-3.5 h-3.5 text-[#D6A65D]" />
              Export Catalog
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#102A43] font-['Manrope']">
              Magfadi & Indian Masala Catalog
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-2 max-w-2xl">
              Procured from Gujarat farming belts, machine cleaned, sortex graded, and packed for container export via Mundra and Kandla ports.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center gap-2 bg-white p-1.5 rounded-2xl border border-gray-200 shadow-sm self-start md:self-auto">
            {(['All', 'Groundnuts', 'Spices', 'Upcoming'] as const).map((category) => (
              <button
                key={category}
                onClick={() => setFilter(category)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                  filter === category
                    ? 'bg-[#102A43] text-white shadow-sm'
                    : 'text-slate-600 hover:text-[#102A43] hover:bg-gray-100'
                }`}
              >
                {category === 'All'
                  ? 'All Commodities'
                  : category === 'Groundnuts'
                  ? 'Magfadi (Peanuts)'
                  : category === 'Spices'
                  ? 'Masala (Spices)'
                  : 'Future Agro Goods'}
              </button>
            ))}
          </div>
        </div>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-3xl overflow-hidden border border-gray-200/80 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                {/* Product Image */}
                <div className="aspect-[4/3] w-full overflow-hidden relative bg-slate-100">
                  <img
                    src={product.image}
                    alt={product.name}
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1598965675045-45c5e72c7d05?auto=format&fit=crop&w=800&q=80';
                    }}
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
                      {product.category === 'Groundnuts'
                        ? 'Magfadi'
                        : product.category === 'Spices'
                        ? 'Masala'
                        : 'Future Pipeline'}
                    </span>
                    <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-white/90 text-slate-800 shadow-sm">
                      {product.origin.split(',')[0]}
                    </span>
                  </div>
                </div>

                {/* Details Content */}
                <div className="p-6">
                  <h3 className="text-xl font-bold font-['Manrope'] text-[#102A43] mb-2 group-hover:text-[#D6A65D] transition-colors">
                    {product.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 line-clamp-2 leading-relaxed mb-4">
                    {product.shortDescription}
                  </p>

                  {/* Quick Specs Highlight Box */}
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

              {/* Actions Footer */}
              <div className="p-6 pt-0 flex items-center gap-3">
                <button
                  onClick={() => setActiveSpecProduct(product)}
                  className="flex-1 py-2.5 px-3 rounded-xl text-xs font-semibold bg-gray-100 hover:bg-gray-200 text-[#102A43] transition-colors flex items-center justify-center gap-1 cursor-pointer"
                >
                  <FileText className="w-3.5 h-3.5 text-[#D6A65D]" />
                  Tech Specs
                </button>

                <button
                  onClick={() => onOpenQuote(product.name)}
                  className="flex-1 py-2.5 px-3 rounded-xl text-xs font-bold bg-[#D6A65D] hover:bg-[#c4954d] text-[#102A43] transition-colors flex items-center justify-center gap-1 shadow-sm cursor-pointer"
                >
                  Request Quote
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Technical Specifications Modal */}
      {activeSpecProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
          <div className="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-2xl border border-gray-100 space-y-6 max-h-[90vh] overflow-y-auto">
            <div className="flex items-start justify-between">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#D6A65D]">
                  {activeSpecProduct.category} Export Sheet
                </span>
                <h3 className="text-2xl font-extrabold text-[#102A43] font-['Manrope'] mt-1">
                  {activeSpecProduct.name}
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">Origin: {activeSpecProduct.origin}</p>
              </div>
              <button
                onClick={() => setActiveSpecProduct(null)}
                className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 text-slate-700 flex items-center justify-center font-bold text-sm cursor-pointer"
              >
                &times;
              </button>
            </div>

            <p className="text-sm text-slate-600 leading-relaxed">
              {activeSpecProduct.shortDescription}
            </p>

            {/* Specifications Table */}
            <div>
              <h4 className="text-xs uppercase font-bold text-slate-500 tracking-wider mb-2">
                Standard Verified Parameters
              </h4>
              <div className="border border-gray-200 rounded-2xl overflow-hidden divide-y divide-gray-200 text-xs sm:text-sm">
                {Object.entries(activeSpecProduct.specifications).map(([key, val], idx) => (
                  <div key={idx} className="flex justify-between p-3 odd:bg-[#F5F3EE]/50 even:bg-white">
                    <span className="font-medium text-slate-600">{key}</span>
                    <span className="font-bold text-[#102A43] text-right">{val}</span>
                  </div>
                ))}
                <div className="flex justify-between p-3 bg-emerald-50/50">
                  <span className="font-medium text-emerald-900">Packaging Type</span>
                  <span className="font-bold text-emerald-900 text-right">{activeSpecProduct.packaging}</span>
                </div>
                <div className="flex justify-between p-3 bg-amber-50/50">
                  <span className="font-medium text-amber-900">Minimum Order (MOQ)</span>
                  <span className="font-bold text-amber-900 text-right">{activeSpecProduct.moq}</span>
                </div>
              </div>
            </div>

            <div className="p-3.5 bg-blue-50 rounded-2xl border border-blue-100 text-xs text-blue-900 flex items-center gap-2">
              <Check className="w-4 h-4 text-blue-600 shrink-0" />
              <span>Tested for moisture, count/purity, and free from artificial colorants/adulterants.</span>
            </div>

            <div className="flex gap-3 pt-2">
              <button
                onClick={() => {
                  const prod = activeSpecProduct.name;
                  setActiveSpecProduct(null);
                  onOpenQuote(prod);
                }}
                className="flex-1 py-3 rounded-xl font-bold text-sm bg-[#D6A65D] hover:bg-[#c4954d] text-[#102A43] shadow-md cursor-pointer"
              >
                Inquire About {activeSpecProduct.name.split(' ')[0]}
              </button>
              <button
                onClick={() => setActiveSpecProduct(null)}
                className="px-5 py-3 rounded-xl text-sm font-semibold bg-gray-100 hover:bg-gray-200 text-slate-700 cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
