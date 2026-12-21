'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import QuoteModal from '@/components/QuoteModal';
import { Calendar, Clock, User, ArrowLeft, ShieldCheck, Tag, Share2, Award, Building2, ArrowRight, Mail, PackageSearch } from 'lucide-react';
import { motion } from 'framer-motion';
import { exportCategories } from '@/data/exportData';

export default function ArticleClientWrapper({ post, relatedPosts }) {
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);

  const relatedCategories = exportCategories.filter(
    (cat) => cat.name.toLowerCase() === post.category.toLowerCase()
  );
  const renderFormattedContent = (content) => {
    const paragraphs = content.trim().split('\n\n');

    return paragraphs.map((block, i) => {
      // H3 Headers
      if (block.startsWith('### ')) {
        return (
          <h2 key={i} className="text-2xl sm:text-3xl font-black text-slate-900 mt-10 mb-4 tracking-tight border-b border-slate-200 pb-3">
            {block.replace('### ', '')}
          </h2>
        );
      }
      // H4 Sub-headers
      if (block.startsWith('#### ')) {
        return (
          <h3 key={i} className="text-xl font-extrabold text-[#059669] mt-6 mb-3">
            {block.replace('#### ', '')}
          </h3>
        );
      }
      // Horizontal Rule
      if (block.trim() === '---') {
        return <hr key={i} className="my-8 border-slate-200" />;
      }
      // Bullet points
      if (block.includes('\n- ')) {
        const lines = block.split('\n');
        const headerText = lines[0].startsWith('- ') ? null : lines[0];
        const bullets = lines.filter(l => l.startsWith('- ')).map(l => l.replace('- ', ''));

        return (
          <div key={i} className="my-4">
            {headerText && <p className="font-bold text-slate-900 mb-2">{headerText}</p>}
            <ul className="space-y-2 text-slate-700 font-medium pl-2">
              {bullets.map((item, bIdx) => (
                <li key={bIdx} className="flex items-start space-x-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#059669] mt-2 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        );
      }
      // Spec Tables
      if (block.includes('|')) {
        const rows = block.split('\n').filter(r => !r.includes(':---') && r.includes('|'));
        if (rows.length > 0) {
          const headers = rows[0].split('|').map(c => c.trim()).filter(Boolean);
          const bodyRows = rows.slice(1).map(r => r.split('|').map(c => c.trim()).filter(Boolean));

          return (
            <div key={i} className="my-8 overflow-x-auto rounded-2xl border border-slate-200 shadow-sm bg-white">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="bg-[#062e26] text-white font-bold">
                    {headers.map((h, hIdx) => (
                      <th key={hIdx} className="p-3.5 border-b border-emerald-800">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {bodyRows.map((row, rIdx) => (
                    <tr key={rIdx} className={rIdx % 2 === 0 ? 'bg-slate-50' : 'bg-white'}>
                      {row.map((cell, cIdx) => (
                        <td key={cIdx} className="p-3.5 border-b border-slate-100 font-medium text-slate-800">{cell}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          );
        }
      }

      // Regular Paragraphs
      return (
        <p key={i} className="text-slate-700 text-base sm:text-lg leading-relaxed my-4 font-normal">
          {block}
        </p>
      );
    });
  };

  return (
    <>
      <Header onOpenQuoteModal={() => setQuoteModalOpen(true)} />

      {/* Article Header */}
      <section className="pt-32 pb-16 bg-[#062e26] text-white border-b border-white/10 relative">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href="/blog"
            className="inline-flex items-center text-xs font-bold text-[#2cd9b0] hover:underline mb-6"
          >
            <ArrowLeft className="w-4 h-4 mr-1" />
            <span>Back to B2B Trade Blog</span>
          </Link>

          <span className="text-xs font-bold uppercase tracking-widest bg-emerald-500/20 text-[#2cd9b0] px-3.5 py-1 rounded-full border border-emerald-500/30 inline-block mb-4">
            {post.category}
          </span>

          <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight text-white">
            {post.title}
          </h1>

          <div className="mt-6 flex flex-wrap items-center gap-6 text-xs text-slate-300 font-medium border-t border-white/10 pt-6">
            <span className="flex items-center"><User className="w-4 h-4 mr-1.5 text-[#2cd9b0]" />{post.author}</span>
            <span className="flex items-center"><Calendar className="w-4 h-4 mr-1.5 text-[#2cd9b0]" />Published: {post.publishDate}</span>
            <span className="flex items-center"><Clock className="w-4 h-4 mr-1.5 text-[#2cd9b0]" />{post.readTime}</span>
          </div>
        </div>
      </section>

      {/* Article Main Layout */}
      <main className="py-16 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Featured Image */}
        <div className="relative aspect-[16/9] w-full rounded-3xl overflow-hidden shadow-2xl border border-slate-200 mb-12 bg-slate-100">
          <Image
            src={post.image}
            alt={post.title}
            fill
            className="object-cover"
            priority
          />
        </div>

        {/* Article Summary Box */}
        <div className="bg-emerald-50/80 border border-emerald-200/80 rounded-2xl p-6 mb-10 text-slate-800">
          <h3 className="text-xs font-extrabold text-[#059669] uppercase tracking-wider mb-2 flex items-center">
            <ShieldCheck className="w-4 h-4 mr-1.5" />
            Key Executive Takeaway
          </h3>
          <p className="text-sm font-semibold leading-relaxed">
            {post.summary}
          </p>
        </div>

        {/* Formatted Body Content */}
        <article className="prose max-w-none text-slate-800">
          {renderFormattedContent(post.content)}
        </article>

        {/* Keyword Tags */}
        <div className="mt-12 pt-6 border-t border-slate-200 flex flex-wrap items-center gap-2">
          <Tag className="w-4 h-4 text-[#059669] mr-1" />
          <span className="text-xs font-bold text-slate-500">Related SEO Keywords:</span>
          {post.keywords.map((kw) => (
            <span
              key={kw}
              className="text-xs font-bold bg-slate-100 text-slate-700 px-3 py-1 rounded-full border border-slate-200"
            >
              {kw}
            </span>
          ))}
        </div>

        {/* Founder / Author Bio Card */}
        <div className="mt-14 bg-[#09283F] text-white rounded-3xl p-8 shadow-xl border border-white/10 flex flex-col sm:flex-row items-center gap-6">
          <div className="relative w-24 h-24 rounded-full overflow-hidden border-2 border-[#00A982] shrink-0">
            <Image
              src="/images/founder.jpg"
              alt="Dhyandeep Sanjay Kumar Aglawe"
              fill
              className="object-cover"
            />
          </div>
          <div>
            <span className="text-[11px] font-bold text-[#DDBB3F] uppercase tracking-widest">ABOUT THE AUTHOR</span>
            <h3 className="text-xl font-extrabold text-white mt-1">{post.author}</h3>
            <p className="text-[#00A982] text-xs font-bold">{post.authorRole}</p>
            <p className="text-xs text-slate-300 mt-2 leading-relaxed">
              Founder of Nexus International Exports, committed to connecting quality Indian commodities with global B2B buyers through total transparency and APEDA/FSSAI compliance.
            </p>
          </div>
        </div>

        {/* Request Bulk Quote CTA */}
        <div className="mt-14 bg-gradient-to-r from-[#059669] to-[#047857] text-white rounded-3xl p-8 sm:p-10 text-center shadow-2xl relative overflow-hidden">
          <h3 className="text-2xl sm:text-3xl font-black">Looking for Commercial Shipments?</h3>
          <p className="text-slate-100 text-sm mt-2 max-w-xl mx-auto font-medium">
            Contact Nexus International Exports for direct container pricing, custom packaging specs, and official pre-shipment inspection certificates.
          </p>
          <button
            onClick={() => setQuoteModalOpen(true)}
            className="mt-6 px-8 py-3.5 bg-white text-[#059669] font-extrabold text-sm rounded-full shadow-lg hover:bg-slate-100 transition-all hover:scale-105"
          >
            Inquire Bulk Container Price →
          </button>
        </div>

        {/* Semantic Internal Linking to Products (SEO Bridge) */}
        {relatedCategories.length > 0 && (
          <section className="mt-20 pt-12 border-t border-slate-200">
            <div className="flex items-center gap-3 mb-8">
              <PackageSearch className="w-8 h-8 text-[#059669]" />
              <h3 className="text-2xl font-black text-slate-900">Explore {post.category} Products</h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {relatedCategories.map((cat) => (
                <Link
                  key={cat.id}
                  href={`/products/${cat.id}`}
                  className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-xl hover:border-[#059669] transition-all group flex items-center p-4 gap-4"
                >
                  <div className="relative w-20 h-20 rounded-xl overflow-hidden shrink-0 bg-slate-100">
                    <Image src={cat.image} alt={cat.name} fill className="object-cover group-hover:scale-110 transition-transform duration-500" />
                  </div>
                  <div>
                    <h4 className="font-black text-lg text-slate-900 group-hover:text-[#059669] transition-colors">{cat.name} Exports</h4>
                    <p className="text-xs text-slate-500 line-clamp-2 mt-1">{cat.tagline}</p>
                    <span className="text-[10px] font-bold text-[#059669] mt-2 inline-block bg-emerald-50 px-2 py-0.5 rounded">View Specifications →</span>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Related Articles Grid */}
        <section className="mt-20 pt-12 border-t border-slate-200">
          <h3 className="text-2xl font-black text-slate-900 mb-8">Related B2B Trade Guides</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedPosts.map((rPost) => (
              <div
                key={rPost.slug}
                className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md hover:border-[#059669] transition-all flex flex-col justify-between group"
              >
                <div>
                  <div className="relative aspect-[16/10] w-full bg-slate-100">
                    <Image
                      src={rPost.image}
                      alt={rPost.title}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="p-4">
                    <span className="text-[10px] font-bold text-[#059669] bg-emerald-50 px-2 py-0.5 rounded">
                      {rPost.category}
                    </span>
                    <h4 className="font-extrabold text-sm text-slate-900 mt-2 line-clamp-2 group-hover:text-[#059669] transition-colors">
                      <Link href={`/blog/${rPost.slug}`}>{rPost.title}</Link>
                    </h4>
                  </div>
                </div>
                <div className="p-4 pt-0">
                  <Link
                    href={`/blog/${rPost.slug}`}
                    className="inline-flex items-center text-xs font-bold text-[#059669]"
                  >
                    <span>Read Guide</span>
                    <ArrowRight className="w-3 h-3 ml-1" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      <Footer />

      <QuoteModal
        isOpen={quoteModalOpen}
        onClose={() => setQuoteModalOpen(false)}
      />
    </>
  );
}
