'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Phone, Mail, MapPin, CheckCircle2, Loader2 } from 'lucide-react';

export default function ContactSection({ onOpenQuoteModal }) {
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    country: '',
    message: '',
  });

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
        body: JSON.stringify(formData),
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

  return (
    <section id="contact" className="py-20 bg-white text-slate-900 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="text-xs font-semibold text-[#059669] uppercase tracking-widest bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
            Commercial Export Desk
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 mt-3">
            Let's discuss your requirement
          </h2>
          <p className="mt-3 text-slate-600 text-base">
            Tell us about your product, our team will contact you.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Direct Contact Details */}
          <div className="space-y-4">
            <div className="p-6 rounded-xl bg-[#f1f5f9] border border-slate-200">
              <div className="w-10 h-10 rounded-lg bg-emerald-50 text-[#059669] flex items-center justify-center mb-3">
                <Phone className="w-5 h-5" />
              </div>
              <span className="text-xs uppercase font-bold text-slate-400">Direct Phone / WhatsApp</span>
              <a href="tel:+918003060101" className="block text-base font-bold text-slate-900 mt-1 hover:text-[#059669] transition-colors">
                +91 80030 60101
              </a>
            </div>

            <div className="p-6 rounded-xl bg-[#f1f5f9] border border-slate-200">
              <div className="w-10 h-10 rounded-lg bg-emerald-50 text-[#059669] flex items-center justify-center mb-3">
                <Mail className="w-5 h-5" />
              </div>
              <span className="text-xs uppercase font-bold text-slate-400">Official Export Email</span>
              <a href="mailto:info@nexusexports.in" className="block text-base font-bold text-slate-900 mt-1 hover:text-[#059669] transition-colors truncate">
                info@nexusexports.in
              </a>
            </div>

            <div className="p-6 rounded-xl bg-[#f1f5f9] border border-slate-200">
              <div className="w-10 h-10 rounded-lg bg-emerald-50 text-[#059669] flex items-center justify-center mb-3">
                <MapPin className="w-5 h-5" />
              </div>
              <span className="text-xs uppercase font-bold text-slate-400">Registered Office</span>
              <p className="text-xs font-semibold text-slate-800 mt-1 leading-relaxed">
                Datta Mandir Ward, Warora<br/>
                Chandrapur, Maharashtra<br/>
                India - <strong className="text-[#059669]">PIN: 442907</strong>
              </p>
            </div>

            <div className="p-6 rounded-xl bg-blue-50 border border-blue-100">
              <span className="text-xs uppercase font-bold text-blue-600">Google My Business</span>
              <p className="text-xs font-medium text-slate-700 mt-1 mb-3">
                Nexus Export is a verified business on Google. Check our official listing for trust and transparency.
              </p>
              <a href="https://share.google/f3VkwQs9BF3ghXKHA" target="_blank" rel="noopener noreferrer" className="inline-flex items-center text-xs font-bold text-blue-700 hover:text-blue-800 transition-colors">
                View Google Profile <span className="ml-1">→</span>
              </a>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-2 p-8 rounded-xl bg-[#f1f5f9] border border-slate-200">
            {submitted ? (
              <div className="py-12 text-center space-y-3">
                <div className="w-14 h-14 bg-emerald-50 text-[#059669] rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h4 className="text-xl font-bold text-slate-900">Enquiry Submitted</h4>
                <p className="text-xs text-[#059669] font-bold bg-emerald-50 py-1.5 px-3 rounded-full inline-block">
                  Reference ID: {inquiryResult?.inquiryId || 'NEX-INQ-SUCCESS'}
                </p>
                <p className="text-xs text-slate-600 max-w-sm mx-auto leading-relaxed">
                  Thank you. Your commercial inquiry has been logged in our trade backend. Our export team will email/WhatsApp FOB/CIF quotes within 4 hours.
                </p>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({ name: '', company: '', email: '', phone: '', country: '', message: '' });
                  }}
                  className="mt-4 px-4 py-2 bg-slate-900 text-white rounded-lg text-xs font-bold hover:bg-slate-800"
                >
                  Submit Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Buyer Name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-slate-900 focus:ring-2 focus:ring-[#059669] outline-none text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                      Company Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Commercial Enterprise"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-slate-900 focus:ring-2 focus:ring-[#059669] outline-none text-xs"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                      Business Email *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="importer@company.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-slate-900 focus:ring-2 focus:ring-[#059669] outline-none text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                      WhatsApp / Phone *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="Phone with country code"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-slate-900 focus:ring-2 focus:ring-[#059669] outline-none text-xs"
                    />
                  </div>
                </div>

                {/* Spacious Message / Product Requirements Section */}
                <div className="bg-emerald-50/40 p-4 sm:p-5 rounded-2xl border border-emerald-200/80 shadow-sm space-y-2">
                  <div className="flex items-center justify-between">
                    <label className="block text-xs font-black text-[#059669] uppercase tracking-wider">
                      Message / Product Requirements *
                    </label>
                    <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">
                      Spacious Input Area
                    </span>
                  </div>
                  <textarea
                    rows={8}
                    required
                    placeholder="Describe your export requirements in detail (e.g. Commodity required, target quantity in Metric Tons or 20ft/40ft containers, destination port, packaging preference, target specs, shipment date)..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full p-4 rounded-xl border border-emerald-300 bg-white text-slate-900 focus:ring-4 focus:ring-[#059669]/20 focus:border-[#059669] outline-none text-sm font-medium leading-relaxed resize-y min-h-[200px] shadow-inner"
                  />
                </div>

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
              </form>
            )}
          </div>

        </div>

        {/* Google Map Section */}
        <div className="mt-16 bg-slate-100 rounded-2xl overflow-hidden border border-slate-200 h-96 w-full relative">
          <iframe
            src="https://www.google.com/maps?q=Nexus+Exports+Warora&output=embed"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Nexus Export Location Map"
            className="absolute inset-0"
          ></iframe>
        </div>

      </div>
    </section>
  );
}
