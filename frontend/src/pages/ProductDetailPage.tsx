import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { PRODUCTS_DATA } from '../data/products';
import { ChevronRight, ShieldCheck, Box, Truck, ArrowLeft, ArrowUpRight } from 'lucide-react';

interface ProductDetailPageProps {
  onOpenQuote: (productName?: string) => void;
}

export const ProductDetailPage: React.FC<ProductDetailPageProps> = ({ onOpenQuote }) => {
  const { slug } = useParams<{ slug: string }>();
  const product = PRODUCTS_DATA.find((p) => p.slug === slug) || PRODUCTS_DATA[0];

  const relatedProducts = PRODUCTS_DATA.filter((p) => p.id !== product.id).slice(0, 3);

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
          {/* Image Showcase */}
          <div className="lg:col-span-5 space-y-4">
            <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-slate-100 shadow-md">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-4 rounded-2xl bg-[#F5F3EE] border border-gray-200/60 text-xs text-slate-700 space-y-2">
              <div className="flex items-center gap-2 font-semibold text-[#102A43]">
                <ShieldCheck className="w-4 h-4 text-[#356859]" />
                Lab Certified Quality Assurance
              </div>
              <p className="text-slate-500">
                Pre-shipment inspection certificates (COA, Phytosanitary, Fumigation) issued for every container.
              </p>
            </div>
          </div>

          {/* Details & Specs Column */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#102A43] text-white">
                  {product.category}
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

            {/* Parameter Specifications Table */}
            <div>
              <h3 className="text-xs uppercase font-bold text-slate-500 tracking-wider mb-3">
                Export Technical Parameters
              </h3>
              <div className="border border-gray-200 rounded-2xl overflow-hidden divide-y divide-gray-200 text-xs sm:text-sm">
                {Object.entries(product.specifications).map(([key, val], idx) => (
                  <div key={idx} className="flex justify-between p-3.5 odd:bg-[#F5F3EE]/40 even:bg-white">
                    <span className="font-medium text-slate-600">{key}</span>
                    <span className="font-bold text-[#102A43]">{val}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Logistics & MOQ Snippets */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl bg-[#F5F3EE] border border-gray-200/60 flex items-start gap-3">
                <Box className="w-5 h-5 text-[#D6A65D] shrink-0 mt-0.5" />
                <div className="text-xs">
                  <strong className="block text-slate-800">Export Packaging:</strong>
                  <span className="text-slate-600">{product.packaging}</span>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-[#F5F3EE] border border-gray-200/60 flex items-start gap-3">
                <Truck className="w-5 h-5 text-[#356859] shrink-0 mt-0.5" />
                <div className="text-xs">
                  <strong className="block text-slate-800">Minimum Order (MOQ):</strong>
                  <span className="text-slate-600">{product.moq}</span>
                </div>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4 pt-2">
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
                Back to Catalog
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Related Products */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h2 className="text-2xl font-bold font-['Manrope'] text-[#102A43] mb-6">
          Related Gujarat Agro Commodities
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
