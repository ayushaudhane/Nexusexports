'use client';

import { useState } from 'react';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import QuoteModal from '@/components/QuoteModal';
import { exportCategories, featuredProducts, productVarieties } from '@/data/exportData';
import Image from 'next/image';
import { CheckCircle2, ShieldCheck, Scale, Leaf, PackageSearch, ArrowRight, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';

export default function CategoryPage({ params }) {
  const { category } = params; // e.g. "spices" or "rice"
  
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState('');

  const handleOpenQuoteModal = (productName = '') => {
    setSelectedProduct(productName);
    setQuoteModalOpen(true);
  };

  const categoryData = exportCategories.find(c => c.id === category);

  if (!categoryData) {
    notFound();
  }

  // Filter featured products for this category
  const products = featuredProducts.filter(p => p.category === categoryData.name);

  return (
    <div className="min-h-screen bg-[#f1f5f9] text-slate-900 font-sans antialiased">
      <Header onOpenQuoteModal={handleOpenQuoteModal} />

      {/* Page Header */}
      <section className="pt-32 pb-16 bg-[#062e26] text-white border-b border-white/10 relative overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-20">
          <Image src={categoryData.image} alt={categoryData.name} fill className="object-cover" />
          <div className="absolute inset-0 bg-[#062e26]/80 mix-blend-multiply"></div>
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-xs font-bold text-[#2cd9b0] uppercase tracking-widest bg-white/10 px-3 py-1 rounded-full border border-white/20">
            Export Category
          </span>
          <h1 className="text-4xl sm:text-6xl font-black mt-4 tracking-tight capitalize">
            {categoryData.name}
          </h1>
          <p className="mt-4 text-slate-200 text-base sm:text-lg max-w-2xl mx-auto">
            {categoryData.description}
          </p>
        </div>
      </section>

      <main className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900">
            Explore {categoryData.name} Varieties
          </h2>
          <p className="mt-2 text-slate-500">
            Review detailed specifications and request a bulk quote.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-6 max-w-[1400px] mx-auto">
          {products.map((product, idx) => (
            <motion.div 
              key={product.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="w-full sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] xl:w-[calc(25%-18px)] bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-md hover:border-emerald-500 transition-all flex flex-col group"
            >
              {/* Image Section - Top */}
              <div className="relative h-56 w-full bg-slate-100 overflow-hidden shrink-0">
                <Image 
                  src={product.image} 
                  alt={product.name} 
                  fill 
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  priority={idx === 0}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
              </div>

              {/* Content Body - Bottom */}
              <div className="p-5 flex flex-col flex-1">
                
                {/* Category Tag, Purity & Line */}
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-[9px] font-black text-emerald-800 uppercase tracking-wider bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200/60">
                    {product.category}
                  </span>
                  {(product.purity || product.grade) && (
                    <span className="text-[9px] font-bold text-slate-600 bg-slate-100 px-2 py-0.5 rounded border border-slate-200/60 truncate max-w-[120px]">
                      {product.purity || product.grade}
                    </span>
                  )}
                  <div className="h-px bg-emerald-200/50 flex-1"></div>
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold tracking-tight text-slate-900 group-hover:text-emerald-700 transition-colors mb-6 leading-tight">
                  {product.name}
                </h3>

                {/* Specs List */}
                <div className="flex flex-col space-y-3 mb-6">
                  {/* Spec 1: Grain Length / Mesh / Form */}
                  <div className="flex justify-between items-center text-[11px]">
                    <div className="flex items-center gap-2 text-slate-500">
                      <Scale className="w-3.5 h-3.5 text-emerald-500" />
                      <span className="font-medium">{category === 'rice' ? 'Grain Length' : 'Grade / Form'}</span>
                    </div>
                    <span className="font-bold text-slate-800 text-right truncate pl-4">{product.grainLength || '-'}</span>
                  </div>

                  {/* Spec 2: Origin */}
                  <div className="flex justify-between items-center text-[11px]">
                    <div className="flex items-center gap-2 text-slate-500">
                      <MapPin className="w-3.5 h-3.5 text-emerald-500" />
                      <span className="font-medium">Origin</span>
                    </div>
                    <span className="font-bold text-slate-800 text-right truncate pl-4">{product.origin}</span>
                  </div>

                  {/* Spec 3: Varieties / Specs */}
                  <div className="flex justify-between items-start text-[11px]">
                    <div className="flex items-center gap-2 text-slate-500 mt-0.5 shrink-0">
                      <Leaf className="w-3.5 h-3.5 text-emerald-500" />
                      <span className="font-medium">{product.hasSubVarieties ? 'Varieties' : 'Specs'}</span>
                    </div>
                    <span className="font-bold text-slate-800 text-right leading-snug w-3/5">
                      {product.hasSubVarieties && productVarieties[product.id]
                        ? productVarieties[product.id].map(s => s.name.replace(" Whole Red Chilli", "").replace(" Chilli Powder", "").replace(" Turmeric Powder", "").replace(" Turmeric Finger", "").replace(" Cumin Seeds", "").replace(" Basmati Rice", "")).join(', ')
                        : product.specs?.slice(0, 2).join(', ')}
                    </span>
                  </div>
                </div>

                {/* Bottom Link */}
                <div className="mt-auto pt-4 border-t border-emerald-100/30">
                  {product.hasSubVarieties ? (
                    <Link 
                      href={`/products/${category}/${product.subCategorySlug || product.id}`}
                      className="flex justify-between items-center w-full px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] uppercase tracking-wider font-bold rounded-xl transition-all duration-300 hover:shadow-lg hover:shadow-emerald-500/30 hover:-translate-y-0.5 group/btn"
                    >
                      <span>View Varieties</span>
                      <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1.5 transition-transform" />
                    </Link>
                  ) : (
                    <Link 
                      href={`/products/${category}/${product.subCategorySlug || product.id}/${product.varietyId || productVarieties[product.id]?.[0]?.id || product.id}`}
                      className="flex justify-between items-center w-full px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] uppercase tracking-wider font-bold rounded-xl transition-all duration-300 hover:shadow-lg hover:shadow-emerald-500/30 hover:-translate-y-0.5 group/btn"
                    >
                      <span>Details</span>
                      <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1.5 transition-transform" />
                    </Link>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </main>

      <Footer />

      <QuoteModal
        isOpen={quoteModalOpen}
        onClose={() => setQuoteModalOpen(false)}
        initialProduct={selectedProduct}
      />
    </div>
  );
}
