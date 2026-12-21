'use client';

import { useState } from 'react';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import QuoteModal from '@/components/QuoteModal';
import ProductImageMagnifier from '@/components/ProductImageMagnifier';
import { motion } from 'framer-motion';
import { productVarieties, commonExportAttributes, exportDisclaimer } from '@/data/exportData';
import { 
  ShieldCheck, 
  CheckCircle2, 
  ChevronRight, 
  MapPin, 
  Award, 
  Flame, 
  Info, 
  Box, 
  FileText, 
  Send, 
  Sparkles, 
  Scale, 
  Layers, 
  Ship, 
  CheckCircle,
  PackageCheck
} from 'lucide-react';

export default function GenericVarietyPage({ params }) {
  const { category, subcategory, variety } = params;
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);

  // Look up variety in productVarieties under the subcategory
  const varietiesList = productVarieties[subcategory];
  const product = varietiesList ? varietiesList.find(v => v.id === variety) : null;

  if (!product) {
    notFound();
  }

  const galleryImages = (product.images && product.images.length > 0) ? product.images : [product.image];
  const [activeImage, setActiveImage] = useState(product.image);

  // Clean primary parameter extraction
  const primarySpec = product.grainLength 
    ? { label: category === 'rice' ? 'Grain Length' : 'Grade / Size', value: product.grainLength }
    : product.specs && product.specs.length > 0
    ? { label: product.specs[0].split(':')[0]?.trim() || 'Specification', value: product.specs[0].split(':').slice(1).join(':').trim() || product.specs[0] }
    : { label: 'Specification', value: '100% Export Grade' };

  // If we used the first spec as primarySpec, start looping the remaining specs from index 1
  const specStartIndex = product.grainLength ? 0 : 1;


  const pageUrl = `https://www.nexusexports.in/products/${category}/${subcategory}/${variety}`;

  // Structured Data (JSON-LD) for Google Rich Results
  const productJsonLd = {
    '@context': 'https://schema.org/',
    '@type': 'Product',
    'name': product.name,
    'image': [
      `https://www.nexusexports.in${product.image || '/icon.png'}`
    ],
    'description': product.description,
    'sku': product.id,
    'brand': {
      '@type': 'Brand',
      'name': 'Nexus Exports'
    },
    'offers': {
      '@type': 'AggregateOffer',
      'url': pageUrl,
      'priceCurrency': 'USD',
      'lowPrice': '100', // Indicative placeholder
      'highPrice': '5000',
      'offerCount': '1',
      'availability': 'https://schema.org/InStock',
      'itemCondition': 'https://schema.org/NewCondition',
      'seller': {
        '@type': 'Organization',
        'name': 'Nexus Exports'
      }
    }
  };

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    'itemListElement': [
      {
        '@type': 'ListItem',
        'position': 1,
        'name': 'Home',
        'item': 'https://www.nexusexports.in'
      },
      {
        '@type': 'ListItem',
        'position': 2,
        'name': 'Products',
        'item': 'https://www.nexusexports.in/products'
      },
      {
        '@type': 'ListItem',
        'position': 3,
        'name': category.charAt(0).toUpperCase() + category.slice(1),
        'item': `https://www.nexusexports.in/products/${category}`
      },
      {
        '@type': 'ListItem',
        'position': 4,
        'name': product.name,
        'item': pageUrl
      }
    ]
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 font-sans antialiased">
      {/* Inject Rich Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      
      <Header onOpenQuoteModal={() => setQuoteModalOpen(true)} />

      <main className="pt-24 sm:pt-28 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Compact Breadcrumb Navigation */}
          <nav className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 uppercase tracking-wider mb-4 flex-wrap">
            <Link href="/" className="hover:text-emerald-700 transition-colors">Home</Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <Link href="/products" className="hover:text-emerald-700 transition-colors">Products</Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <Link href={`/products/${category}`} className="hover:text-emerald-700 transition-colors capitalize">{category}</Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <Link href={`/products/${category}/${subcategory}`} className="hover:text-emerald-700 transition-colors capitalize">
              {subcategory.replace('rice-', '').replace('spice-', '').replace('pulse-', '').replace('veg-', '').replace(/-/g, ' ')}
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-emerald-700 font-bold">{product.name}</span>
          </nav>

          {/* ── Main Unified Product & Specification Showcase (Compact & Low Scroll) ── */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="bg-white rounded-3xl border border-slate-200/90 shadow-sm overflow-hidden mb-8"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
              
              {/* Left Column: Image Showcase & Trust Badges */}
              <div className="lg:col-span-5 bg-slate-50/70 p-5 sm:p-7 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-slate-100">
                <div>
                  <ProductImageMagnifier
                    images={galleryImages}
                    activeImage={activeImage}
                    onSelectImage={setActiveImage}
                    productName={product.name}
                    purityBadge={product.purity || product.grade}
                  />

                  {/* Fast Snapshot Grid */}
                  <div className="grid grid-cols-2 gap-2 mt-4">
                    <div className="bg-white p-2.5 rounded-xl border border-slate-200/80 flex flex-col hover:-translate-y-1 hover:shadow-md hover:border-emerald-200 transition-all duration-300 cursor-default">
                      <span className="text-[9px] font-bold uppercase tracking-wider text-slate-400">Origin</span>
                      <span className="text-xs font-bold text-slate-900 truncate">{product.origin || 'India'}</span>
                    </div>
                    <div className="bg-white p-2.5 rounded-xl border border-slate-200/80 flex flex-col hover:-translate-y-1 hover:shadow-md hover:border-emerald-200 transition-all duration-300 cursor-default">
                      <span className="text-[9px] font-bold uppercase tracking-wider text-slate-400">Processing</span>
                      <span className="text-xs font-bold text-slate-900 truncate">{product.processing || 'Sortex Cleaned'}</span>
                    </div>
                    <div className="bg-white p-2.5 rounded-xl border border-slate-200/80 flex flex-col hover:-translate-y-1 hover:shadow-md hover:border-emerald-200 transition-all duration-300 cursor-default">
                      <span className="text-[9px] font-bold uppercase tracking-wider text-slate-400">Purity / Grade</span>
                      <span className="text-xs font-bold text-slate-900 truncate">{product.purity || product.grade || '95%+ Purity'}</span>
                    </div>
                    <div className="bg-white p-2.5 rounded-xl border border-slate-200/80 flex flex-col hover:-translate-y-1 hover:shadow-md hover:border-emerald-200 transition-all duration-300 cursor-default">
                      <span className="text-[9px] font-bold uppercase tracking-wider text-slate-400">Shipment Type</span>
                      <span className="text-xs font-bold text-slate-900 truncate">Only FCL (Containers)</span>
                    </div>
                  </div>
                </div>

                <div className="mt-4 p-3 bg-emerald-50/80 border border-emerald-100/90 rounded-xl flex items-center gap-2.5 text-xs text-emerald-950 hover:scale-[1.02] hover:bg-emerald-100/60 transition-all duration-300 cursor-default shadow-sm hover:shadow-md">
                  <ShieldCheck className="w-4 h-4 text-emerald-700 shrink-0" />
                  <span className="font-medium text-[11px] leading-tight">
                    Independent third-party inspection and comprehensive laboratory testing are fully supported upon buyer request.
                  </span>
                </div>
              </div>

              {/* Right Column: Title, Highlights, Technical Specifications & QUOTE BUTTON */}
              <div className="lg:col-span-7 p-5 sm:p-7 lg:p-8 flex flex-col justify-between space-y-5">
                <div>
                  {/* Category & Trade Grade Pill */}
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-[10px] font-black text-emerald-800 uppercase tracking-wider bg-emerald-50 px-2.5 py-0.5 rounded-md border border-emerald-200/60">
                      {product.category || 'Agricultural Export'}
                    </span>
                    {(product.grade || product.purity) && (
                      <span className="text-[10px] font-bold text-slate-600 bg-slate-100 px-2.5 py-0.5 rounded-md">
                        {product.grade || product.purity}
                      </span>
                    )}
                  </div>

                  {/* Title & Subtitle */}
                  <h1 className="text-xl sm:text-2xl lg:text-3xl font-black text-slate-900 tracking-tight leading-tight">
                    {product.name}
                  </h1>

                  {product.subTitle && (
                    <p className="text-xs font-semibold text-emerald-700 mt-1 flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                      <span>{product.subTitle}</span>
                    </p>
                  )}
                  
                  {/* Concise Description */}
                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mt-2.5">
                    {product.description}
                  </p>

                  {/* Key Highlights Tags */}
                  {product.keyFeatures && product.keyFeatures.length > 0 && (
                    <div className="mt-3.5 flex flex-wrap gap-1.5">
                      {product.keyFeatures.map((feat, i) => (
                        <span key={i} className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-50 border border-slate-200/80 text-[11px] font-medium text-slate-700 hover:scale-105 hover:bg-emerald-50 hover:text-emerald-900 hover:border-emerald-200 transition-all duration-200 cursor-default">
                          <CheckCircle2 className="w-3 h-3 text-emerald-600 shrink-0" />
                          <span>{feat}</span>
                        </span>
                      ))}
                    </div>
                  )}

                  {/* ── Details ── */}
                  <div className="mt-5 bg-slate-50/90 rounded-2xl p-4 sm:p-5 border border-slate-200/80">
                    <div className="flex items-center justify-between pb-2.5 mb-3 border-b border-slate-200/70">
                      <div className="flex items-center gap-2">
                        <Scale className="w-4 h-4 text-emerald-600" />
                        <h3 className="text-xs sm:text-sm font-black text-slate-900 uppercase tracking-wider">
                          Details
                        </h3>
                      </div>
                      <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-100">
                        Export Grade
                      </span>
                    </div>

                    <motion.div 
                      initial="hidden"
                      whileInView="show"
                      viewport={{ once: true }}
                      variants={{
                        hidden: { opacity: 0 },
                        show: { opacity: 1, transition: { staggerChildren: 0.08 } }
                      }}
                      className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1"
                    >


                      {/* Processing */}
                      <motion.div variants={{ hidden: { opacity: 0, x: -10 }, show: { opacity: 1, x: 0 } }} className="flex justify-between items-center py-1.5 px-2 -mx-2 border-b border-slate-200/60 text-xs hover:bg-white hover:shadow-sm hover:-translate-y-0.5 transition-all duration-300 rounded-md cursor-default group">
                        <span className="text-slate-500 font-medium group-hover:text-emerald-700 transition-colors">Processing</span>
                        <span className="font-bold text-slate-900 text-right group-hover:text-emerald-900">{product.processing || 'Sortex Cleaned'}</span>
                      </motion.div>

                      {/* Primary Spec */}
                      <motion.div variants={{ hidden: { opacity: 0, x: -10 }, show: { opacity: 1, x: 0 } }} className="flex justify-between items-center py-1.5 px-2 -mx-2 border-b border-slate-200/60 text-xs hover:bg-white hover:shadow-sm hover:-translate-y-0.5 transition-all duration-300 rounded-md cursor-default group">
                        <span className="text-slate-500 font-medium group-hover:text-emerald-700 transition-colors">{primarySpec.label}</span>
                        <span className="font-bold text-emerald-700 text-right">{primarySpec.value}</span>
                      </motion.div>

                      {/* Elongation (if rice) or Purity */}
                      {product.afterCookingLength ? (
                        <motion.div variants={{ hidden: { opacity: 0, x: -10 }, show: { opacity: 1, x: 0 } }} className="flex justify-between items-center py-1.5 px-2 -mx-2 border-b border-slate-200/60 text-xs hover:bg-white hover:shadow-sm hover:-translate-y-0.5 transition-all duration-300 rounded-md cursor-default group">
                          <span className="text-slate-500 font-medium group-hover:text-emerald-700 transition-colors">Cooking Elongation</span>
                          <span className="font-bold text-slate-900 text-right group-hover:text-emerald-900">{product.afterCookingLength}</span>
                        </motion.div>
                      ) : (
                        <motion.div variants={{ hidden: { opacity: 0, x: -10 }, show: { opacity: 1, x: 0 } }} className="flex justify-between items-center py-1.5 px-2 -mx-2 border-b border-slate-200/60 text-xs hover:bg-white hover:shadow-sm hover:-translate-y-0.5 transition-all duration-300 rounded-md cursor-default group">
                          <span className="text-slate-500 font-medium group-hover:text-emerald-700 transition-colors">Purity Standard</span>
                          <span className="font-bold text-slate-900 text-right group-hover:text-emerald-900">{product.purity || '≥ 95%'}</span>
                        </motion.div>
                      )}

                      {/* Dynamic Specs or Moisture/Foreign Matter */}
                      {product.specs && product.specs.length > 0 ? (
                        product.specs.slice(specStartIndex, specStartIndex + 4).map((spec, i) => {
                          const parts = spec.split(':');
                          const label = parts.length > 1 ? parts[0].trim() : `Spec ${i + 1}`;
                          const val = parts.length > 1 ? parts.slice(1).join(':').trim() : spec;
                          return (
                            <motion.div key={i} variants={{ hidden: { opacity: 0, x: -10 }, show: { opacity: 1, x: 0 } }} className="flex justify-between items-center py-1.5 px-2 -mx-2 border-b border-slate-200/60 text-xs hover:bg-white hover:shadow-sm hover:-translate-y-0.5 transition-all duration-300 rounded-md cursor-default group">
                              <span className="text-slate-500 font-medium truncate pr-2 group-hover:text-emerald-700 transition-colors">{label}</span>
                              <span className="font-bold text-slate-900 text-right group-hover:text-emerald-900">{val}</span>
                            </motion.div>
                          );
                        })
                      ) : (
                        <>
                          <motion.div variants={{ hidden: { opacity: 0, x: -10 }, show: { opacity: 1, x: 0 } }} className="flex justify-between items-center py-1.5 px-2 -mx-2 border-b border-slate-200/60 text-xs hover:bg-white hover:shadow-sm hover:-translate-y-0.5 transition-all duration-300 rounded-md cursor-default group">
                            <span className="text-slate-500 font-medium group-hover:text-emerald-700 transition-colors">Moisture</span>
                            <span className="font-bold text-slate-900 text-right group-hover:text-emerald-900">≤ 12% - 13% Max</span>
                          </motion.div>
                          <motion.div variants={{ hidden: { opacity: 0, x: -10 }, show: { opacity: 1, x: 0 } }} className="flex justify-between items-center py-1.5 px-2 -mx-2 border-b border-slate-200/60 text-xs hover:bg-white hover:shadow-sm hover:-translate-y-0.5 transition-all duration-300 rounded-md cursor-default group">
                            <span className="text-slate-500 font-medium group-hover:text-emerald-700 transition-colors">Foreign Matter</span>
                            <span className="font-bold text-slate-900 text-right group-hover:text-emerald-900">NIL / Max 0.5%</span>
                          </motion.div>
                        </>
                      )}

                      {/* Packaging */}
                      <motion.div variants={{ hidden: { opacity: 0, x: -10 }, show: { opacity: 1, x: 0 } }} className="flex justify-between items-center py-1.5 px-2 -mx-2 border-b border-slate-200/60 text-xs hover:bg-white hover:shadow-sm hover:-translate-y-0.5 transition-all duration-300 rounded-md cursor-default group">
                        <span className="text-slate-500 font-medium group-hover:text-emerald-700 transition-colors">Packaging</span>
                        <span className="font-bold text-slate-900 text-right group-hover:text-emerald-900">{product.packaging || 'Custom Buyer Bags'}</span>
                      </motion.div>

                      {/* Container MOQ */}
                      <motion.div variants={{ hidden: { opacity: 0, x: -10 }, show: { opacity: 1, x: 0 } }} className="flex justify-between items-center py-1.5 px-2 -mx-2 border-b border-slate-200/60 text-xs hover:bg-white hover:shadow-sm hover:-translate-y-0.5 transition-all duration-300 rounded-md cursor-default group">
                        <span className="text-slate-500 font-medium group-hover:text-emerald-700 transition-colors">Minimum Order (MOQ)</span>
                        <span className="font-bold text-emerald-800 text-right group-hover:text-emerald-900">1x20ft Container (FCL)</span>
                      </motion.div>
                    </motion.div>
                  </div>
                </div>

                {/* ── REQUEST QUOTE BUTTON DIRECTLY UNDER SPECIFICATIONS ── */}
                <div className="pt-2">
                  <div className="bg-gradient-to-r from-emerald-50 via-teal-50/50 to-emerald-50 p-4 rounded-2xl border border-emerald-200/70 flex flex-col sm:flex-row items-center justify-between gap-3 shadow-xs">
                    <div>
                      <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-900">
                        <PackageCheck className="w-4 h-4 text-emerald-600" />
                        <span>Ready for Bulk Commercial Export</span>
                      </div>
                      <p className="text-[11px] text-slate-500 mt-0.5">
                        Get direct FOB / CIF container quotation response within 4 business hours.
                      </p>
                    </div>

                    <button 
                      onClick={() => setQuoteModalOpen(true)}
                      className="w-full sm:w-auto px-6 py-3 bg-[#00A982] hover:bg-[#008f6e] text-white font-extrabold text-xs uppercase tracking-wider rounded-xl shadow-md hover:shadow-lg shadow-[#00A982]/20 transition-all flex items-center justify-center gap-2 cursor-pointer shrink-0"
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>Inquiry</span>
                    </button>
                  </div>
                </div>

              </div>
            </div>
          </motion.div>

          {/* ── Export Quality Assurance Section ── */}
          <motion.section 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
            className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-sm mb-6"
          >
            <div className="text-center max-w-2xl mx-auto mb-6">
              <span className="text-[10px] font-bold text-emerald-700 uppercase tracking-widest bg-emerald-50 px-3 py-0.5 rounded-full border border-emerald-200/70 inline-block mb-1.5">
                Standard Compliance
              </span>
              <h3 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                Export Quality Assurance
              </h3>
              <p className="text-slate-500 text-xs mt-1">
                Strict compliance guidelines adhered to for every international shipment.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 max-w-5xl mx-auto">
              {commonExportAttributes.map((attr, i) => (
                <div 
                  key={i}
                  className="flex items-start gap-3 p-3.5 rounded-2xl bg-slate-50 border border-slate-100 hover:border-emerald-200 transition-colors"
                >
                  <div className="w-7 h-7 rounded-lg bg-emerald-600/10 text-emerald-600 flex items-center justify-center shrink-0 mt-0.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-900">{attr.label}</h4>
                    <p className="text-[11px] text-slate-500 mt-0.5 leading-snug">{attr.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.section>

          {/* ── Typical Export Specifications Note ── */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: 0.2, ease: "easeOut" }}
            className="bg-amber-50/60 border border-amber-200/70 rounded-2xl p-4 sm:p-5 flex items-start gap-3.5 max-w-5xl mx-auto"
          >
            <div className="w-7 h-7 rounded-full bg-amber-100 border border-amber-200 flex items-center justify-center shrink-0 mt-0.5">
              <Info className="w-4 h-4 text-amber-800" />
            </div>
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-amber-900 mb-0.5">
                Typical Export Specifications Note
              </h4>
              <p className="text-xs text-slate-700 leading-relaxed font-normal">
                {exportDisclaimer}
              </p>
            </div>
          </motion.div>

        </div>
      </main>

      <Footer />

      <QuoteModal
        isOpen={quoteModalOpen}
        onClose={() => setQuoteModalOpen(false)}
        initialProduct={product.name}
        initialHsn={product.hsCode || ''}
      />
    </div>
  );
}
