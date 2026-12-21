'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import QuoteModal from '@/components/QuoteModal';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Calendar, Clock, User, ArrowRight, BookOpen, ChevronDown, CheckCircle2, ShieldCheck, Tag } from 'lucide-react';
import { blogPosts, blogCategories } from '@/data/blogData';

export default function BlogHubPage() {
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [openFaq, setOpenFaq] = useState(null);

  // Filter posts based on Category and Search Query
  const filteredPosts = blogPosts.filter((post) => {
    const matchesCategory = activeCategory === 'All' || post.category === activeCategory;
    const q = searchQuery.toLowerCase().trim();
    const matchesSearch =
      !q ||
      post.title.toLowerCase().includes(q) ||
      post.summary.toLowerCase().includes(q) ||
      post.keywords.some((k) => k.toLowerCase().includes(q));

    return matchesCategory && matchesSearch;
  });

  const leadPost = blogPosts[0];

  const faqs = [
    {
      q: "Who are the leading exporters of pulses from India?",
      a: "Nexus International Exports is a premier Indian exporter specializing in machine-cleaned, 99.5% pure Toor Dal, Chana Dal, Moong Dal, Masoor Dal, and Kabuli Chickpeas exported in 20ft FCL container loads."
    },
    {
      q: "What varieties of rice can be imported from Indian exporters?",
      a: "Indian exporters supply 1121 Steam Basmati, 1121 Golden Sella, Traditional Basmati, and Non-Basmati IR64 Raw & Parboiled rice with guaranteed grain length and moisture levels."
    },
    {
      q: "How can international buyers verify the quality of Indian spices?",
      a: "Quality is verified through standard grade parameters (Curcumin % in Turmeric, ASTA color in Chilli, Essential oils in Cumin) and pre-shipment inspections (PSI) conducted upon buyer request."
    },
    {
      q: "What packaging and container shipment options are available?",
      a: "We offer customized bulk export packaging including 25kg, 50kg, and bulk PP, BOPP, and multi-wall paper bags loaded in 20ft and 40ft Full Container Loads (FCL)."
    }
  ];

  // Schema.org JSON-LD structured data
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    'name': 'Nexus International Exports B2B Trade & Sourcing Insights',
    'description': 'Insights and guides on exporters of pulses, rice, and spices in India.',
    'url': 'https://www.nexusexports.in/blog',
    'publisher': {
      '@type': 'Organization',
      'name': 'Nexus International Exports',
      'logo': 'https://www.nexusexports.in/icon.png'
    },
    'blogPost': blogPosts.map((post) => ({
      '@type': 'BlogPosting',
      'headline': post.title,
      'description': post.summary,
      'datePublished': post.publishDate,
      'author': {
        '@type': 'Person',
        'name': post.author
      },
      'url': `https://www.nexusexports.in/blog/${post.slug}`
    }))
  };

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    'mainEntity': faqs.map((faq) => ({
      '@type': 'Question',
      'name': faq.q,
      'acceptedAnswer': {
        '@type': 'Answer',
        'text': faq.a
      }
    }))
  };

  return (
    <div className="min-h-screen bg-[#f1f5f9] text-slate-900 font-sans antialiased">
      {/* Inject JSON-LD Schemas */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <Header onOpenQuoteModal={() => setQuoteModalOpen(true)} />

      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-[#062e26] text-white border-b border-white/10 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#2cd9b0]/10 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <span className="text-xs font-bold text-[#2cd9b0] uppercase tracking-widest bg-white/10 px-4 py-1.5 rounded-full border border-white/20 inline-block mb-4">
            B2B Trade & Procurement Hub
          </span>
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-black tracking-tight leading-tight max-w-4xl mx-auto">
            Insights for Exporters & Importers of <span className="text-[#2cd9b0]">Pulses, Rice, Spices & Produce</span>
          </h1>
          <p className="mt-4 text-slate-200 text-base sm:text-lg max-w-2xl mx-auto font-medium">
            Official market analysis, specifications, and regulatory guides from Nexus International Exports, Warora, India.
          </p>

          {/* Search Bar */}
          <div className="mt-8 max-w-xl mx-auto relative">
            <div className="relative flex items-center">
              <Search className="w-5 h-5 text-slate-400 absolute left-4 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search keywords: exporters of pulses, 1121 Basmati, spices, Toor Dal..."
                className="w-full pl-12 pr-4 py-4 rounded-2xl bg-white text-slate-900 placeholder-slate-400 text-sm font-medium shadow-2xl focus:outline-none focus:ring-2 focus:ring-[#2cd9b0]"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-4 text-xs font-bold text-slate-400 hover:text-slate-700 bg-slate-100 px-2 py-1 rounded"
                >
                  Clear
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Category Tabs */}
      <nav className="bg-white border-b border-slate-200 sticky top-20 z-20 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between overflow-x-auto no-scrollbar gap-2">
          <div className="flex items-center space-x-2">
            {blogCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                  activeCategory === cat
                    ? 'bg-[#059669] text-white shadow-md shadow-[#059669]/20'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
          <span className="text-xs font-semibold text-slate-400 shrink-0 hidden md:block">
            Showing {filteredPosts.length} Articles
          </span>
        </div>
      </nav>

      <main className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Featured Lead Post (only shown when no active search) */}
        {!searchQuery && activeCategory === 'All' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-16 bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-xl grid grid-cols-1 lg:grid-cols-12 gap-0 group hover:border-[#059669]/40 transition-all"
          >
            <div className="lg:col-span-7 relative min-h-[320px] lg:min-h-[420px] bg-slate-100">
              <Image
                src={leadPost.image}
                alt={leadPost.title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <span className="absolute top-4 left-4 bg-[#059669] text-white text-xs font-extrabold px-3 py-1.5 rounded-lg uppercase tracking-wider">
                Featured Guide
              </span>
            </div>
            <div className="lg:col-span-5 p-8 sm:p-10 flex flex-col justify-between">
              <div>
                <div className="flex items-center space-x-4 text-xs font-semibold text-slate-500 mb-3">
                  <span className="flex items-center"><Calendar className="w-3.5 h-3.5 mr-1 text-[#059669]" />{leadPost.publishDate}</span>
                  <span className="flex items-center"><Clock className="w-3.5 h-3.5 mr-1 text-[#059669]" />{leadPost.readTime}</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-black text-slate-900 leading-tight group-hover:text-[#059669] transition-colors">
                  <Link href={`/blog/${leadPost.slug}`}>{leadPost.title}</Link>
                </h2>
                <p className="mt-4 text-slate-600 text-sm leading-relaxed">
                  {leadPost.summary}
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-100 flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <User className="w-4 h-4 text-[#059669]" />
                  <span className="text-xs font-bold text-slate-700">{leadPost.author}</span>
                </div>
                <Link
                  href={`/blog/${leadPost.slug}`}
                  className="inline-flex items-center text-xs font-extrabold text-[#059669] hover:text-[#047857] group-hover:translate-x-1 transition-transform"
                >
                  <span>Read Full Article</span>
                  <ArrowRight className="w-4 h-4 ml-1" />
                </Link>
              </div>
            </div>
          </motion.div>
        )}

        {/* Article Grid */}
        {filteredPosts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPosts.map((post, idx) => (
              <motion.article
                key={post.slug}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05 }}
                className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-md hover:shadow-xl hover:border-[#059669]/40 transition-all flex flex-col justify-between group"
              >
                <div>
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute top-3 left-3 bg-slate-900/80 backdrop-blur-md text-white text-[11px] font-bold px-2.5 py-1 rounded-md">
                      {post.category}
                    </span>
                  </div>

                  <div className="p-6">
                    <div className="flex items-center space-x-3 text-[11px] font-semibold text-slate-500 mb-2">
                      <span className="flex items-center"><Calendar className="w-3 h-3 mr-1 text-[#059669]" />{post.publishDate}</span>
                      <span>•</span>
                      <span className="flex items-center"><Clock className="w-3 h-3 mr-1 text-[#059669]" />{post.readTime}</span>
                    </div>

                    <h3 className="font-extrabold text-lg text-slate-900 group-hover:text-[#059669] transition-colors leading-snug line-clamp-2">
                      <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                    </h3>

                    <p className="text-xs text-slate-600 mt-3 line-clamp-3 leading-relaxed">
                      {post.excerpt}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {post.keywords.slice(0, 3).map((kw) => (
                        <span key={kw} className="text-[10px] font-semibold bg-emerald-50 text-[#059669] px-2 py-0.5 rounded border border-emerald-100">
                          #{kw}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="p-6 pt-0 border-t border-slate-100 flex items-center justify-between mt-4">
                  <span className="text-[11px] font-semibold text-slate-500">By {post.author.split(' ')[0]}</span>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="inline-flex items-center text-xs font-bold text-[#059669] hover:underline"
                  >
                    <span>Read Article</span>
                    <ArrowRight className="w-3.5 h-3.5 ml-1" />
                  </Link>
                </div>
              </motion.article>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-3xl border border-slate-200 p-8">
            <BookOpen className="w-12 h-12 text-slate-300 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-slate-800">No articles found</h3>
            <p className="text-slate-500 text-sm mt-2">Try clearing your search query or selecting a different category.</p>
            <button
              onClick={() => { setSearchQuery(''); setActiveCategory('All'); }}
              className="mt-4 px-5 py-2 bg-[#059669] text-white font-bold text-xs rounded-xl"
            >
              Reset Filters
            </button>
          </div>
        )}

        {/* Google SEO PAA FAQ Accordion Section */}
        <section className="mt-24 bg-white border border-slate-200 rounded-3xl p-8 sm:p-12 shadow-lg">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <span className="text-xs font-bold text-[#059669] uppercase tracking-widest bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
              Frequently Asked Questions
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 mt-3">
              Direct Insights for Global Commodity Buyers
            </h2>
          </div>

          <div className="max-w-4xl mx-auto space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="border border-slate-200 rounded-2xl overflow-hidden bg-slate-50/50 transition-all"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="w-full text-left p-5 flex items-center justify-between font-extrabold text-sm sm:text-base text-slate-900 hover:text-[#059669]"
                >
                  <span>{faq.q}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#059669] transition-transform duration-300 ${
                      openFaq === index ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                <AnimatePresence>
                  {openFaq === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="px-5 pb-5 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-200/60 pt-3"
                    >
                      {faq.a}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </section>

        {/* Bottom CTA Banner */}
        <div className="mt-20 bg-[#062e26] text-white rounded-3xl p-10 text-center relative overflow-hidden shadow-2xl">
          <div className="relative z-10 max-w-2xl mx-auto">
            <ShieldCheck className="w-12 h-12 text-[#2cd9b0] mx-auto mb-4" />
            <h3 className="text-2xl sm:text-3xl font-black tracking-tight">Need Bulk Commercial Exports from India?</h3>
            <p className="text-slate-300 text-sm mt-2">
              Get direct mill prices, custom packaging options, and guaranteed export quality specifications.
            </p>
            <button
              onClick={() => setQuoteModalOpen(true)}
              className="mt-6 px-8 py-3.5 rounded-full bg-[#059669] hover:bg-[#047857] text-white font-bold text-sm shadow-xl transition-all hover:scale-105"
            >
              Request Quote Now →
            </button>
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
