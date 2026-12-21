'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Clock, Globe } from 'lucide-react';

export default function FinalCtaSection({ onOpenQuoteModal, onOpenSampleModal }) {
  return (
    <section className="py-24 bg-[#063B2F] text-white relative overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,#108B6E_0%,#042921_75%)] opacity-90" />
      <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#2CD9B0_1px,transparent_1px)] [background-size:32px_32px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        
        <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 text-xs font-bold uppercase tracking-widest mb-6">
          <Clock className="w-4 h-4 text-emerald-400" />
          <span>Rapid Commercial Response</span>
        </div>

        <h2 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight text-white leading-tight">
          READY TO SOURCE FROM INDIA?
        </h2>

        <p className="mt-6 text-lg sm:text-xl text-slate-200 max-w-2xl mx-auto leading-relaxed">
          Share your product, quantity and destination requirements. Our export team will review your enquiry and respond within 4 hours during business hours.
        </p>

        {/* Buttons */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6">
          <motion.button
            whileHover={{ scale: 1.05, boxShadow: '0 10px 30px rgba(16,185,129,0.4)' }}
            whileTap={{ scale: 0.97 }}
            onClick={() => onOpenQuoteModal()}
            className="w-full sm:w-auto px-9 py-4 rounded-2xl bg-emerald-500 hover:bg-emerald-600 text-white font-extrabold text-base shadow-xl shadow-emerald-500/30 transition-all flex items-center justify-center space-x-3 group"
          >
            <span>GET QUOTE IN 4 HOURS</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </motion.button>

          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            href="#products"
            className="w-full sm:w-auto px-9 py-4 rounded-2xl bg-white/10 hover:bg-white/20 text-white font-bold text-base backdrop-blur-md border border-white/20 transition-all flex items-center justify-center space-x-2"
          >
            <Globe className="w-5 h-5 text-emerald-400" />
            <span>EXPLORE PRODUCTS</span>
          </motion.a>
        </div>

        {/* Secondary sample evaluation note */}
        <p className="mt-8 text-xs text-slate-400">
          Need to verify the product first?{' '}
          <button
            onClick={onOpenSampleModal}
            className="text-amber-400 font-bold underline hover:text-amber-300 transition-colors"
          >
            Request a paid sample.
          </button>
        </p>

      </div>
    </section>
  );
}
