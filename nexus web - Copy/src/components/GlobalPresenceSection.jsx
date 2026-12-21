'use client';

import { motion } from 'framer-motion';
import { Globe2, Anchor, FileText } from 'lucide-react';
import { useEffect, useRef } from 'react';
import dynamic from 'next/dynamic';

const DynamicInteractiveGlobe = dynamic(() => import('./InteractiveGlobe'), {
  ssr: false,
  loading: () => (
    <div className="w-full max-w-[500px] aspect-square mx-auto relative flex items-center justify-center bg-[#09283F]/30 rounded-full animate-pulse border border-[#00A982]/20">
      <span className="text-[#00A982] text-sm font-semibold tracking-wider">LOADING GLOBE...</span>
    </div>
  ),
});

export default function GlobalPresenceSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <section className="py-24 bg-[#071F32] text-white relative overflow-hidden">
      {/* Subtle Radial Glow */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[600px] h-[600px] bg-[#00A982] opacity-[0.03] rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
          className="grid lg:grid-cols-2 gap-16 items-center"
        >
          {/* Left: Map/Visuals Anchor */}
          <div className="relative order-2 lg:order-1 h-full min-h-[400px]">
            <motion.div variants={itemVariants} className="w-full h-full relative flex items-center justify-center bg-[#09283F]/50 rounded-3xl border border-white/5 overflow-hidden p-8 shadow-2xl">
              {/* CSS stylized representation of global connections map */}
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:24px_24px]"></div>
              
              <div className="relative z-10 w-full">
                <DynamicInteractiveGlobe />
              </div>
            </motion.div>
          </div>

          {/* Right: Content & Information Cards */}
          <div className="order-1 lg:order-2">
            <motion.span variants={itemVariants} className="inline-block text-xs font-bold text-[#DDBB3F] uppercase tracking-[0.2em] mb-3">
              Global Presence
            </motion.span>
            <motion.h2 variants={itemVariants} className="text-3xl sm:text-4xl font-black text-white mb-6 leading-tight">
              Global Reach & <span className="text-[#00A982]">Export Destinations</span>
            </motion.h2>

            {/* Mobile Swipeable Slider Container / Desktop Stack */}
            <div className="flex overflow-x-auto snap-x snap-mandatory lg:flex-col gap-6 lg:space-y-0 lg:overflow-visible pb-6 lg:pb-0 hide-scrollbar w-[100vw] -ml-4 px-4 sm:w-auto sm:ml-0 sm:px-0">
              
              {/* Card 1: Primary Target Markets */}
              <motion.div variants={itemVariants} className="flex-none w-[85%] sm:w-[400px] lg:w-auto snap-center lg:flex items-start p-6 rounded-2xl bg-white/5 border border-white/5 backdrop-blur-sm hover:bg-white/10 transition-colors">
                <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-[#09283F] border border-[#00A982]/30 flex items-center justify-center lg:mr-5 mb-4 lg:mb-0 shadow-inner">
                  <Globe2 className="w-6 h-6 text-[#00A982]" />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-white mb-3">Primary Target Markets</h4>
                  <div className="space-y-3 text-sm text-white/70 leading-relaxed">
                    <p><strong className="text-white">Middle East (GCC):</strong> UAE 🇦🇪, Saudi Arabia 🇸🇦, Oman 🇴🇲, Qatar 🇶🇦</p>
                    <p><strong className="text-white">Southeast Asia:</strong> Malaysia 🇲🇾, Indonesia 🇮🇩, Vietnam 🇻🇳</p>
                    <p><strong className="text-white">East Africa & Europe:</strong> Expanding trade corridors for premium grain & spice shipments.</p>
                  </div>
                </div>
              </motion.div>

              {/* Card 2: Primary Dispatch Ports */}
              <motion.div variants={itemVariants} className="flex-none w-[85%] sm:w-[400px] lg:w-auto snap-center lg:flex items-start p-6 rounded-2xl bg-white/5 border border-white/5 backdrop-blur-sm hover:bg-white/10 transition-colors">
                <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-[#09283F] border border-[#00A982]/30 flex items-center justify-center lg:mr-5 mb-4 lg:mb-0 shadow-inner">
                  <Anchor className="w-6 h-6 text-[#00A982]" />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-white mb-3">Primary Dispatch Ports</h4>
                  <div className="space-y-3 text-sm text-white/70 leading-relaxed">
                    <p><strong className="text-white">West Coast:</strong> JNPT / Nhava Sheva & Mundra Port (Ideal for GCC, Europe, Africa)</p>
                    <p><strong className="text-white">East Coast:</strong> Chennai Port (Ideal for Southeast Asian routes)</p>
                    <p className="italic text-[#DDBB3F]/90 text-xs">*Inland container depot (ICD) stuffing available upon request.</p>
                  </div>
                </div>
              </motion.div>

              {/* Card 3: Flexible Incoterms & Freight */}
              <motion.div variants={itemVariants} className="flex-none w-[85%] sm:w-[400px] lg:w-auto snap-center lg:flex items-start p-6 rounded-2xl bg-white/5 border border-white/5 backdrop-blur-sm hover:bg-white/10 transition-colors">
                <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-[#09283F] border border-[#00A982]/30 flex items-center justify-center lg:mr-5 mb-4 lg:mb-0 shadow-inner">
                  <FileText className="w-6 h-6 text-[#00A982]" />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-white mb-3">Flexible Incoterms & Freight</h4>
                  <div className="space-y-3 text-sm text-white/70 leading-relaxed">
                    <p><strong className="text-white">Supported Terms:</strong> FOB, CIF, CFR</p>
                    <p><strong className="text-white">Container Load Options:</strong> FCL (Full Container Load) & LCL (Less than Container Load) for trial orders.</p>
                  </div>
                </div>
              </motion.div>

            </div>

            <style jsx>{`
              .hide-scrollbar::-webkit-scrollbar {
                display: none;
              }
              .hide-scrollbar {
                -ms-overflow-style: none;
                scrollbar-width: none;
              }
            `}</style>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
