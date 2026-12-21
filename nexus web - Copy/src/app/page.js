'use client';

import { useState } from 'react';
import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import ExportTrustStrip from '@/components/ExportTrustStrip';
import ProductsWeExportSection from '@/components/ProductsWeExportSection';
import WhyChooseNexusSection from '@/components/WhyChooseNexusSection';
import LogisticsProcessSection from '@/components/LogisticsProcessSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';
import QuoteModal from '@/components/QuoteModal';

export default function Home() {
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState('');

  const handleOpenQuoteModal = (productName = '') => {
    setSelectedProduct(productName);
    setQuoteModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#f1f5f9] font-sans antialiased text-slate-900 selection:bg-emerald-100 selection:text-emerald-900">
      {/* 1. Header Navigation */}
      <Header onOpenQuoteModal={handleOpenQuoteModal} />

      <main>
        {/* 2. Panoramic Hero Section */}
        <HeroSection />

        {/* 3. Export Trust Strip */}
        <ExportTrustStrip />

        {/* 4. Products We Export */}
        <ProductsWeExportSection onOpenQuoteModal={handleOpenQuoteModal} />

        {/* 5. Why Source From Nexus */}
        <WhyChooseNexusSection />


        {/* Insert Point C: Step-by-Step Order & Logistics Process */}
        <LogisticsProcessSection />

        {/* 7. Contact Desk & Inquiry Form */}
        <ContactSection onOpenQuoteModal={handleOpenQuoteModal} />
      </main>

      {/* 8. Footer */}
      <Footer />

      {/* Bulk Quote Modal */}
      <QuoteModal
        isOpen={quoteModalOpen}
        onClose={() => setQuoteModalOpen(false)}
        initialProduct={selectedProduct}
      />
    </div>
  );
}
