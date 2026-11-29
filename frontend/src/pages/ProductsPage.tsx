import React, { useState, useMemo } from 'react';
import { PRODUCTS_DATA, type Product } from '../data/products';
import { Link } from 'react-router-dom';
import {
  Search,
  Package,
  ArrowUpRight,
  FileText,
  SlidersHorizontal,
  X,
  ShieldCheck,
  Check,
  Calendar,
  Layers,
} from 'lucide-react';

interface ProductsPageProps {
  onOpenQuote: (productName?: string) => void;
}

export const ProductsPage: React.FC<ProductsPageProps> = ({ onOpenQuote }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'All' | 'Groundnuts' | 'Spices' | 'Upcoming'>('All');
  const [selectedForm, setSelectedForm] = useState<'All' | 'Kernels' | 'Whole Seeds' | 'Powder'>('All');
  const [sortBy, setSortBy] = useState<'default' | 'name-asc' | 'name-desc'>('default');
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  const filteredProducts = useMemo(() => {
    let list = PRODUCTS_DATA.filter((p) => {
      const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
      const matchesSearch =
        p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.shortDescription.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.origin.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.hsCode.includes(searchTerm);

      let matchesForm = true;
      if (selectedForm === 'Kernels') {
        matchesForm = p.name.toLowerCase().includes('kernels') || p.name.toLowerCase().includes('peanuts') || p.name.toLowerCase().includes('groundnuts');
      } else if (selectedForm === 'Whole Seeds') {
        matchesForm = p.name.toLowerCase().includes('seeds') || p.name.toLowerCase().includes('jeera') || p.name.toLowerCase().includes('dhaniya') || p.name.toLowerCase().includes('fingers') || p.name.toLowerCase().includes('chilli');
      } else if (selectedForm === 'Powder') {
        matchesForm = p.name.toLowerCase().includes('powder') || p.shortDescription.toLowerCase().includes('powder');
      }

      return matchesCategory && matchesSearch && matchesForm;
    });

    if (sortBy === 'name-asc') {
      list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortBy === 'name-desc') {
      list = [...list].sort((a, b) => b.name.localeCompare(a.name));
    }

    return list;
  }, [searchTerm, selectedCategory, selectedForm, sortBy]);

  return (
    <div className="pt-24 pb-20 bg-[#F5F3EE]">
      {/* Header Banner */}
      <section className="bg-[#102A43] text-white py-16 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="max-w-7xl mx-auto text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 text-[#D6A65D] text-xs font-bold uppercase tracking-wider">
            <Package className="w-3.5 h-3.5" />
            Export Commodity Catalogue
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold font-['Manrope']">
            Magfadi & Gujarat Spices Catalogue
          </h1>
          <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Direct farmer-procured agricultural commodities from Saurashtra and Unjha mandis. Standardized laboratory parameters, moisture-controlled storage, and Mundra/Kandla port loading.
          </p>
        </div>
      </section>

      {/* Main Filter & Search Control Panel */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 z-20 relative">
        <div className="bg-white rounded-3xl p-5 sm:p-7 shadow-xl border border-gray-100 space-y-4">
          <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
            {/* Search Box */}
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search by commodity name, HS code (e.g. 1202.42), or origin..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm focus:ring-2 focus:ring-[#D6A65D] focus:border-transparent outline-none"
              />
            </div>

            {/* Sorting Dropdown */}
            <div className="flex items-center gap-2 shrink-0">
              <SlidersHorizontal className="w-4 h-4 text-slate-400" />
              <span className="text-xs font-medium text-slate-500">Sort:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="px-3 py-2 rounded-xl border border-gray-200 text-xs font-semibold text-slate-700 bg-white outline-none focus:ring-2 focus:ring-[#D6A65D]"
              >
                <option value="default">Default Order</option>
                <option value="name-asc">Commodity Name (A to Z)</option>
                <option value="name-desc">Commodity Name (Z to A)</option>
              </select>
            </div>
          </div>

          {/* Category Tabs */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-gray-100">
            <div className="flex flex-wrap gap-2">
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
                    ? 'Magfadi (Groundnuts)'
                    : cat === 'Spices'
                    ? 'Masala (Spices)'
                    : 'Upcoming Pipeline'}
                </button>
              ))}
            </div>

            {/* Secondary Form Filter */}
            <div className="flex items-center gap-1.5 text-xs">
              <span className="text-slate-400 font-medium hidden sm:inline">Form:</span>
              {(['All', 'Kernels', 'Whole Seeds', 'Powder'] as const).map((form) => (
                <button
                  key={form}
                  onClick={() => setSelectedForm(form)}
                  className={`px-2.5 py-1 rounded-lg font-medium transition-colors cursor-pointer ${
                    selectedForm === form
                      ? 'bg-[#D6A65D] text-[#102A43] font-bold'
                      : 'bg-[#F5F3EE] text-slate-600 hover:bg-gray-200'
                  }`}
                >
                  {form}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Product Results Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex items-center justify-between text-xs text-slate-500 mb-6">
          <span>
            Showing <strong>{filteredProducts.length}</strong> export commodities
          </span>
          <span className="text-emerald-700 font-medium flex items-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5" />
            All items available for Mundra / Kandla Port container stuffing
          </span>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-3xl p-8 border border-gray-200">
            <Package className="w-12 h-12 text-slate-300 mx-auto mb-3" />
            <h3 className="text-lg font-bold text-[#102A43]">No commodities found</h3>
            <p className="text-xs text-slate-500 mt-1">Try modifying your search keywords or active filters.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((product) => (
              <div
                key={product.id}
                className="bg-white rounded-3xl overflow-hidden border border-gray-200/80 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  {/* Product Image & Badges */}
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
                        {product.category === 'Groundnuts' ? 'Magfadi' : product.category === 'Spices' ? 'Masala' : 'Upcoming'}
                      </span>
                      <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md text-white shadow-sm">
                        HS: {product.hsCode}
                      </span>
                    </div>

                    <div className="absolute bottom-3 right-3">
                      <span className="text-[11px] font-semibold px-2 py-0.5 rounded-md bg-white/90 text-slate-800 shadow-sm">
                        {product.origin.split(',')[0]}
                      </span>
                    </div>
                  </div>

                  {/* Card Content */}
                  <div className="p-6">
                    <h3 className="text-xl font-bold font-['Manrope'] text-[#102A43] mb-2 group-hover:text-[#D6A65D] transition-colors">
                      {product.name}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 line-clamp-2 leading-relaxed mb-4">
                      {product.shortDescription}
                    </p>

                    {/* Quick Specs Snapshot */}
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

                {/* Card Actions */}
                <div className="p-6 pt-0 flex items-center gap-2.5">
                  <button
                    onClick={() => setQuickViewProduct(product)}
                    className="py-2.5 px-3 rounded-xl text-xs font-semibold bg-gray-100 hover:bg-gray-200 text-[#102A43] transition-colors flex items-center justify-center gap-1 cursor-pointer"
                    title="Quick Specs Preview"
                  >
                    <FileText className="w-3.5 h-3.5 text-[#D6A65D]" />
                    Quick Specs
                  </button>

                  <Link
                    to={`/products/${product.slug}`}
                    className="flex-1 py-2.5 px-3 rounded-xl text-xs font-semibold bg-[#102A43] hover:bg-[#1b3d5f] text-white transition-colors flex items-center justify-center gap-1 text-center"
                  >
                    Datasheet
                  </Link>

                  <button
                    onClick={() => onOpenQuote(product.name)}
                    className="py-2.5 px-3 rounded-xl text-xs font-bold bg-[#D6A65D] hover:bg-[#c4954d] text-[#102A43] transition-colors flex items-center justify-center gap-1 shadow-sm cursor-pointer"
                    title="Inquire Price"
                  >
                    Quote
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Quick Specs Modal */}
      {quickViewProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
          <div className="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-2xl border border-gray-100 space-y-6 max-h-[90vh] overflow-y-auto">
            <div className="flex items-start justify-between pb-3 border-b border-gray-100">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#D6A65D]">
                  HS Code: {quickViewProduct.hsCode} &bull; {quickViewProduct.category}
                </span>
                <h3 className="text-2xl font-extrabold text-[#102A43] font-['Manrope'] mt-0.5">
                  {quickViewProduct.name}
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">Origin: {quickViewProduct.origin}</p>
              </div>
              <button
                onClick={() => setQuickViewProduct(null)}
                className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 text-slate-700 flex items-center justify-center font-bold text-sm cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-sm text-slate-600 leading-relaxed">
              {quickViewProduct.shortDescription}
            </p>

            {/* Specifications Table */}
            <div>
              <h4 className="text-xs uppercase font-bold text-slate-500 tracking-wider mb-2">
                Verified Export Parameters
              </h4>
              <div className="border border-gray-200 rounded-2xl overflow-hidden divide-y divide-gray-200 text-xs sm:text-sm">
                {Object.entries(quickViewProduct.specifications).map(([key, val], idx) => (
                  <div key={idx} className="flex justify-between p-3 odd:bg-[#F5F3EE]/40 even:bg-white">
                    <span className="font-medium text-slate-600">{key}</span>
                    <span className="font-bold text-[#102A43] text-right">{val}</span>
                  </div>
                ))}
                <div className="flex justify-between p-3 bg-emerald-50/50">
                  <span className="font-medium text-emerald-900">Packaging</span>
                  <span className="font-bold text-emerald-900 text-right">{quickViewProduct.packaging}</span>
                </div>
                <div className="flex justify-between p-3 bg-amber-50/50">
                  <span className="font-medium text-amber-900">MOQ</span>
                  <span className="font-bold text-amber-900 text-right">{quickViewProduct.moq}</span>
                </div>
              </div>
            </div>

            {/* Varieties & Harvest Season */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="p-3 bg-[#F5F3EE] rounded-xl space-y-1">
                <span className="text-slate-500 font-medium flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-[#D6A65D]" />
                  Harvest Period:
                </span>
                <span className="font-bold text-[#102A43] block">{quickViewProduct.harvestSeason}</span>
              </div>
              <div className="p-3 bg-[#F5F3EE] rounded-xl space-y-1">
                <span className="text-slate-500 font-medium flex items-center gap-1">
                  <Layers className="w-3.5 h-3.5 text-[#D6A65D]" />
                  Port Terminal:
                </span>
                <span className="font-bold text-[#102A43] block">{quickViewProduct.originPort}</span>
              </div>
            </div>

            <div className="p-3 bg-blue-50 rounded-xl border border-blue-100 text-xs text-blue-900 flex items-center gap-2">
              <Check className="w-4 h-4 text-blue-600 shrink-0" />
              <span>Full phytosanitary and COA lab analysis certificates provided with shipping invoice.</span>
            </div>

            <div className="flex gap-3 pt-2">
              <button
                onClick={() => {
                  const pName = quickViewProduct.name;
                  setQuickViewProduct(null);
                  onOpenQuote(pName);
                }}
                className="flex-1 py-3 rounded-xl font-bold bg-[#D6A65D] hover:bg-[#c4954d] text-[#102A43] text-xs sm:text-sm shadow-md cursor-pointer"
              >
                Inquire Price for {quickViewProduct.name.split(' ')[0]}
              </button>
              <Link
                to={`/products/${quickViewProduct.slug}`}
                onClick={() => setQuickViewProduct(null)}
                className="px-5 py-3 rounded-xl font-semibold bg-gray-100 hover:bg-gray-200 text-slate-700 text-xs sm:text-sm text-center"
              >
                View Full Page
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
