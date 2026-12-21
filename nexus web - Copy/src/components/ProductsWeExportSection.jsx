'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { ArrowRight, CheckCircle2, PackageCheck } from 'lucide-react';
import Link from 'next/link';
import { exportCategories } from '@/data/exportData';

export default function ProductsWeExportSection({ onOpenQuoteModal }) {
  return (
    <section id="products" className="py-20 bg-[#f1f5f9] text-slate-900 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">

          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 mt-3">
            EXPORT PRODUCTS
          </h2>

          <div className="mt-4 inline-flex items-center space-x-2 bg-emerald-50 text-[#059669] px-4 py-2 rounded-full border border-emerald-200 text-xs sm:text-sm font-bold shadow-sm">
            <PackageCheck className="w-4 h-4 shrink-0 text-[#059669]" />
            <span>We also provide paid sample parcels services to get quality before your bulk shipments.</span>
          </div>
        </div>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {exportCategories.map((cat, index) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -7, scale: 1.02 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: index * 0.06 }}
              className="group bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-xl hover:border-[#059669] transition-all duration-300 flex flex-col justify-between"
            >
              {/* Image Container */}
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-100">
                <Image
                  src={cat.image}
                  alt={cat.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
              </div>

              {/* Card Content */}
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-xl font-bold text-slate-900 group-hover:text-[#059669] transition-colors duration-200">
                    {cat.name}
                  </h3>
                  <p className="text-xs text-slate-500 mt-1">
                    {cat.tagline}
                  </p>

                  <div className="mt-4 bg-slate-50 p-3.5 rounded-xl border border-slate-200/80 group-hover:bg-emerald-50/30 transition-colors duration-300">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#059669] block mb-2">
                      Key Varieties:
                    </span>
                    <ul className="space-y-1.5 text-xs text-slate-700 font-medium">
                      {cat.bullets.map((bullet, bIdx) => (
                        <li key={bIdx} className="flex items-center space-x-2 transition-transform duration-200 group-hover:translate-x-0.5">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#059669] flex-shrink-0" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-5 pt-3 border-t border-slate-100">
                  <Link
                    href={`/products/${cat.id}`}
                    className="w-full py-2.5 px-4 rounded-xl bg-[#059669] hover:bg-[#047857] text-white font-semibold text-xs transition-all flex items-center justify-center space-x-1.5 shadow-sm group-hover:shadow-md"
                  >
                    <span>Explore {cat.name}</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
