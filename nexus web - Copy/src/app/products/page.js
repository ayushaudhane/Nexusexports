'use client';

import { useState } from 'react';
import Header from '@/components/Header';
import ProductsWeExportSection from '@/components/ProductsWeExportSection';
import Footer from '@/components/Footer';
import QuoteModal from '@/components/QuoteModal';

export default function ProductsPage() {
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState('');

  const handleOpenQuoteModal = (productName = '') => {
    setSelectedProduct(productName);
    setQuoteModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#f1f5f9] text-slate-900 font-sans antialiased">
      <Header onOpenQuoteModal={handleOpenQuoteModal} />

      {/* Page Sub-Header */}
      <section className="pt-28 pb-12 bg-[#062e26] text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-xs font-bold text-[#2cd9b0] uppercase tracking-widest bg-white/10 px-3 py-1 rounded-full border border-white/20">
            Export Catalog
          </span>
          <h1 className="text-3xl sm:text-5xl font-black mt-3 tracking-tight">
            Indian Agricultural Products &amp; Commodities
          </h1>
          <p className="mt-3 text-slate-200 text-sm sm:text-base max-w-2xl mx-auto">
            Strictly compliant with international import standards, phytosanitary requirements, and customs specifications for container shipments.
          </p>
        </div>
      </section>

      <main>
        {/* All Products Showcase */}
        <ProductsWeExportSection onOpenQuoteModal={handleOpenQuoteModal} />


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
