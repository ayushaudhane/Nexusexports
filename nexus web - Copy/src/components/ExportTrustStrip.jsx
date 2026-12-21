'use client';

import { motion } from 'framer-motion';
import { PackageCheck, Ship, ShieldCheck, FileCheck } from 'lucide-react';

export default function ExportTrustStrip() {
  const capabilities = [
    {
      title: 'BULK ORDERS',
      desc: 'Commercial quantities for international buyers',
      icon: PackageCheck,
    },
    {
      title: 'CONTAINER SHIPMENTS',
      desc: 'FCL & LCL cargo prepared for sea freight',
      icon: Ship,
    },
    {
      title: 'QUALITY VERIFICATION',
      desc: 'Product specs reviewed prior to dispatch',
      icon: ShieldCheck,
    },
    {
      title: 'EXPORT DOCUMENTATION',
      desc: 'Complete trade paperwork & regulatory support',
      icon: FileCheck,
    },
  ];

  return (
    <section className="bg-white text-slate-900 py-12 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {capabilities.map((item, idx) => {
            const IconComp = item.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: idx * 0.05 }}
                className="p-5 rounded-xl border border-slate-200 bg-[#f1f5f9] hover:border-[#059669] transition-all flex items-start space-x-4"
              >
                <div className="w-10 h-10 rounded-lg bg-emerald-50 text-[#059669] flex items-center justify-center flex-shrink-0">
                  <IconComp className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold tracking-wider text-slate-900 uppercase">
                    {item.title}
                  </h4>
                  <p className="text-xs text-slate-600 mt-1 font-normal leading-relaxed">
                    {item.desc}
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
