'use client';

import { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck } from 'lucide-react';

export default function HeroSection() {
  const videoRef = useRef(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().catch(() => {
        // Handled silently if browser delays autoplay
      });
    }
  }, []);

  return (
    <section
      id="hero"
      className="relative w-full h-[100vh] min-h-[660px] flex items-center justify-center overflow-hidden font-['Inter',sans-serif] bg-[#041422]"
    >
      {/* Background Cover Video (Exact first-frame poster for seamless instant playback) */}
      <div className="absolute inset-0 z-0 overflow-hidden bg-[#041422]">
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          poster="/images/hero-video-poster.jpg?v=pingpong2"
          className="absolute inset-0 w-full h-full object-cover object-center scale-[1.02]"
        >
          <source src="/videos/hero-cover.mp4?v=pingpong2" type="video/mp4" />
        </video>
        
        {/* Extra bright & transparent overlay so lush video shines through vibrantly */}
        <div 
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(180deg, rgba(0, 0, 0, 0.16) 0%, rgba(0, 0, 0, 0.02) 50%, rgba(0, 0, 0, 0.22) 100%)'
          }}
        />
      </div>

      {/* Hero Content Container */}
      <div className="relative z-10 w-full max-w-[860px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center justify-center text-center mt-[70px] sm:mt-[90px]">
        
        {/* Main Hero Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-[40px] sm:text-[54px] md:text-[64px] font-[800] text-[#00A982] leading-[1.08] tracking-tight"
        >
          Your Trusted Partner in<br />
          Global Trade
        </motion.h1>

        {/* Subtitle Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="mt-6 text-[18px] sm:text-[22px] md:text-[24px] text-white font-semibold tracking-wider"
        >
          Rice <span className="text-[#00A982] mx-2 font-light">|</span> Pulses <span className="text-[#00A982] mx-2 font-light">|</span> Spices
        </motion.p>

        {/* Certifications Trust Badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-9 flex flex-wrap items-center justify-center gap-3.5 sm:gap-5 text-[13px] sm:text-[14px] font-semibold text-white/95"
        >
          <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/15 shadow-sm transition-all duration-300 hover:bg-white/15 cursor-default">
            <ShieldCheck className="w-4 h-4 text-[#00A982]" />
            <span>IEC Licence <span className="font-semibold text-white">FEBPA5600A</span></span>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/15 shadow-sm transition-all duration-300 hover:bg-white/15 cursor-default">
            <ShieldCheck className="w-4 h-4 text-[#00A982]" />
            <span>GST Registered <span className="font-semibold text-white">27FEBPA5600A1ZD</span></span>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
