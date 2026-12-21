'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Package, Sliders, Box, Ship, FileText, Globe } from 'lucide-react';

export default function BuiltForBulkSection() {
  const steps = [
    { num: '01', title: 'PRODUCT', desc: 'Select commodity variety', icon: Package },
    { num: '02', title: 'QUANTITY & SPECS', desc: 'Define bulk volume & grain specs', icon: Sliders },
    { num: '03', title: 'PACKAGING', desc: 'Export PP / Jute bags or branding', icon: Box },
    { num: '04', title: 'CONTAINER LOADING', desc: 'Stuffing at warehouse/mill', icon: Ship },
    { num: '05', title: 'PORT & DOCUMENTS', desc: 'Customs & APEDA clearance', icon: FileText },
    { num: '06', title: 'INTL SHIPMENT', desc: 'Ocean sailing to destination port', icon: Globe },
  ];

  return (
    <section className="py-24 bg-white text-slate-900 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold text-[#108B6E] uppercase tracking-[1.5px] bg-[#108B6E]/10 px-3.5 py-1 rounded-full">
            Commercial Infrastructure
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 mt-3">
            BUILT FOR BULK ORDERS
          </h2>
          <div className="w-20 h-1.5 bg-[#108B6E] rounded-full mx-auto mt-4" />
          <p className="mt-4 text-slate-600 text-base sm:text-lg leading-relaxed">
            We work with international buyers sourcing commercial quantities, with product specifications, packaging and shipment arrangements aligned to their requirements.
          </p>
        </div>

        {/* 6 Step Bulk Process Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {steps.map((item, idx) => {
            const IconComp = item.icon;
            const isLast   = idx === steps.length - 1;

            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="bg-slate-50 p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-xl hover:border-[#108B6E]/50 transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-[11px] font-black text-[#108B6E] bg-[#108B6E]/10 px-3 py-1 rounded-full uppercase tracking-wider">
                      Phase {item.num}
                    </span>
                    <div className="w-10 h-10 rounded-xl bg-[#108B6E] text-white flex items-center justify-center group-hover:bg-[#0C6E57] transition-colors shadow-md">
                      <IconComp className="w-5 h-5" />
                    </div>
                  </div>

                  <h3 className="text-base font-extrabold text-slate-900 group-hover:text-[#108B6E] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                <div className="mt-6 pt-3 border-t border-slate-200 flex items-center justify-between text-xs font-bold text-slate-400 group-hover:text-[#108B6E] transition-colors">
                  <span>Standard Procedure</span>
                  {!isLast ? <ArrowRight className="w-4 h-4" /> : <Globe className="w-4 h-4 text-[#108B6E]" />}
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
