'use client';

import { motion } from 'framer-motion';
import { Ship, FileCheck, ShieldCheck, Coins, Building2, Headphones } from 'lucide-react';

export default function WhyChooseNexusSection() {
  const reasons = [
    {
      icon: Ship,
      title: 'EXPORT-READY SOURCING',
      description: 'Commodities directly sourced from processing centers according to buyer specifications.',
    },
    {
      icon: FileCheck,
      title: 'EXPORT DOCUMENTATION',
      description: 'Complete trade paperwork support including Bill of Lading, Invoice, Packing List, and COO & Phytosanitary if needed.',
    },
    {
      icon: ShieldCheck,
      title: 'QUALITY VERIFICATION',
      description: 'Pre-shipment quality inspection aligned to agreed contract parameters.',
    },
    {
      icon: Coins,
      title: 'BULK ORDER CAPABILITY',
      description: 'Commercial volume procurement with optimal FOB and CIF container pricing.',
    },
    {
      icon: Building2,
      title: 'FLEXIBLE PACKAGING',
      description: 'Bulk PP bags, non-woven bags, and corrugated boxes per buyer specification.',
    },
    {
      icon: Headphones,
      title: 'LOGISTICS COORDINATION',
      description: 'End-to-end coordination from inland transport to ocean freight vessel sailing.',
    },
  ];

  return (
    <section id="why-nexus" className="py-20 bg-white text-slate-900 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">

          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 mt-3">
            WHY SOURCE FROM NEXUS?
          </h2>

        </div>

        {/* 6 Reasons Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((item, idx) => {
            const IconComp = item.icon;

            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: idx * 0.05 }}
                className="group bg-[#f1f5f9] p-6 rounded-xl border border-slate-200 hover:border-[#059669] transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="w-10 h-10 rounded-lg bg-emerald-50 text-[#059669] flex items-center justify-center mb-4 group-hover:scale-110 group-hover:-translate-y-1 transition-transform duration-300">
                    <IconComp className="w-5 h-5" />
                  </div>
                  <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                    {item.description}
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
