const fs = require('fs');
const path = require('path');

const routes = ['about', 'markets', 'quality', 'process', 'gallery', 'blog'];
const baseDir = path.join(__dirname, 'src', 'app');

routes.forEach(route => {
  const dir = path.join(baseDir, route);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }

  const title = route.charAt(0).toUpperCase() + route.slice(1);
  const content = `'use client';

import { useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import QuoteModal from '@/components/QuoteModal';

export default function ${title}Page() {
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#fcfcfc] text-slate-900 font-sans antialiased">
      <Header onOpenQuoteModal={() => setQuoteModalOpen(true)} />

      {/* Page Sub-Header */}
      <section className="pt-32 pb-16 bg-[#062e26] text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-xs font-bold text-[#2cd9b0] uppercase tracking-widest bg-white/10 px-3 py-1 rounded-full border border-white/20">
            Nexus Exports
          </span>
          <h1 className="text-3xl sm:text-5xl font-black mt-4 tracking-tight">
            ${title}
          </h1>
          <p className="mt-4 text-slate-200 text-sm sm:text-base max-w-2xl mx-auto">
            Details and information regarding our ${route} operations will be available here soon.
          </p>
        </div>
      </section>

      <main className="py-32 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="p-12 border border-slate-200 rounded-2xl bg-white shadow-sm">
          <h2 className="text-2xl font-bold text-slate-800 mb-4">${title} Content</h2>
          <p className="text-slate-500">This section is currently under development.</p>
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
`;

  fs.writeFileSync(path.join(dir, 'page.js'), content);
});

console.log('Pages generated successfully!');
