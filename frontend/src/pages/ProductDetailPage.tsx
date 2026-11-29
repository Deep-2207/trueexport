import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { PRODUCTS_DATA } from '../data/products';
import {
  ChevronRight,
  ShieldCheck,
  ArrowLeft,
  ArrowUpRight,
  FileDown,
  Printer,
  Calendar,
  Layers,
  Sparkles,
} from 'lucide-react';

interface ProductDetailPageProps {
  onOpenQuote: (productName?: string) => void;
}

export const ProductDetailPage: React.FC<ProductDetailPageProps> = ({ onOpenQuote }) => {
  const { slug } = useParams<{ slug: string }>();
  const product = PRODUCTS_DATA.find((p) => p.slug === slug) || PRODUCTS_DATA[0];

  const [activeTab, setActiveTab] = useState<'specs' | 'varieties' | 'logistics'>('specs');

  const relatedProducts = PRODUCTS_DATA.filter((p) => p.id !== product.id).slice(0, 3);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="pt-24 pb-20 bg-[#F5F3EE]">
      {/* Breadcrumb Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center gap-2 text-xs text-slate-500">
          <Link to="/" className="hover:text-[#102A43]">Home</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <Link to="/products" className="hover:text-[#102A43]">Products</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="font-semibold text-[#102A43]">{product.name}</span>
        </div>
      </div>

      {/* Main Product Showcase */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="bg-white rounded-3xl p-6 sm:p-10 shadow-xl border border-gray-100 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Image Showcase & Quick Fast-Facts */}
          <div className="lg:col-span-5 space-y-4">
            <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-slate-100 shadow-md relative group">
              <img
                src={product.image}
                alt={product.name}
                onError={(e) => {
                  (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1598965675045-45c5e72c7d05?auto=format&fit=crop&w=800&q=80';
                }}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute top-3 left-3 bg-black/60 backdrop-blur-md px-3 py-1 rounded-xl text-white text-xs font-semibold">
                HS Code: {product.hsCode}
              </div>
            </div>

            {/* Quick Export Fast-Facts Card */}
            <div className="p-4 rounded-2xl bg-[#F5F3EE] border border-gray-200/60 text-xs text-slate-700 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-slate-500">Harvest Period:</span>
                <span className="font-semibold text-[#102A43] flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-[#D6A65D]" />
                  {product.harvestSeason}
                </span>
              </div>
              <div className="flex items-center justify-between border-t border-gray-200/50 pt-2">
                <span className="text-slate-500">Expected Shelf Life:</span>
                <span className="font-semibold text-[#102A43]">{product.shelfLife}</span>
              </div>
              <div className="flex items-center justify-between border-t border-gray-200/50 pt-2">
                <span className="text-slate-500">Dispatch Port:</span>
                <span className="font-semibold text-[#102A43]">{product.originPort}</span>
              </div>
            </div>

            {/* Action Bar for Print & Export */}
            <div className="flex gap-2">
              <button
                onClick={handlePrint}
                className="flex-1 py-2 px-3 rounded-xl border border-gray-200 hover:bg-gray-50 text-xs font-semibold text-slate-700 flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5 text-slate-500" />
                Print Datasheet
              </button>
              <button
                onClick={() => onOpenQuote(product.name)}
                className="flex-1 py-2 px-3 rounded-xl border border-[#D6A65D] bg-[#D6A65D]/10 hover:bg-[#D6A65D]/20 text-xs font-semibold text-[#9e7534] flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <FileDown className="w-3.5 h-3.5 text-[#D6A65D]" />
                Get Quote
              </button>
            </div>
          </div>

          {/* Details & Specs Column */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#102A43] text-white">
                  {product.category === 'Groundnuts' ? 'Magfadi (Oilseeds)' : product.category === 'Spices' ? 'Masala (Spices)' : 'Future Agro'}
                </span>
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-gray-100 text-slate-700">
                  Origin: {product.origin}
                </span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-[#102A43] font-['Manrope']">
                {product.name}
              </h1>
            </div>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              {product.shortDescription}
            </p>

            {/* Interactive Tab Navigation */}
            <div className="flex border-b border-gray-200 gap-6 text-xs sm:text-sm">
              <button
                onClick={() => setActiveTab('specs')}
                className={`pb-3 font-bold transition-all relative cursor-pointer ${
                  activeTab === 'specs'
                    ? 'text-[#102A43] border-b-2 border-[#D6A65D]'
                    : 'text-slate-400 hover:text-slate-700'
                }`}
              >
                Technical Parameters
              </button>
              <button
                onClick={() => setActiveTab('varieties')}
                className={`pb-3 font-bold transition-all relative cursor-pointer ${
                  activeTab === 'varieties'
                    ? 'text-[#102A43] border-b-2 border-[#D6A65D]'
                    : 'text-slate-400 hover:text-slate-700'
                }`}
              >
                Varieties & Applications
              </button>
              <button
                onClick={() => setActiveTab('logistics')}
                className={`pb-3 font-bold transition-all relative cursor-pointer ${
                  activeTab === 'logistics'
                    ? 'text-[#102A43] border-b-2 border-[#D6A65D]'
                    : 'text-slate-400 hover:text-slate-700'
                }`}
              >
                Logistics & Packaging
              </button>
            </div>

            {/* Tab 1: Technical Parameters */}
            {activeTab === 'specs' && (
              <div className="space-y-4 animate-fade-in">
                <div className="border border-gray-200 rounded-2xl overflow-hidden divide-y divide-gray-200 text-xs sm:text-sm">
                  {Object.entries(product.specifications).map(([key, val], idx) => (
                    <div key={idx} className="flex justify-between p-3.5 odd:bg-[#F5F3EE]/40 even:bg-white">
                      <span className="font-medium text-slate-600">{key}</span>
                      <span className="font-bold text-[#102A43] text-right">{val}</span>
                    </div>
                  ))}
                </div>
                <div className="p-3 bg-emerald-50 rounded-xl border border-emerald-100 text-xs text-emerald-800 flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Lab analysis reports (COA, moisture, aflatoxin) issued per commercial invoice.</span>
                </div>
              </div>
            )}

            {/* Tab 2: Varieties & Applications */}
            {activeTab === 'varieties' && (
              <div className="space-y-5 animate-fade-in">
                <div>
                  <h4 className="text-xs uppercase font-bold text-slate-500 tracking-wider mb-2 flex items-center gap-1.5">
                    <Layers className="w-3.5 h-3.5 text-[#D6A65D]" />
                    Available Export Varieties
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {product.varieties.map((v, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1.5 rounded-xl bg-gray-100 text-slate-800 font-semibold text-xs border border-gray-200"
                      >
                        {v}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-xs uppercase font-bold text-slate-500 tracking-wider mb-2 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-[#D6A65D]" />
                    Primary Industry Applications
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {product.applications.map((app, idx) => (
                      <div
                        key={idx}
                        className="p-3 rounded-xl bg-[#F5F3EE] text-xs font-medium text-[#263445] flex items-center gap-2"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-[#D6A65D]" />
                        <span>{app}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Tab 3: Logistics & Packaging */}
            {activeTab === 'logistics' && (
              <div className="space-y-4 animate-fade-in">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div className="p-4 rounded-2xl bg-[#F5F3EE] border border-gray-200/60 space-y-1">
                    <div className="text-slate-500 font-medium">Standard Packaging:</div>
                    <div className="font-bold text-[#102A43] text-sm">{product.packaging}</div>
                  </div>
                  <div className="p-4 rounded-2xl bg-[#F5F3EE] border border-gray-200/60 space-y-1">
                    <div className="text-slate-500 font-medium">Loading Capacity:</div>
                    <div className="font-bold text-[#102A43] text-sm">{product.loadingCapacity}</div>
                  </div>
                  <div className="p-4 rounded-2xl bg-[#F5F3EE] border border-gray-200/60 space-y-1">
                    <div className="text-slate-500 font-medium">Minimum Order Quantity (MOQ):</div>
                    <div className="font-bold text-emerald-800 text-sm">{product.moq}</div>
                  </div>
                  <div className="p-4 rounded-2xl bg-[#F5F3EE] border border-gray-200/60 space-y-1">
                    <div className="text-slate-500 font-medium">Departure Port Terminal:</div>
                    <div className="font-bold text-[#102A43] text-sm">{product.originPort}</div>
                  </div>
                </div>
              </div>
            )}

            {/* CTAs */}
            <div className="flex flex-wrap gap-4 pt-4 border-t border-gray-100">
              <button
                onClick={() => onOpenQuote(product.name)}
                className="flex-1 py-3.5 px-6 rounded-xl font-bold bg-[#D6A65D] hover:bg-[#c4954d] text-[#102A43] text-sm transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer"
              >
                Request Quotation & Proforma
                <ArrowUpRight className="w-4 h-4" />
              </button>

              <Link
                to="/products"
                className="py-3.5 px-6 rounded-xl font-semibold bg-gray-100 hover:bg-gray-200 text-slate-700 text-sm flex items-center gap-2"
              >
                <ArrowLeft className="w-4 h-4" />
                All Products
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Related Products */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h2 className="text-2xl font-bold font-['Manrope'] text-[#102A43] mb-6">
          Related Gujarat Commodities
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {relatedProducts.map((rel) => (
            <Link
              key={rel.id}
              to={`/products/${rel.slug}`}
              className="bg-white p-5 rounded-2xl border border-gray-200 shadow-sm hover:shadow-md transition-all group flex items-center gap-4"
            >
              <img
                src={rel.image}
                alt={rel.name}
                className="w-16 h-16 rounded-xl object-cover shrink-0"
              />
              <div>
                <span className="text-[11px] font-bold text-[#D6A65D] uppercase">{rel.category}</span>
                <h4 className="text-sm font-bold text-[#102A43] group-hover:text-[#D6A65D] transition-colors line-clamp-1">
                  {rel.name}
                </h4>
                <span className="text-xs text-slate-500">View Specs &rarr;</span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
};
