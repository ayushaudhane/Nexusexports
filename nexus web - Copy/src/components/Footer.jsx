'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { ShieldCheck, Mail, Phone, FileText, Linkedin, Instagram } from 'lucide-react';
import Image from 'next/image';

export default function Footer() {
  const [year, setYear] = useState('2026');

  useEffect(() => {
    setYear(new Date().getFullYear().toString());
  }, []);

  return (
    <footer className="bg-slate-50 text-slate-900 pt-14 pb-8 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 pb-10 border-b border-slate-200">
          
          {/* Col 1: Company Profile */}
          <div className="space-y-3">
            <Link href="/" className="inline-block relative w-[210px] h-[60px]">
              <Image 
                src="/images/nexus_logo.png" 
                alt="Nexus Exports - Your Trusted Partner in Global Trade" 
                fill 
                className="object-contain object-left"
              />
            </Link>

            <p className="text-xs font-semibold text-[#00A982] tracking-wide">
              Your Trusted Partner in Global Trade
            </p>

            <p className="text-xs text-slate-600 leading-relaxed">
              Premier Indian exporter supplying Basmati Rice, Pulses, and Spices to global importers worldwide.
            </p>

            {/* Social Media Links */}
            <div className="pt-3">
              <span className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400 block mb-2">
                Connect With Us
              </span>
              <div className="flex flex-wrap items-center gap-2">
                <a
                  href="https://www.linkedin.com/company/nexus-exportss/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Nexus Exports on LinkedIn"
                  className="px-3 py-1.5 rounded-lg bg-[#0077B5] hover:bg-[#005E93] text-white font-bold text-xs flex items-center space-x-1.5 shadow-sm transition-all hover:scale-105"
                >
                  <Linkedin className="w-3.5 h-3.5 fill-white" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href="https://www.instagram.com/nexusexports_?igsh=aHRjZWcyYWFwbW8x"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Nexus Exports on Instagram"
                  className="px-3 py-1.5 rounded-lg bg-gradient-to-r from-[#833AB4] via-[#FD1D1D] to-[#F77737] text-white font-bold text-xs flex items-center space-x-1.5 shadow-sm transition-all hover:scale-105"
                >
                  <Instagram className="w-3.5 h-3.5" />
                  <span>Instagram</span>
                </a>
              </div>
            </div>
          </div>

          {/* Col 2: Products */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 mb-3">
              Export Products
            </h4>
            <ul className="space-y-2 text-xs text-slate-600">
              <li><a href="/products/rice" className="hover:text-[#059669] transition-colors">Rice (Basmati & Non-Basmati)</a></li>
              <li><a href="/products/pulses" className="hover:text-[#059669] transition-colors">Pulses (Toor & Chana Dal)</a></li>
              <li><a href="/products/spices" className="hover:text-[#059669] transition-colors">Spices (Turmeric, Chilli, Cumin)</a></li>
            </ul>
          </div>

          {/* Col 3: Links */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 mb-3">
              Quick Links
            </h4>
            <ul className="space-y-2 text-xs text-slate-600">
              <li><Link href="/" className="hover:text-[#059669] transition-colors">Home</Link></li>
              <li><Link href="/about" className="hover:text-[#059669] transition-colors">About Us</Link></li>
              <li><Link href="/products" className="hover:text-[#059669] transition-colors">Products</Link></li>
              <li><Link href="/markets" className="hover:text-[#059669] transition-colors">Global Markets</Link></li>
              <li><Link href="/process" className="hover:text-[#059669] transition-colors">Export Process</Link></li>
              <li><Link href="/contact" className="hover:text-[#059669] transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          {/* Col 4: Direct Export Desk */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 mb-3">
              Direct Contact
            </h4>
            <div className="space-y-2 text-xs text-slate-600 bg-white p-3.5 rounded-lg border border-slate-200">
              <div className="flex items-center space-x-2">
                <Mail className="w-3.5 h-3.5 text-[#059669] shrink-0" />
                <a href="mailto:info@nexusexports.in" className="hover:text-[#059669] font-medium truncate">
                  info@nexusexports.in
                </a>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="w-3.5 h-3.5 text-[#059669] shrink-0" />
                <a href="tel:+918003060101" className="hover:text-[#059669] font-medium">
                  +91 8003060101
                </a>
              </div>
              <div className="flex items-center space-x-2 text-slate-700 pt-1 border-t border-slate-100">
                <FileText className="w-3.5 h-3.5 text-[#059669] shrink-0" />
                <span className="font-semibold text-[11px]">GST: 27FEBPA5600A1ZD</span>
              </div>
            </div>
          </div>

        </div>

        {/* Copyright notice & Social Links */}
        <div className="pt-6 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-500">
          <p suppressHydrationWarning>© {year} Nexus International Exports. All Rights Reserved.</p>
          <div className="flex items-center space-x-3 font-bold text-xs">
            <a
              href="https://www.linkedin.com/company/nexus-exportss/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1 rounded-md bg-[#0077B5]/10 text-[#0077B5] hover:bg-[#0077B5] hover:text-white transition-all flex items-center space-x-1.5"
            >
              <Linkedin className="w-3.5 h-3.5" />
              <span>LinkedIn Page</span>
            </a>
            <a
              href="https://www.instagram.com/nexusexports_?igsh=aHRjZWcyYWFwbW8x"
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1 rounded-md bg-pink-50 text-[#E4405F] hover:bg-gradient-to-r hover:from-[#833AB4] hover:to-[#F77737] hover:text-white transition-all flex items-center space-x-1.5"
            >
              <Instagram className="w-3.5 h-3.5" />
              <span>Instagram Page</span>
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
}
