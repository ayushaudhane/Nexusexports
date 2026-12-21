'use client';

import { useState } from 'react';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import QuoteModal from '@/components/QuoteModal';
import { productVarieties, featuredProducts, commonExportAttributes, exportDisclaimer } from '@/data/exportData';
import Image from 'next/image';
import { ShieldCheck, Scale, Leaf, ArrowRight, MapPin, Sparkles, CheckCircle2, Flame, Award, ChevronRight, Info } from 'lucide-react';
import { motion } from 'framer-motion';

export default function GenericSubcategoryPage({ params }) {
  const { category, subcategory } = params; 
  
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState('');

  const handleOpenQuoteModal = (productName = '') => {
    setSelectedProduct(productName);
    setQuoteModalOpen(true);
  };

  const products = productVarieties[subcategory];

  if (!products) {
    notFound();
  }

  // Find parent product in featuredProducts or within sub-varieties for hero title & image
  const parentProduct = featuredProducts.find(p => p.id === subcategory || p.subCategorySlug === subcategory);

  return (
    <div className="min-h-screen bg-[#f1f5f9] text-slate-900 font-sans antialiased">
      <Header onOpenQuoteModal={handleOpenQuoteModal} />

      {/* Page Header */}
      <section className="pt-32 pb-16 bg-[#062e26] text-white border-b border-white/10 relative overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-25">
          <Image 
            src={parentProduct?.image || products[0]?.image || '/images/basmati_rice.png'} 
            alt={parentProduct?.name || 'Product'} 
            fill 
            className="object-cover" 
          />
          <div className="absolute inset-0 bg-[#062e26]/85 mix-blend-multiply"></div>
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumbs */}
          <div className="flex items-center gap-2 text-xs font-semibold text-emerald-300/80 uppercase tracking-wider mb-4 justify-center">
            <Link href="/products" className="hover:text-white transition-colors">Products</Link>
            <ChevronRight className="w-3.5 h-3.5 text-emerald-500" />
            <Link href={`/products/${category}`} className="hover:text-white transition-colors capitalize">{category}</Link>
            <ChevronRight className="w-3.5 h-3.5 text-emerald-500" />
            <span className="text-white">{parentProduct?.name || 'Varieties'}</span>
          </div>

          <div className="text-center">
            <span className="text-xs font-bold text-[#2cd9b0] uppercase tracking-widest bg-white/10 px-3 py-1 rounded-full border border-white/20">
              Export Grades & Varieties
            </span>
            <h1 className="text-4xl sm:text-6xl font-black mt-4 tracking-tight capitalize">
              {parentProduct?.name || 'Product Varieties'}
            </h1>
            <p className="mt-4 text-slate-200 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
              {parentProduct?.description || 'Explore our export-quality agricultural varieties with verified laboratory specifications.'}
            </p>
          </div>
        </div>
      </section>

      <main className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-black tracking-tight text-slate-900">
            Available Export Varieties
          </h2>
          <p className="mt-2 text-slate-600 text-sm sm:text-base max-w-xl mx-auto">
            Review detailed technical specifications, chemical parameters, and request commercial container quotes.
          </p>
        </div>

        {/* Product Varieties Cards Grid */}
        <div className="flex flex-wrap justify-center gap-6 max-w-6xl mx-auto mb-20">
          {products.map((product, idx) => (
            <motion.div 
              key={product.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="w-full sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-xl hover:border-emerald-500 transition-all flex flex-col group"
            >
              {/* Image Section */}
              <div className="relative w-full h-56 bg-slate-100 overflow-hidden shrink-0">
                <Image 
                  src={product.image} 
                  alt={product.name} 
                  fill 
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  priority={idx === 0}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
                
              </div>

              {/* Content Section */}
              <div className="p-5 flex flex-col flex-1">
                
                {/* Category / Variety Tag & Purity */}
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-[9px] font-black text-emerald-800 uppercase tracking-wider bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200/60">
                    {category === 'spices' ? 'Spice Variety' : 'Specification'}
                  </span>
                  {(product.purity || product.grade) && (
                    <span className="text-[9px] font-bold text-slate-600 bg-slate-100 px-2 py-0.5 rounded border border-slate-200/60 truncate max-w-[120px]">
                      {product.purity || product.grade}
                    </span>
                  )}
                  <div className="h-px bg-emerald-200/50 flex-1"></div>
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold tracking-tight text-slate-900 group-hover:text-emerald-700 transition-colors mb-1.5 leading-tight">
                  {product.name}
                </h3>

                {/* Subtitle / Key Highlight */}
                {product.subTitle && (
                  <p className="text-xs font-semibold text-emerald-600 mb-4 flex items-center gap-1.5">
                    <Flame className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                    <span className="truncate">{product.subTitle}</span>
                  </p>
                )}

                {/* Specs List */}
                <div className="flex flex-col space-y-2.5 mb-6 bg-slate-50 p-3.5 rounded-xl border border-slate-100">
                  {/* Origin */}
                  <div className="flex justify-between items-center text-[11px]">
                    <div className="flex items-center gap-2 text-slate-500">
                      <MapPin className="w-3.5 h-3.5 text-emerald-500" />
                      <span className="font-medium">Origin</span>
                    </div>
                    <span className="font-bold text-slate-800 text-right truncate pl-4">
                      {product.origin}
                    </span>
                  </div>

                  {/* Processing / Type */}
                  <div className="flex justify-between items-center text-[11px]">
                    <div className="flex items-center gap-2 text-slate-500">
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
                      <span className="font-medium">Processing</span>
                    </div>
                    <span className="font-bold text-slate-800 text-right truncate pl-4">
                      {product.processing || 'Sortex Cleaned'}
                    </span>
                  </div>

                  {/* Key Param (Grain Length or Top 2 Specs) */}
                  <div className="flex justify-between items-start text-[11px]">
                    <div className="flex items-center gap-2 text-slate-500 mt-0.5 shrink-0">
                      <Leaf className="w-3.5 h-3.5 text-emerald-500" />
                      <span className="font-medium">{product.grainLength ? 'Grain' : 'Quality'}</span>
                    </div>
                    <span className="font-bold text-slate-800 text-right leading-snug w-3/5 truncate">
                      {product.grainLength 
                        ? product.grainLength 
                        : product.specs?.slice(0, 2).map(s => s.split(':')[0]).join(', ') || '100% Export Grade'}
                    </span>
                  </div>
                </div>

                {/* Bottom Link */}
                <div className="mt-auto pt-2">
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
                      href={`/products/${category}/${subcategory}/${product.id}`}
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

        {/* Export Quality Assurance Section */}
        <section className="bg-white rounded-3xl p-8 sm:p-10 border border-slate-200/90 shadow-sm mb-12">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <span className="text-xs font-bold text-emerald-700 uppercase tracking-widest bg-emerald-50 px-3.5 py-1 rounded-full border border-emerald-200/70 inline-block mb-2.5">
              Standard Compliance
            </span>
            <h3 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              Export Quality Assurance
            </h3>
            <p className="text-slate-500 text-xs sm:text-sm mt-1.5">
              Strict compliance guidelines adhered to for every international shipment.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-5xl mx-auto">
            {commonExportAttributes.map((attr, i) => (
              <div 
                key={i}
                className="flex items-start gap-3 p-4 rounded-2xl bg-slate-50 border border-slate-100/90 hover:border-emerald-200 transition-colors"
              >
                <div className="w-7 h-7 rounded-lg bg-emerald-600/10 text-emerald-600 flex items-center justify-center shrink-0 mt-0.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                </div>
                <div>
                  <h4 className="text-xs sm:text-sm font-bold text-slate-900">{attr.label}</h4>
                  <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">{attr.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Typical Export Specifications Note */}
        <div className="bg-amber-50/60 border border-amber-200/70 rounded-2xl p-5 sm:p-6 flex items-start gap-4 max-w-5xl mx-auto">
          <div className="w-8 h-8 rounded-full bg-amber-100 border border-amber-200 flex items-center justify-center shrink-0 mt-0.5">
            <Info className="w-4 h-4 text-amber-800" />
          </div>
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-amber-900 mb-1">
              Typical Export Specifications Note
            </h4>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
              {exportDisclaimer}
            </p>
          </div>
        </div>

      </main>

      <Footer />

      <QuoteModal
        isOpen={quoteModalOpen}
        onClose={() => setQuoteModalOpen(false)}
        initialProduct={selectedProduct || parentProduct?.name || ''}
      />
    </div>
  );
}
