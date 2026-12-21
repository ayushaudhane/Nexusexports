'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, CheckCircle2, Globe2, Award, Box, ShieldCheck, Anchor, HeartHandshake, ArrowRight } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import QuoteModal from '@/components/QuoteModal';
import PartnershipModal from '@/components/PartnershipModal';
import Image from 'next/image';

export default function AboutPage() {
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [partnershipModalOpen, setPartnershipModalOpen] = useState(false);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.12 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 25 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <div className="min-h-screen bg-[#f1f5f9] text-slate-900 font-sans antialiased selection:bg-emerald-100 selection:text-emerald-900">
      <Header onOpenQuoteModal={() => setQuoteModalOpen(true)} />

      {/* Page Sub-Header */}
      <section className="pt-32 pb-16 bg-[#062e26] text-white border-b border-white/10 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <span className="text-xs font-bold text-[#2cd9b0] uppercase tracking-widest bg-white/10 px-3.5 py-1.5 rounded-full border border-white/20">
            About Nexus Export
          </span>
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-black mt-4 tracking-tight">
            Connecting India <span className="text-[#2cd9b0]">to the World</span>
          </h1>
          <p className="mt-4 text-slate-200 text-base sm:text-lg max-w-3xl mx-auto leading-relaxed">
            Nexus International Exports connects premium Indian agro-commodities with international buyers through reliable sourcing, rigorous quality verification, and transparent trade practices.
          </p>
          <div className="mt-6 inline-flex items-center space-x-2 text-xs font-bold text-emerald-300 bg-emerald-950/60 px-4 py-1.5 rounded-full border border-emerald-500/30">
            <span>Based in Warora, Maharashtra</span>
          </div>
        </div>
      </section>

      <main className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
          
          {/* Section 1: Our Story */}
          <motion.div 
            initial="hidden" 
            whileInView="visible" 
            viewport={{ once: true, margin: "-80px" }}
            variants={containerVariants}
            className="max-w-4xl mx-auto text-center"
          >
            <motion.span variants={itemVariants} className="text-xs font-bold text-[#059669] uppercase tracking-widest bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
              OUR FOUNDATIONAL STORY
            </motion.span>
            <motion.h2 variants={itemVariants} className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-4 mb-6">
              Built in India. Growing Globally.
            </motion.h2>
            <motion.p variants={itemVariants} className="text-base sm:text-lg text-slate-600 leading-relaxed">
              Nexus International Exports was founded with a dedicated vision to deliver high-quality Indian agricultural products directly to global markets through <strong className="text-slate-900">honest communication, ethical trading, and dependable logistics execution.</strong>
            </motion.p>
          </motion.div>

          {/* Section 2: What We Do */}
          <motion.div 
            initial="hidden" 
            whileInView="visible" 
            viewport={{ once: true, margin: "-80px" }}
            variants={containerVariants}
          >
            <motion.div variants={itemVariants} className="text-center mb-14">
              <span className="text-xs font-bold text-[#059669] uppercase tracking-widest bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
                WHAT WE DO
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-3 mb-3">
                Quality Sourced. Globally Delivered.
              </h2>
              <p className="text-base text-emerald-700 font-bold mb-4">Pulses • Rice • Spices</p>
              <p className="text-sm sm:text-base text-slate-600 max-w-3xl mx-auto">
                We source directly from key agricultural hubs across India, coordinate customized packaging and export documentation, and guarantee smooth ocean freight delivery.
              </p>
            </motion.div>
            
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4 sm:gap-6 max-w-5xl mx-auto">
              {[
                { icon: Search, title: "1. Source", desc: "Farm-gate & mandi procurement" },
                { icon: ShieldCheck, title: "2. Quality", desc: "100% sortex & quality inspection" },
                { icon: Box, title: "3. Pack", desc: "PP, non-woven & custom bags" },
                { icon: Anchor, title: "4. Export", desc: "Customs clearance & port loading" },
                { icon: Globe2, title: "5. Deliver", desc: "FOB & CIF ocean shipments" }
              ].map((step, idx) => (
                <motion.div 
                  key={step.title} 
                  variants={itemVariants} 
                  whileHover={{ y: -5 }}
                  className="bg-white rounded-2xl p-5 text-center border border-slate-200 shadow-sm hover:shadow-md hover:border-[#059669] transition-all flex flex-col items-center justify-between"
                >
                  <div className="w-14 h-14 rounded-2xl bg-emerald-50 text-[#059669] flex items-center justify-center mb-3">
                    <step.icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-sm font-bold text-slate-900">{step.title}</h3>
                  <p className="text-[11px] text-slate-500 mt-1">{step.desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Section 3: Why Choose Us */}
          <motion.div 
            initial="hidden" 
            whileInView="visible" 
            viewport={{ once: true, margin: "-80px" }}
            variants={containerVariants}
          >
            <motion.div variants={itemVariants} className="text-center mb-14">
              <span className="text-xs font-bold text-[#059669] uppercase tracking-widest bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
                WHY CHOOSE US
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-3">Quality. Trust. Reliability.</h2>
            </motion.div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
              {[
                { title: "Premium Quality", desc: "Strictly graded, Sortex-cleaned grains and authentic spices." },
                { title: "Competitive Pricing", desc: "Optimal FOB and CIF rates with transparent procurement costs." },
                { title: "Reliable Sourcing", desc: "Origin-direct sourcing from Maharashtra, Punjab, Haryana, and Gujarat." },
                { title: "Customized Orders", desc: "Flexible bulk container packaging and custom private labelling." },
                { title: "Transparent Communication", desc: "Honest status updates, real-time container tracking, and documentation." },
                { title: "Long-Term Partnerships", desc: "Dedicated commercial export desk focused on multi-year relationships." }
              ].map((feature, idx) => (
                <motion.div 
                  key={feature.title} 
                  variants={itemVariants}
                  whileHover={{ y: -4 }}
                  className="bg-white border border-slate-200 rounded-2xl p-6 hover:border-[#059669] transition-all shadow-sm hover:shadow-md"
                >
                  <div className="w-10 h-10 bg-emerald-50 text-[#059669] rounded-xl flex items-center justify-center mb-4">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-1">{feature.title}</h3>
                  <p className="text-slate-600 leading-relaxed text-xs sm:text-sm">{feature.desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Section 4: Meet The Founder */}
          <motion.div 
            initial="hidden" 
            whileInView="visible" 
            viewport={{ once: true, margin: "-80px" }}
            variants={containerVariants}
            className="max-w-5xl mx-auto"
          >
            <div className="bg-white border border-slate-200 rounded-3xl p-8 md:p-12 shadow-md flex flex-col md:flex-row items-center gap-10">
              <motion.div variants={itemVariants} className="w-full md:w-1/3 flex justify-center shrink-0">
                <div className="relative w-44 h-44 md:w-56 md:h-56 rounded-2xl overflow-hidden border-2 border-emerald-500/30 shadow-lg">
                  <Image 
                    src="/images/founder.jpg" 
                    alt="Dhyandeep Sanjay Kumar Aglawe - Founder of Nexus Export"
                    fill
                    className="object-cover"
                  />
                </div>
              </motion.div>
              <motion.div variants={itemVariants} className="w-full md:w-2/3 text-center md:text-left">
                <span className="text-xs font-bold text-[#059669] uppercase tracking-widest bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200 inline-block mb-3">
                  LEADERSHIP
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-1">Dhyandeep Sanjay Kumar Aglawe</h2>
                <p className="text-[#059669] font-bold text-xs tracking-wider uppercase mb-3">Founder, Nexus International Exports</p>
                <p className="text-slate-600 text-sm leading-relaxed mb-5">
                  Driven by a vision to connect Indian farmers and millers directly to global markets through high quality standards, reliable logistics, and dependable partnership practices.
                </p>
                <blockquote className="border-l-4 border-emerald-600 pl-4 text-base font-semibold italic text-slate-800 bg-emerald-50/50 py-2 rounded-r-lg">
                  “Our first order is the beginning of a long-term international partnership.”
                </blockquote>
              </motion.div>
            </div>
          </motion.div>

          {/* Section 5: Our Vision */}
          <motion.div 
            initial="hidden" 
            whileInView="visible" 
            viewport={{ once: true, margin: "-80px" }}
            variants={containerVariants}
            className="max-w-4xl mx-auto text-center"
          >
            <motion.span variants={itemVariants} className="text-xs font-bold text-[#059669] uppercase tracking-widest bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
              OUR VISION &amp; OBJECTIVE
            </motion.span>
            <motion.h2 variants={itemVariants} className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-4 mb-4">
              Think Global. Grow Together.
            </motion.h2>
            <motion.p variants={itemVariants} className="text-base text-slate-600 max-w-2xl mx-auto leading-relaxed mb-6">
              Our target is to expand Nexus Export to <strong className="text-slate-900">20+ commodities and 50+ countries</strong>, becoming a trusted household name for international buyers seeking genuine Indian agro-commodities.
            </motion.p>
            <motion.div variants={itemVariants} className="bg-emerald-50/80 border border-emerald-200 p-6 rounded-2xl max-w-2xl mx-auto text-left">
              <h3 className="text-emerald-900 font-bold text-xs uppercase tracking-wider mb-1">Our Core Purpose:</h3>
              <p className="text-slate-800 text-sm sm:text-base font-medium">To deliver verified, sortex-grade Indian agricultural commodities to world markets with unwavering consistency and integrity.</p>
            </motion.div>
          </motion.div>

        </div>
      </main>

      {/* Section 6: Closing Partnership CTA */}
      <section className="py-20 bg-white border-t border-slate-200">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }} 
            whileInView={{ opacity: 1, y: 0 }} 
            viewport={{ once: true }} 
            transition={{ duration: 0.6 }}
            className="bg-slate-50 border border-slate-200 rounded-3xl p-8 sm:p-12 shadow-sm"
          >
            <span className="text-xs font-bold text-[#059669] uppercase tracking-widest bg-emerald-100/80 px-3 py-1 rounded-full border border-emerald-200 mb-3 inline-block">
              LET'S WORK TOGETHER
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 mt-2 mb-3">
              Your Global Sourcing Partner
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mb-8 max-w-xl mx-auto">
              Looking for reliable supply of pulses, rice, or spices from India? Let’s establish a long-term export collaboration.
            </p>
            <div className="flex justify-center">
              <button
                onClick={() => setPartnershipModalOpen(true)}
                className="px-8 py-3.5 bg-[#059669] hover:bg-[#047857] text-white font-bold text-sm rounded-xl shadow-md hover:shadow-lg transition-all flex items-center space-x-2"
              >
                <span>Start an Export Partnership</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />

      <QuoteModal
        isOpen={quoteModalOpen}
        onClose={() => setQuoteModalOpen(false)}
      />

      <PartnershipModal
        isOpen={partnershipModalOpen}
        onClose={() => setPartnershipModalOpen(false)}
      />
    </div>
  );
}
