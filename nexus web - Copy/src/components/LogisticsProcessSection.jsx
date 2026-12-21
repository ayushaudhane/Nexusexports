'use client';

import { motion } from 'framer-motion';
import { MessageSquareText, Receipt, FileSignature, Box, Ship } from 'lucide-react';

export default function LogisticsProcessSection() {
  const steps = [
    {
      num: "01",
      icon: MessageSquareText,
      title: "Inquiry & Spec Review",
      desc: "Share commodity specs, volume, and destination port."
    },
    {
      num: "02",
      icon: Receipt,
      title: "Quote & Sample",
      desc: "Receive competitive Proforma Invoice & physical sample."
    },
    {
      num: "03",
      icon: FileSignature,
      title: "Incoterms & Payment",
      desc: "We mainly deal in FOB and CIF, with payment terms agreed per contract."
    },
    {
      num: "04",
      icon: Box,
      title: "Inspection & Loading",
      desc: "Product sourcing, container stuffing, and pre-shipment quality verification."
    },
    {
      num: "05",
      icon: Ship,
      title: "Customs & Dispatch",
      desc: "Vessel loading, B/L release, and complete export documentation dispatched."
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  return (
    <section className="py-24 bg-white text-slate-900 border-t border-slate-100 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">

          <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-navy-950 mt-4">
            How We Work — From Inquiry to Port Delivery
          </h2>
        </div>

        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
          className="relative"
        >
          {/* Desktop Connecting Line */}
          <div className="hidden lg:block absolute top-8 left-[10%] right-[10%] h-[2px] bg-slate-100">
            <div className="absolute top-0 left-0 h-full w-full bg-gradient-to-r from-emerald-500/0 via-emerald-500/50 to-emerald-500/0"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-4 relative z-10">
            {steps.map((step, idx) => (
              <motion.div key={step.num} variants={itemVariants} className="flex flex-col items-center text-center group">
                <div className="w-16 h-16 rounded-full bg-white border-2 border-slate-200 flex items-center justify-center mb-5 relative transition-all duration-300 group-hover:border-emerald-500 group-hover:shadow-[0_0_20px_rgba(16,139,110,0.15)] shadow-sm">
                  <span className="absolute -top-2 -right-2 w-6 h-6 bg-navy-950 text-white text-[10px] font-bold rounded-full flex items-center justify-center border-2 border-white shadow-sm">
                    {step.num}
                  </span>
                  <step.icon className="w-6 h-6 text-slate-400 group-hover:text-emerald-500 transition-colors" />
                </div>
                <h3 className="text-sm font-bold text-navy-950 mb-2 leading-tight px-2">{step.title}</h3>
                <p className="text-xs text-slate-500 leading-relaxed px-2">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
}
