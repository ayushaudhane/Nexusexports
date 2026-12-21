'use client';

import { motion } from 'framer-motion';
import { ShieldCheck, Shield } from 'lucide-react';

export default function QualityAssuranceSection() {
  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7 } }
  };

  return (
    <section className="py-20 bg-[#f1f5f9] text-slate-900 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
          className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200 shadow-[0_8px_30px_rgb(0,0,0,0.04)] relative overflow-hidden"
        >
          {/* Decorative subtle background icon */}
          <ShieldCheck className="absolute -bottom-10 -right-10 w-64 h-64 text-slate-50 opacity-50 pointer-events-none" />

          <div className="grid lg:grid-cols-2 gap-12 items-center relative z-10">
            {/* Content */}
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Shield className="w-5 h-5 text-emerald-600" />
                <span className="text-xs font-bold text-emerald-600 uppercase tracking-widest">
                  Third-Party Quality Assurance
                </span>
              </div>
              <h2 className="text-3xl font-black tracking-tight text-navy-950 mb-4">
                Independent Inspection & Verification
              </h2>
              <p className="text-slate-600 text-lg leading-relaxed">
                To guarantee batch-to-batch compliance, all shipments are eligible for pre-shipment quality, quantity, and weight inspection by independent international inspection bodies upon request.
              </p>
            </div>

            {/* Badges */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[
                { name: "SGS", desc: "Global Inspection" },
                { name: "Geo-Chem", desc: "Inspection & Verification" },
                { name: "Bureau Veritas", desc: "Quality Certification" }
              ].map((badge) => (
                <div key={badge.name} className="flex flex-col items-center justify-center p-6 rounded-2xl bg-slate-50 border border-slate-200 hover:border-emerald-500/30 hover:shadow-md hover:bg-emerald-50/30 transition-all group">
                  <div className="w-12 h-12 mb-3 flex items-center justify-center rounded-full bg-white shadow-sm border border-slate-100 group-hover:scale-110 transition-transform">
                    <span className="text-navy-950 font-black text-xl tracking-tighter">{badge.name.charAt(0)}</span>
                  </div>
                  <h4 className="font-bold text-navy-950 text-center">{badge.name}</h4>
                  <p className="text-[10px] text-slate-500 font-semibold uppercase tracking-wider text-center mt-1">
                    {badge.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
