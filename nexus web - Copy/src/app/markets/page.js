'use client';

import { useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import QuoteModal from '@/components/QuoteModal';
import { Map, Plane, Ship, Activity, Package, Building2 } from 'lucide-react';
import { motion } from 'framer-motion';
import InteractiveTradeMap from '@/components/InteractiveTradeMap';

export default function MarketsPage() {
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#f1f5f9] text-slate-900 font-sans antialiased">
      <Header onOpenQuoteModal={() => setQuoteModalOpen(true)} />

      {/* Page Header */}
      <section className="pt-32 pb-16 bg-[#062e26] text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-xs font-bold text-[#2cd9b0] uppercase tracking-widest bg-white/10 px-3 py-1 rounded-full border border-white/20">
            Nexus Global Market Network
          </span>
          <h1 className="text-4xl sm:text-6xl font-black mt-4 tracking-tight">
            Global Reach & Supply Chain
          </h1>
          <p className="mt-4 text-slate-200 text-lg max-w-2xl mx-auto font-medium">
            Logistical competency, trade flexibility, and a truly global presence.
          </p>
        </div>
      </section>

      {/* Modern B2B Export Presence Hub Section Design */}
      <main className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Column 1 (Visual Anchor): World Trade Map */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative w-full h-[400px] md:h-[500px] lg:h-full lg:min-h-[600px] rounded-3xl"
          >
            <InteractiveTradeMap />
          </motion.div>

          {/* Column 2 (Information Stack): Data Cards */}
          <div className="space-y-6">
            
            {/* Card 1 */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="p-8 bg-white border border-slate-200 rounded-2xl shadow-sm hover:shadow-md hover:border-[#059669]/50 transition-all flex items-start space-x-6 group"
            >
              <div className="w-14 h-14 shrink-0 bg-emerald-50 text-[#059669] rounded-xl flex items-center justify-center group-hover:bg-[#059669] group-hover:text-white transition-colors">
                <Map className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">We primarily trade with these countries.</h3>
                <p className="text-slate-600 font-medium text-sm leading-relaxed">
                  Our extensive network allows us to seamlessly supply bulk agricultural commodities to key global hubs.
                </p>
              </div>
            </motion.div>

            {/* Card 2 */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="p-8 bg-white border border-slate-200 rounded-2xl shadow-sm hover:shadow-md hover:border-[#059669]/50 transition-all flex items-start space-x-6 group"
            >
              <div className="w-14 h-14 shrink-0 bg-emerald-50 text-[#059669] rounded-xl flex items-center justify-center group-hover:bg-[#059669] group-hover:text-white transition-colors">
                <Ship className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">Port Infrastructure</h3>
                <p className="text-slate-600 font-medium text-sm leading-relaxed">
                  West Coast Gateway (JNPT & Mundra) & East Coast (Chennai Port) access for optimal transit times.
                </p>
              </div>
            </motion.div>

            {/* Card 3 */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="p-8 bg-white border border-slate-200 rounded-2xl shadow-sm hover:shadow-md hover:border-[#059669]/50 transition-all flex items-start space-x-6 group"
            >
              <div className="w-14 h-14 shrink-0 bg-emerald-50 text-[#059669] rounded-xl flex items-center justify-center group-hover:bg-[#059669] group-hover:text-white transition-colors">
                <Package className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">Incoterms & Fulfillment</h3>
                <p className="text-slate-600 font-medium text-sm leading-relaxed">
                  Flexible Trade Terms: FOB, CIF, CFR options. Supporting FCL and trial LCL bulk shipments.
                </p>
              </div>
            </motion.div>

            {/* Card 4: Target B2B Client Types */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="p-8 bg-white border border-slate-200 rounded-2xl shadow-sm hover:shadow-md hover:border-[#059669]/50 transition-all flex items-start space-x-6 group"
            >
              <div className="w-14 h-14 shrink-0 bg-emerald-50 text-[#059669] rounded-xl flex items-center justify-center group-hover:bg-[#059669] group-hover:text-white transition-colors">
                <Building2 className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">Who We Serve Globally</h3>
                <p className="text-slate-600 font-medium text-sm leading-relaxed">
                  We supply directly to wholesale sellers, bulk distributors, commercial food importers, commodity brokers, hypermarket chains, and institutional procurement partners.
                </p>
              </div>
            </motion.div>

          </div>
        </div>

        {/* Global Partners Grid */}
        <div className="mt-24 text-center">
          <span className="text-xs font-bold text-[#059669] uppercase tracking-widest bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
            Export Destinations
          </span>
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 mt-4 mb-10">
            Our Key Global Markets
          </h2>
          <div className="flex flex-wrap justify-center gap-4">
            {[
              { name: "United Arab Emirates", flag: "🇦🇪" },
              { name: "Oman", flag: "🇴🇲" },
              { name: "Iran", flag: "🇮🇷" },
              { name: "Saudi Arabia", flag: "🇸🇦" },
              { name: "Kenya (Africa)", flag: "🇰🇪" },
              { name: "South Africa", flag: "🇿🇦" },
              { name: "Malaysia", flag: "🇲🇾" },
              { name: "Vietnam", flag: "🇻🇳" },
              { name: "Germany", flag: "🇩🇪" },
              { name: "Nepal", flag: "🇳🇵" },
              { name: "Bhutan", flag: "🇧🇹" },
              { name: "Sri Lanka", flag: "🇱🇰" },
              { name: "China", flag: "🇨🇳" },
              { name: "Indonesia", flag: "🇮🇩" }
            ].map((country, idx) => (
              <motion.div
                key={country.name}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.2, delay: idx * 0.05 }}
                className="bg-white border border-slate-200 shadow-sm px-5 py-3 rounded-xl flex items-center space-x-3 hover:border-[#059669] hover:shadow-md transition-all cursor-default"
              >
                <span className="text-2xl">{country.flag}</span>
                <span className="font-bold text-slate-800 text-sm">{country.name}</span>
              </motion.div>
            ))}
          </div>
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
