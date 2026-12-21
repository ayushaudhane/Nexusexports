'use client';

import { motion } from 'framer-motion';
import { TestTube, ArrowRight, ShieldCheck } from 'lucide-react';

export default function PaidSampleSection({ onOpenSampleModal }) {
  const steps = [
    'Sample Evaluation',
    'Buyer Approval',
    'Bulk Order',
    'Container Shipment',
  ];

  return (
    <section className="py-16 bg-[#063B2F] text-white relative overflow-hidden border-y border-white/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="bg-[#108B6E]/90 rounded-3xl p-8 sm:p-10 border border-white/30 backdrop-blur-xl shadow-2xl flex flex-col lg:flex-row items-center justify-between gap-8">
          
          {/* Left Text */}
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center space-x-2 text-xs font-bold text-amber-400 uppercase tracking-widest bg-amber-400/10 px-3.5 py-1 rounded-full border border-amber-400/30">
              <TestTube className="w-3.5 h-3.5" />
              <span>Optional Buyer Evaluation</span>
            </div>
            
            <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
              WANT TO VERIFY THE PRODUCT BEFORE A BULK ORDER?
            </h2>
            
            <p className="text-sm text-slate-300 leading-relaxed">
              For buyers who require product evaluation before committing to a commercial shipment, paid samples can be arranged for selected products and destinations.
            </p>

            {/* Sequence line */}
            <div className="pt-2 flex flex-wrap items-center gap-2 text-xs font-bold text-slate-300">
              {steps.map((s, i) => (
                <div key={i} className="flex items-center space-x-2">
                  <span className="text-emerald-400">{s}</span>
                  {i < steps.length - 1 && <ArrowRight className="w-3.5 h-3.5 text-slate-500" />}
                </div>
              ))}
            </div>
          </div>

          {/* Right Action */}
          <div className="flex-shrink-0 text-center">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              onClick={onOpenSampleModal}
              className="px-7 py-3.5 rounded-2xl bg-amber-500 hover:bg-amber-600 text-navy-950 font-black text-sm shadow-xl shadow-amber-500/20 transition-all flex items-center space-x-2"
            >
              <span>REQUEST A PAID SAMPLE</span>
              <ArrowRight className="w-4 h-4" />
            </motion.button>
            <p className="text-[11px] text-slate-400 mt-2 font-medium">
              Sample evaluation prior to commercial contract
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}
