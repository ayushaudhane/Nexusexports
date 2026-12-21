'use client';

import { useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import QuoteModal from '@/components/QuoteModal';
import { Search, FlaskConical, Award } from 'lucide-react';
import { motion } from 'framer-motion';

export default function QualityPage() {
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#f1f5f9] text-slate-900 font-sans antialiased">
      <Header onOpenQuoteModal={() => setQuoteModalOpen(true)} />

      {/* Page Header */}
      <section className="pt-32 pb-16 bg-[#062e26] text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-xs font-bold text-[#2cd9b0] uppercase tracking-widest bg-white/10 px-3 py-1 rounded-full border border-white/20">
            Multi-Tier Quality Assurance Framework
          </span>
          <h1 className="text-4xl sm:text-6xl font-black mt-4 tracking-tight">
            Quality & Verification
          </h1>
          <p className="mt-4 text-slate-200 text-lg max-w-2xl mx-auto font-medium">
            Documented parameters from sorting to third-party verification.
          </p>
        </div>
      </section>

      <main className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* 3-Step Visual Quality Assurance Process Design */}
        <div className="relative">
          {/* Subtle glowing status bar (horizontal line) */}
          <div className="hidden lg:block absolute top-1/2 left-0 w-full h-1 bg-emerald-100 rounded-full -translate-y-1/2 z-0">
            <div className="h-full bg-[#059669] rounded-full w-2/3 shadow-[0_0_10px_#059669] opacity-50"></div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 relative z-10">
            
            {/* Card 1 */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white rounded-3xl border border-slate-200 shadow-md p-8 text-center hover:shadow-xl hover:border-[#059669] transition-all group"
            >
              <div className="w-20 h-20 mx-auto bg-emerald-50 rounded-2xl flex items-center justify-center mb-6 shadow-inner">
                <Search className="w-10 h-10 text-[#059669] transition-transform duration-300 group-hover:scale-125 group-hover:rotate-6" />
              </div>
              <span className="text-[10px] font-black tracking-widest text-[#059669] uppercase bg-emerald-50 px-3 py-1 rounded-full mb-4 inline-block border border-emerald-200">
                Grade Match
              </span>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Sourcing & Pre-Processing (Source Control)</h3>
              <p className="text-slate-600 font-medium text-sm leading-relaxed">
                Rigorous selection of raw agricultural commodities from certified vendors; integrated Sortex cleaning for high-purity grading.
              </p>
            </motion.div>

            {/* Card 2 */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-white rounded-3xl border border-slate-200 shadow-md p-8 text-center hover:shadow-xl hover:border-[#059669] transition-all group"
            >
              <div className="w-20 h-20 mx-auto bg-emerald-50 rounded-2xl flex items-center justify-center mb-6 shadow-inner">
                <FlaskConical className="w-10 h-10 text-[#059669] transition-transform duration-300 group-hover:scale-125 group-hover:-rotate-6" />
              </div>
              <span className="text-[10px] font-black tracking-widest text-[#059669] uppercase bg-emerald-50 px-3 py-1 rounded-full mb-4 inline-block border border-emerald-200">
                Grade Verified
              </span>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Internal Parameters (Spec-Compliance)</h3>
              <p className="text-slate-600 font-medium text-sm leading-relaxed">
                Verification against key export parameters: Moisture limits (e.g., &lt;12%), purity grades, and Foreign Matter (e.g., Nil/Nil Admixture).
              </p>
            </motion.div>

            {/* Card 3 */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-3xl border border-slate-200 shadow-md p-8 text-center hover:shadow-xl hover:border-[#059669] transition-all group"
            >
              <div className="w-20 h-20 mx-auto bg-emerald-50 rounded-2xl flex items-center justify-center mb-6 shadow-inner">
                <Award className="w-10 h-10 text-[#059669] transition-transform duration-300 group-hover:scale-125 group-hover:rotate-12" />
              </div>
              <span className="text-[10px] font-black tracking-widest text-[#059669] uppercase bg-emerald-50 px-3 py-1 rounded-full mb-4 inline-block border border-emerald-200">
                Certified
              </span>
              <h3 className="text-xl font-bold text-slate-900 mb-3">External PSI (Third-Party Guarantee)</h3>
              <p className="text-slate-600 font-medium text-sm leading-relaxed">
                Pre-Shipment Inspection (PSI) for final weight, quantity, and quality parameters by globally recognized independent bodies available upon request.
              </p>
              <div className="mt-4 pt-4 border-t border-slate-100 flex justify-center space-x-4 items-center">
                <span className="text-xs font-bold text-slate-400">SGS</span>
                <span className="text-xs font-bold text-slate-400">Bureau Veritas</span>
                <span className="text-xs font-bold text-slate-400">Geo-Chem</span>
              </div>
            </motion.div>

          </div>
        </div>
      </main>

      <Footer />

      <QuoteModal
        isOpen={quoteModalOpen}
        onClose={() => setQuoteModalOpen(false)}
      />
    </div>
  );
}
