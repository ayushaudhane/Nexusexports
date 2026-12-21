'use client';

import { motion } from 'framer-motion';
import { ShieldCheck, SearchCheck, PackageCheck, CheckCircle2, Container } from 'lucide-react';

export default function QualityControlSection() {
  const qcSteps = [
    { num: '01', title: 'SOURCE VERIFICATION', desc: 'Direct mill & farm selection against contract parameters.', icon: ShieldCheck },
    { num: '02', title: 'PRODUCT INSPECTION', desc: 'Grain size, moisture content, & purity analysis.', icon: SearchCheck },
    { num: '03', title: 'PACKAGING', desc: 'Machine bagging in export PP / Non-Woven bags.', icon: PackageCheck },
    { num: '04', title: 'PRE-SHIPMENT CHECK', desc: 'Pre-dispatch batch verification & weight tally.', icon: CheckCircle2 },
    { num: '05', title: 'CONTAINER LOADING', desc: 'Moisture barrier check & container sealing.', icon: Container },
  ];

  return (
    <section className="py-24 bg-slate-50 text-slate-900 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold text-emerald-600 uppercase tracking-widest bg-emerald-500/10 px-3 py-1 rounded-full">
            Standard Assurance Protocol
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-navy-950 mt-3">
            QUALITY CONTROL FROM SOURCE TO SHIPMENT
          </h2>
          <div className="w-20 h-1.5 bg-emerald-500 rounded-full mx-auto mt-4" />
          <p className="mt-4 text-slate-600 text-base sm:text-lg leading-relaxed">
            We align sourcing, product specifications, packaging and shipment preparation with the buyer's agreed requirements.
          </p>
        </div>

        {/* 5 QC Process Nodes */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {qcSteps.map((step, idx) => {
            const IconComp = step.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:border-emerald-500/50 hover:shadow-lg transition-all text-center flex flex-col items-center justify-between group"
              >
                <div>
                  <span className="text-[10px] font-black text-emerald-700 bg-emerald-500/10 px-3 py-1 rounded-full uppercase tracking-widest mb-3 inline-block">
                    STEP {step.num}
                  </span>
                  <div className="w-12 h-12 rounded-2xl bg-slate-100 text-slate-700 group-hover:bg-emerald-500 group-hover:text-white flex items-center justify-center mx-auto mb-3 transition-colors">
                    <IconComp className="w-6 h-6" />
                  </div>
                  <h3 className="text-xs font-black text-navy-950 uppercase tracking-wider group-hover:text-emerald-600 transition-colors">
                    {step.title}
                  </h3>
                  <p className="text-[11px] text-slate-500 mt-2 leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
