'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, CheckCircle2, Loader2, ShieldCheck } from 'lucide-react';

export default function QuoteModal({ isOpen, onClose, initialProduct = '', initialHsn = '' }) {
  const [formData, setFormData] = useState({
    fullName: '',
    companyName: '',
    email: '',
    phone: '',
    product: initialProduct || '',
    message: '',
  });

  useEffect(() => {
    if (initialProduct) {
      setFormData((prev) => ({ 
        ...prev, 
        product: initialProduct,
      }));
    }
  }, [initialProduct, initialHsn]);

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [inquiryResult, setInquiryResult] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Use Google Apps Script Endpoint
      const response = await fetch('https://script.google.com/macros/s/AKfycbxwLSqtj9tiMNiQSpC9cgGaC7mn_KnO-KLYGBHO5kh77XML_xNf-zsTLoUxVerGXT47/exec', {
        method: 'POST',
        headers: { 
          'Content-Type': 'text/plain;charset=utf-8',
        },
        body: JSON.stringify({
          type: 'inquiry',
          name: formData.fullName || formData.companyName,
          company: formData.companyName,
          email: formData.email,
          phone: formData.phone,
          product: formData.product || 'General Commercial Inquiry',
          hsnCode: '',
          quantity: '',
          destinationPort: '',
          message: formData.message,
        }),
      });

      if (response.ok) {
        setInquiryResult({ inquiryId: 'NEX-INQ-SUCCESS' });
        setSubmitted(true);
      } else {
        alert('Failed to submit inquiry. Please try again.');
      }
    } catch (err) {
      console.error('Inquiry Submission Error:', err);
      alert('Network error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleResetAndClose = () => {
    setSubmitted(false);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 overflow-hidden font-['Inter',sans-serif]">
        {/* Soft emerald backdrop blur */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={handleResetAndClose}
          className="fixed inset-0 bg-[#041422]/70 backdrop-blur-md"
        />

        {/* Modal Window — Pure Inquiry Button Theme: Emerald #00A982 + White + Emerald Glow */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 12 }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
          className="relative w-full max-w-2xl bg-white text-slate-900 rounded-2xl shadow-[0_15px_50px_rgba(0,169,130,0.35)] overflow-hidden border-2 border-[#00A982] z-10 max-h-[92vh] flex flex-col"
        >
          {/* Header styled exactly like the Inquiry Button */}
          <div className="bg-[#00A982] px-6 sm:px-8 py-5 text-white flex justify-between items-center shrink-0 border-b border-emerald-400/40 shadow-[0_4px_16px_rgba(0,169,130,0.25)]">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#008f6e] bg-white px-2.5 py-0.5 rounded-full shadow-xs">
                  COMMERCIAL INQUIRY
                </span>
              </div>
              <h3 className="text-xl sm:text-2xl font-black tracking-tight text-white mt-1.5">
                Inquiry Form
              </h3>
              <p className="text-xs text-emerald-50 mt-0.5">
                Direct export desk for rice, pulses &amp; spices procurement
              </p>
            </div>
            <button
              onClick={handleResetAndClose}
              className="w-8 h-8 rounded-full bg-white/20 hover:bg-white/30 text-white flex items-center justify-center transition-colors"
              aria-label="Close"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Form Content */}
          <div className="p-6 sm:p-8 overflow-y-auto flex-1 custom-scrollbar bg-gradient-to-b from-[#f2fbf7] to-white">
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="py-10 text-center flex flex-col items-center justify-center space-y-4"
              >
                <div className="w-16 h-16 bg-[#00A982]/15 text-[#00A982] rounded-full flex items-center justify-center shadow-lg shadow-[#00A982]/20 border-2 border-[#00A982]">
                  <CheckCircle2 className="w-9 h-9" />
                </div>
                <h4 className="text-2xl font-extrabold text-slate-900">
                  Inquiry Submitted Successfully!
                </h4>
                <p className="text-xs font-bold text-[#008f6e] bg-[#00A982]/15 py-1.5 px-4 rounded-full border border-[#00A982]/30">
                  Reference ID: {inquiryResult?.inquiryId || 'NEX-INQ-SUCCESS'}
                </p>
                <p className="text-slate-600 text-sm max-w-md leading-relaxed font-normal">
                  Thank you! Our international export desk will review your requirements and respond with detailed commodity specs and pricing within 4 hours.
                </p>
                <button
                  onClick={handleResetAndClose}
                  className="mt-3 px-7 py-2.5 bg-[#00A982] hover:bg-[#00B48A] text-white font-extrabold text-xs uppercase tracking-wider rounded-full shadow-[0_4px_16px_rgba(0,169,130,0.4)] border border-emerald-400/40 transition-all"
                >
                  Close Window
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                
                {/* Company Name & Contact Person */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-[#008f6e] uppercase tracking-wider mb-1.5">
                      Company Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Al-Madina Trading LLC"
                      value={formData.companyName}
                      onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border-2 border-[#00A982]/30 bg-white text-slate-900 placeholder:text-slate-400 focus:border-[#00A982] focus:ring-4 focus:ring-[#00A982]/15 outline-none text-xs sm:text-sm font-medium transition-all shadow-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#008f6e] uppercase tracking-wider mb-1.5">
                      Contact Person / Name
                    </label>
                    <input
                      type="text"
                      placeholder="Your full name"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border-2 border-[#00A982]/30 bg-white text-slate-900 placeholder:text-slate-400 focus:border-[#00A982] focus:ring-4 focus:ring-[#00A982]/15 outline-none text-xs sm:text-sm font-medium transition-all shadow-xs"
                    />
                  </div>
                </div>

                {/* Company Email & Phone */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-[#008f6e] uppercase tracking-wider mb-1.5">
                      Business Email *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="procurement@company.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border-2 border-[#00A982]/30 bg-white text-slate-900 placeholder:text-slate-400 focus:border-[#00A982] focus:ring-4 focus:ring-[#00A982]/15 outline-none text-xs sm:text-sm font-medium transition-all shadow-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#008f6e] uppercase tracking-wider mb-1.5">
                      Phone / WhatsApp *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="Phone with country code"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border-2 border-[#00A982]/30 bg-white text-slate-900 placeholder:text-slate-400 focus:border-[#00A982] focus:ring-4 focus:ring-[#00A982]/15 outline-none text-xs sm:text-sm font-medium transition-all shadow-xs"
                    />
                  </div>
                </div>

                {/* Product of Interest */}
                <div>
                  <label className="block text-xs font-bold text-[#008f6e] uppercase tracking-wider mb-1.5">
                    Product of Interest
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. 1121 Steam Basmati Rice / Toor Dal / Salem Turmeric"
                    value={formData.product}
                    onChange={(e) => setFormData({ ...formData, product: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border-2 border-[#00A982]/30 bg-white text-slate-900 placeholder:text-slate-400 focus:border-[#00A982] focus:ring-4 focus:ring-[#00A982]/15 outline-none text-xs sm:text-sm font-medium transition-all shadow-xs"
                  />
                </div>

                {/* Detailed Message / Requirements */}
                <div>
                  <label className="block text-xs font-bold text-[#008f6e] uppercase tracking-wider mb-1.5">
                    Detailed Inquiry / Requirements *
                  </label>
                  <textarea
                    required
                    rows={6}
                    placeholder="Specify target volumes (e.g. 1x20ft Container / 24 MT), destination port (e.g. Jebel Ali / Jeddah), packaging specs (25kg PP bags, non-woven), or any specific trade questions..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full p-3.5 rounded-xl border-2 border-[#00A982]/30 bg-white text-slate-900 placeholder:text-slate-400 focus:border-[#00A982] focus:ring-4 focus:ring-[#00A982]/15 outline-none text-xs sm:text-sm font-medium leading-relaxed transition-all resize-y min-h-[140px] shadow-xs"
                  />
                </div>

                {/* Submit Action Button — Exact theme of INQUIRY button */}
                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-3.5 rounded-full bg-[#00A982] hover:bg-[#00B48A] text-white font-extrabold text-xs sm:text-sm tracking-wider uppercase shadow-[0_4px_16px_rgba(0,169,130,0.4)] hover:shadow-[0_6px_22px_rgba(0,169,130,0.55)] border border-emerald-400/40 transition-all duration-200 transform hover:-translate-y-0.5 active:scale-95 flex items-center justify-center space-x-2 disabled:opacity-50"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Submitting Inquiry...</span>
                      </>
                    ) : (
                      <>
                        <span>SUBMIT INQUIRY</span>
                        <Send className="w-4 h-4" />
                      </>
                    )}
                  </button>

                  <div className="flex flex-wrap items-center justify-center gap-3 text-[11px] font-bold text-[#008f6e] bg-[#00A982]/10 py-2.5 px-4 rounded-full border border-[#00A982]/25 mt-3.5">
                    <span className="flex items-center gap-1">
                      <ShieldCheck className="w-3.5 h-3.5 text-[#00A982]" />
                      IEC Licence FEBPA5600A
                    </span>
                    <span className="text-[#00A982]/40">•</span>
                    <span className="flex items-center gap-1">
                      <ShieldCheck className="w-3.5 h-3.5 text-[#00A982]" />
                      GST 27FEBPA5600A1ZD
                    </span>
                    <span className="text-[#00A982]/40">•</span>
                    <span>Direct Export Desk</span>
                  </div>
                </div>

              </form>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
