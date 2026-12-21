'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, CheckCircle, Info, X } from 'lucide-react';
import { featuredProducts } from '@/data/exportData';

export default function FeaturedProductsSection({ onOpenQuoteModal }) {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = ['All', 'Rice', 'Pulses', 'Spices'];

  const filteredProducts = activeCategory === 'All'
    ? featuredProducts
    : featuredProducts.filter(p => p.category === activeCategory);

  return (
    <section className="py-24 bg-white text-slate-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <span className="text-xs font-bold text-emerald-600 uppercase tracking-widest bg-emerald-500/10 px-3 py-1 rounded-full">
              Export Grade Commodities
            </span>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-navy-950 mt-3">
              Featured Products Showcase
            </h2>
            <p className="mt-2 text-slate-600 text-base max-w-2xl">
              Strictly compliant with international import standards, phytosanitary requirements, and customs specs.
            </p>
          </div>

          {/* Category Filter Tabs */}
          <div className="mt-6 md:mt-0 flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2.5 rounded-xl text-sm font-extrabold transition-all duration-200 ${
                  activeCategory === cat
                    ? 'bg-[#108B6E] text-white shadow-lg shadow-[#108B6E]/30 scale-105'
                    : 'bg-slate-100 text-slate-700 border border-slate-200 hover:border-[#108B6E] hover:bg-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((product, idx) => (
            <motion.div
              key={product.id}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="bg-slate-50 rounded-2xl overflow-hidden border border-slate-200 shadow-md hover:shadow-xl hover:border-[#108B6E]/40 transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-100">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute top-3 left-3 bg-navy-950/85 text-white text-[11px] font-bold px-2.5 py-1 rounded-md backdrop-blur-sm">
                    {product.category}
                  </span>
                </div>

                <div className="p-5">
                  <h3 className="font-extrabold text-lg text-navy-950 group-hover:text-emerald-600 transition-colors">
                    {product.name}
                  </h3>
                  <p className="text-xs text-slate-500 mt-2 line-clamp-2 leading-relaxed">
                    {product.description}
                  </p>

                  <div className="mt-4 pt-3 border-t border-slate-200 flex justify-between items-center text-xs font-semibold text-slate-600">
                    <span>Purity: <strong className="text-emerald-600">{product.purity}</strong></span>
                    <span>Spec: <strong>{product.grainLength}</strong></span>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="p-5 pt-0 flex gap-2">
                <button
                  onClick={() => setSelectedProduct(product)}
                  className="flex-1 py-2.5 rounded-xl bg-white hover:bg-slate-200 text-slate-900 font-bold text-xs transition-colors border border-slate-300 flex items-center justify-center space-x-1"
                >
                  <Info className="w-3.5 h-3.5" />
                  <span>VIEW PRODUCT</span>
                </button>
                
                <button
                  onClick={() => onOpenQuoteModal(product.name)}
                  className="px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-xs transition-all shadow shadow-emerald-500/20"
                >
                  GET BULK QUOTE
                </button>
              </div>
            </motion.div>
          ))}
        </div>

      </div>

      {/* Product Detail Modal */}
      <AnimatePresence>
        {selectedProduct && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProduct(null)}
              className="fixed inset-0 bg-navy-950/80 backdrop-blur-sm"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="relative w-full max-w-lg bg-white rounded-2xl shadow-2xl overflow-hidden z-10 border border-emerald-500/20"
            >
              <div className="relative h-56 w-full">
                <Image
                  src={selectedProduct.image}
                  alt={selectedProduct.name}
                  fill
                  className="object-cover"
                />
                <button
                  onClick={() => setSelectedProduct(null)}
                  className="absolute top-4 right-4 w-9 h-9 rounded-full bg-navy-950/70 text-white flex items-center justify-center hover:bg-emerald-500 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
                <div className="absolute bottom-4 left-4 bg-emerald-500 text-white text-xs font-bold px-3 py-1 rounded-md">
                  {selectedProduct.category}
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-2xl font-extrabold text-navy-950">
                  {selectedProduct.name}
                </h3>
                <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                  {selectedProduct.description}
                </p>

                <div className="mt-6 bg-slate-50 p-4 rounded-xl border border-slate-200">
                  <h4 className="text-xs uppercase tracking-wider font-bold text-emerald-600 mb-2">
                    Export Specifications:
                  </h4>
                  <ul className="space-y-1.5 text-xs text-slate-700 font-medium">
                    {selectedProduct.specs.map((spec, i) => (
                      <li key={i} className="flex items-center space-x-2">
                        <CheckCircle className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                        <span>{spec}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex space-x-3">
                  <button
                    onClick={() => {
                      const name = selectedProduct.name;
                      setSelectedProduct(null);
                      onOpenQuoteModal(name);
                    }}
                    className="w-full py-3 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-sm shadow-lg shadow-emerald-500/25 transition-all flex items-center justify-center space-x-2"
                  >
                    <span>Inquire Bulk Price</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
