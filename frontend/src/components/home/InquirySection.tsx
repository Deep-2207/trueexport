import React, { useState } from 'react';
import { Send, CheckCircle2, AlertCircle } from 'lucide-react';
import { PRODUCTS_DATA } from '../../data/products';

interface InquirySectionProps {
  initialProduct?: string;
}

export const InquirySection: React.FC<InquirySectionProps> = ({ initialProduct = '' }) => {
  const [formData, setFormData] = useState({
    fullName: '',
    companyName: '',
    email: '',
    phone: '',
    country: '',
    product: initialProduct || '',
    quantity: '',
    inquiryType: 'Product quotation',
    message: '',
  });

  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Frontend validation
    if (!formData.fullName.trim() || !formData.email.trim() || !formData.companyName.trim()) {
      setStatus('error');
      setErrorMessage('Please fill in your name, company, and valid business email.');
      return;
    }

    if (!formData.email.includes('@') || !formData.email.includes('.')) {
      setStatus('error');
      setErrorMessage('Please enter a valid email address.');
      return;
    }

    setStatus('submitting');

    // Simulate reliable submission (will connect to backend API in Phase 6/8)
    setTimeout(() => {
      setStatus('success');
    }, 800);
  };

  return (
    <section id="quote" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#102A43] rounded-3xl p-8 sm:p-14 text-white shadow-2xl relative overflow-hidden">
          {/* Subtle background glow */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#D6A65D]/10 rounded-full blur-3xl pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 relative z-10">
            {/* Left Column: Heading and Promises */}
            <div className="lg:col-span-5 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-[#D6A65D] text-xs font-bold uppercase tracking-wider">
                Direct Trade Inquiry
              </div>

              <h2 className="text-3xl sm:text-4xl font-extrabold font-['Manrope'] text-white leading-tight">
                Request a Formal Quotation & Specification Sheet
              </h2>

              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                Connect directly with our export logistics desk. We provide formal Proforma Invoices, CIF/FOB pricing, container loading schedules, and third-party laboratory certifications.
              </p>

              <div className="space-y-4 pt-4 border-t border-white/10">
                <div className="flex items-center gap-3 text-xs sm:text-sm text-slate-200">
                  <div className="w-8 h-8 rounded-full bg-[#D6A65D]/20 text-[#D6A65D] flex items-center justify-center shrink-0 font-bold">
                    ✓
                  </div>
                  <span>Guaranteed quote turnaround within 24 business hours</span>
                </div>
                <div className="flex items-center gap-3 text-xs sm:text-sm text-slate-200">
                  <div className="w-8 h-8 rounded-full bg-[#D6A65D]/20 text-[#D6A65D] flex items-center justify-center shrink-0 font-bold">
                    ✓
                  </div>
                  <span>Transparent FOB (Mundra/Kandla Port, Gujarat) and CIF port terms</span>
                </div>
                <div className="flex items-center gap-3 text-xs sm:text-sm text-slate-200">
                  <div className="w-8 h-8 rounded-full bg-[#D6A65D]/20 text-[#D6A65D] flex items-center justify-center shrink-0 font-bold">
                    ✓
                  </div>
                  <span>Pre-shipment batch samples provided for prospective buyers</span>
                </div>
              </div>
            </div>

            {/* Right Column: Interactive Form */}
            <div className="lg:col-span-7 bg-white text-[#263445] p-6 sm:p-8 rounded-2xl shadow-xl">
              {status === 'success' ? (
                <div className="py-12 text-center space-y-4">
                  <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>
                  <h3 className="text-2xl font-bold font-['Manrope'] text-[#102A43]">
                    Quotation Request Received!
                  </h3>
                  <p className="text-sm text-slate-600 max-w-md mx-auto">
                    Thank you, <strong>{formData.fullName}</strong>. Our export desk has logged your inquiry for <strong>{formData.product || 'commodities'}</strong>. A dedicated trade representative will contact you at <strong>{formData.email}</strong> within 24 hours.
                  </p>
                  <button
                    onClick={() => {
                      setStatus('idle');
                      setFormData({
                        fullName: '',
                        companyName: '',
                        email: '',
                        phone: '',
                        country: '',
                        product: '',
                        quantity: '',
                        inquiryType: 'Product quotation',
                        message: '',
                      });
                    }}
                    className="px-6 py-2.5 rounded-xl font-semibold bg-[#102A43] text-white text-xs hover:bg-[#1b3d5f] cursor-pointer"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {status === 'error' && (
                    <div className="p-3 bg-red-50 text-red-700 text-xs rounded-xl flex items-center gap-2 border border-red-200">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span>{errorMessage}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleChange}
                        placeholder="e.g. John Doe"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-xs focus:ring-2 focus:ring-[#D6A65D] focus:border-transparent outline-none"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Company Name *
                      </label>
                      <input
                        type="text"
                        name="companyName"
                        value={formData.companyName}
                        onChange={handleChange}
                        placeholder="e.g. Global Trading LLC"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-xs focus:ring-2 focus:ring-[#D6A65D] focus:border-transparent outline-none"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Business Email *
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="john@example.com"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-xs focus:ring-2 focus:ring-[#D6A65D] focus:border-transparent outline-none"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Phone / WhatsApp
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+971 50 123 4567"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-xs focus:ring-2 focus:ring-[#D6A65D] focus:border-transparent outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Destination Country
                      </label>
                      <input
                        type="text"
                        name="country"
                        value={formData.country}
                        onChange={handleChange}
                        placeholder="e.g. UAE, Kuwait, Germany"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-xs focus:ring-2 focus:ring-[#D6A65D] focus:border-transparent outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Commodity of Interest
                      </label>
                      <select
                        name="product"
                        value={formData.product}
                        onChange={handleChange}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-xs focus:ring-2 focus:ring-[#D6A65D] focus:border-transparent outline-none bg-white"
                      >
                        <option value="">Select a commodity</option>
                        {PRODUCTS_DATA.map((p) => (
                          <option key={p.id} value={p.name}>
                            {p.name}
                          </option>
                        ))}
                        <option value="Custom Mineral Inquiries">Other / Custom Minerals</option>
                        <option value="Custom Agricultural Inquiries">Other Agricultural Produce</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Target Volume / MOQ
                      </label>
                      <input
                        type="text"
                        name="quantity"
                        value={formData.quantity}
                        onChange={handleChange}
                        placeholder="e.g. 1x20ft FCL / 50 MT"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-xs focus:ring-2 focus:ring-[#D6A65D] focus:border-transparent outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Inquiry Type
                    </label>
                    <select
                      name="inquiryType"
                      value={formData.inquiryType}
                      onChange={handleChange}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-xs focus:ring-2 focus:ring-[#D6A65D] focus:border-transparent outline-none bg-white"
                    >
                      <option value="Product quotation">Product Quotation</option>
                      <option value="Bulk purchase">Bulk Purchase / Long-term Contract</option>
                      <option value="Import inquiry">Import Sourcing into India</option>
                      <option value="Export inquiry">Overseas Export Request</option>
                      <option value="Supplier partnership">Supplier / Mine Partnership</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Specifications or Specific Requirements
                    </label>
                    <textarea
                      name="message"
                      rows={3}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Please mention iodine number, mesh size, target discharge port, or specific packaging..."
                      className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-xs focus:ring-2 focus:ring-[#D6A65D] focus:border-transparent outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="w-full py-3.5 rounded-xl font-bold bg-[#D6A65D] hover:bg-[#c4954d] text-[#102A43] text-sm transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer"
                  >
                    {status === 'submitting' ? (
                      <span>Processing Request...</span>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Submit Request for Quotation</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
