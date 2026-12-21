'use client';

import { motion } from 'framer-motion';
import {
  Factory,
  Store,
  ShoppingBag,
  Hotel,
  Globe2,
  Landmark,
  Utensils,
  Cpu,
} from 'lucide-react';
import { targetIndustries } from '@/data/exportData';

const industryIcons = {
  Factory,
  Store,
  ShoppingBag,
  Hotel,
  Globe2,
  Landmark,
  Utensils,
  Cpu,
};

export default function IndustriesWeServeSection() {
  return (
    <section id="industries" className="py-24 bg-slate-50 text-slate-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold text-emerald-600 uppercase tracking-widest bg-emerald-500/10 px-3 py-1 rounded-full">
            Global Trade Segments
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-navy-950 mt-3">
            Industries We Serve
          </h2>
          <div className="w-20 h-1.5 bg-emerald-500 rounded-full mx-auto mt-4" />
          <p className="mt-4 text-slate-600 text-base sm:text-lg">
            Tailored supply chain solutions engineered for bulk buyers across food manufacturing, retail, and hospitality networks.
          </p>
        </div>

        {/* 8 Industry Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {targetIndustries.map((ind, idx) => {
            const IconComp = industryIcons[ind.icon] || Factory;
            return (
              <motion.div
                key={ind.name}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className="group p-6 rounded-2xl bg-white border border-slate-200 shadow-sm hover:shadow-xl hover:border-emerald-500/50 transition-all duration-300 transform hover:-translate-y-1"
              >
                <div className="w-12 h-12 rounded-xl bg-emerald-500/10 text-emerald-600 flex items-center justify-center mb-4 group-hover:bg-emerald-500 group-hover:text-white transition-colors">
                  <IconComp className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-navy-950 group-hover:text-emerald-600 transition-colors">
                  {ind.name}
                </h3>
                <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                  {ind.desc}
                </p>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
