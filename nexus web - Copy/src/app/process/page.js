'use client';

import { useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import QuoteModal from '@/components/QuoteModal';
import ContactSection from '@/components/ContactSection';
import { motion } from 'framer-motion';
import { MessageCircleQuestion, Calculator, LockKeyhole, SearchCheck, FileText } from 'lucide-react';

export default function ProcessPage() {
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);

  const steps = [
    {
      id: "1",
      icon: MessageCircleQuestion,
      title: "Specification Inquiry",
      desc: "Define precise product specifications, target volume (e.g., 20ft FCL), and required destination port."
    },
    {
      id: "2",
      icon: Calculator,
      title: "Quotation & Proforma",
      desc: "Receive competitive Proforma Invoice outlining trade terms (FOB/CIF) and lead times; approve physical sample dispatch."
    },
    {
      id: "3",
      icon: LockKeyhole,
      title: "Payment Term Selection",
      desc: "We deal in advance payment with the balance paid upon shipment dispatch against scanned copy of Bill of Lading (BL), Irrevocable Sight L/C, and Payment Against Documents (DP)."
    },
    {
      id: "4",
      icon: SearchCheck,
      title: "Processing & Loading",
      desc: "Sorting, cleaning, quality grading, container stuffing, and pre-shipment quality verification."
    },
    {
      id: "5",
      icon: FileText,
      title: "Documentation & Release",
      desc: "Container loaded, vessel departure, Bill of Lading (B/L) issued, and complete export shipping documents dispatched (COO & Phytosanitary if needed)."
    }
  ];

  return (
    <div className="min-h-screen bg-[#f1f5f9] text-slate-900 font-sans antialiased">
      <Header onOpenQuoteModal={() => setQuoteModalOpen(true)} />

      <section className="pt-32 pb-16 bg-[#062e26] text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-xs font-bold text-[#2cd9b0] uppercase tracking-widest bg-white/10 px-3 py-1 rounded-full border border-white/20">
            Transparency in Trade
          </span>
          <h1 className="text-4xl sm:text-6xl font-black mt-4 tracking-tight">
            From Inquiry to Port Delivery
          </h1>
          <p className="mt-4 text-slate-200 text-lg max-w-2xl mx-auto font-medium">
            5-Step Digital B2B Procurement Workflow Timeline
          </p>
        </div>
      </section>

      <main className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Sleek Horizontal Timeline Layout */}
        <div className="relative mb-32">
          {/* Horizontal Line connecting nodes */}
          <div className="hidden lg:block absolute top-[40px] left-[5%] right-[5%] h-0.5 bg-slate-200 z-0"></div>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-4 relative z-10">
            {steps.map((step, idx) => (
              <motion.div 
                key={step.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="flex flex-col items-center text-center group"
              >
                {/* Node */}
                <div className="w-20 h-20 bg-white border-4 border-emerald-50 rounded-full flex items-center justify-center mb-6 shadow-sm group-hover:border-[#059669] group-hover:shadow-md transition-all relative">
                  <div className="absolute -top-3 -right-3 w-8 h-8 bg-slate-900 text-white font-bold rounded-full flex items-center justify-center text-sm border-2 border-white shadow-sm">
                    {step.id}
                  </div>
                  <step.icon className="w-8 h-8 text-[#059669] transition-transform duration-300 group-hover:scale-125 group-hover:rotate-12" />
                </div>
                
                {/* Content */}
                <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm w-full h-full hover:shadow-md transition-shadow">
                  <h3 className="text-lg font-bold text-slate-900 mb-2">{step.title}</h3>
                  <p className="text-slate-600 font-medium text-sm leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Contact Section directly below timeline as requested */}
        <div className="border-t border-slate-200 pt-16">
          <ContactSection onOpenQuoteModal={() => setQuoteModalOpen(true)} />
        </div>

      </main>

      <Footer />

      <QuoteModal
        isOpen={quoteModalOpen}
        onClose={() => setQuoteModalOpen(false)}
      />
    </div>
  );
}
