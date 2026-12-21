'use client';

import { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, Phone, Mail, Globe, ChevronDown, Check } from 'lucide-react';

const languages = [
  { code: 'EN', targetCode: 'en', name: 'English', flag: '🇺🇸' },
  { code: 'AR', targetCode: 'ar', name: 'العربية (Arabic)', flag: '🇦🇪' },
  { code: 'FR', targetCode: 'fr', name: 'Français (French)', flag: '🇫🇷' },
  { code: 'DE', targetCode: 'de', name: 'Deutsch (German)', flag: '🇩🇪' },
  { code: 'ES', targetCode: 'es', name: 'Español (Spanish)', flag: '🇪🇸' },
  { code: 'RU', targetCode: 'ru', name: 'Русский (Russian)', flag: '🇷🇺' },
  { code: 'VN', targetCode: 'vi', name: 'Tiếng Việt (Vietnamese)', flag: '🇻🇳' },
  { code: 'ZH', targetCode: 'zh-CN', name: '中文 (Chinese)', flag: '🇨🇳' },
  { code: 'IT', targetCode: 'it', name: 'Italiano (Italian)', flag: '🇮🇹' },
  { code: 'PT', targetCode: 'pt', name: 'Português (Portuguese)', flag: '🇵🇹' },
  { code: 'JA', targetCode: 'ja', name: '日本語 (Japanese)', flag: '🇯🇵' },
  { code: 'KO', targetCode: 'ko', name: '한국어 (Korean)', flag: '🇰🇷' },
  { code: 'TR', targetCode: 'tr', name: 'Türkçe (Turkish)', flag: '🇹🇷' },
];

export default function Header({ onOpenQuoteModal }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isDarkSection, setIsDarkSection] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const [currentLang, setCurrentLang] = useState(languages[0]);
  const pathname = usePathname();

  // Dynamic Theme Detection: checks if current background under sticky header is dark or light
  const handleScrollAndTheme = useCallback(() => {
    const scrollY = window.scrollY;
    setIsScrolled(scrollY > 15);

    // Hero element check on home page
    const heroEl = document.getElementById('hero');
    if (heroEl) {
      const heroRect = heroEl.getBoundingClientRect();
      // If hero bottom is still below 70px, we are on dark hero
      if (heroRect.bottom > 70) {
        setIsDarkSection(true);
        return;
      }
    }

    // Inspect the element currently situated directly beneath the sticky header (y = 70px)
    const element = document.elementFromPoint(window.innerWidth / 2, 70);
    if (element) {
      // Check for explicitly dark containers
      const darkContainer = element.closest('#hero, [data-theme="dark"], .bg-slate-900, .bg-navy-950, .bg-black');
      if (darkContainer) {
        setIsDarkSection(true);
        return;
      }

      // Check computed background color
      try {
        let curr = element;
        let isDark = false;
        while (curr && curr !== document.body && curr !== document.documentElement) {
          const bg = window.getComputedStyle(curr).backgroundColor;
          if (bg && bg !== 'rgba(0, 0, 0, 0)' && bg !== 'transparent') {
            const rgb = bg.match(/\d+/g);
            if (rgb && rgb.length >= 3) {
              const brightness = (parseInt(rgb[0]) * 299 + parseInt(rgb[1]) * 587 + parseInt(rgb[2]) * 114) / 1000;
              isDark = brightness < 130;
              break;
            }
          }
          curr = curr.parentElement;
        }
        setIsDarkSection(isDark);
        return;
      } catch {
        // fallback
      }
    }

    // Default fallback based on scroll position on home page vs inner pages
    if (pathname === '/') {
      setIsDarkSection(scrollY < 480);
    } else {
      setIsDarkSection(scrollY < 120);
    }
  }, [pathname]);

  useEffect(() => {
    handleScrollAndTheme();
    window.addEventListener('scroll', handleScrollAndTheme, { passive: true });
    window.addEventListener('resize', handleScrollAndTheme, { passive: true });

    // Detect if language is already stored in googtrans cookie
    try {
      const match = document.cookie.match(/googtrans=\/[^/]+\/([^;]+)/);
      if (match && match[1]) {
        const target = match[1].toLowerCase();
        const found = languages.find(
          (l) => l.targetCode.toLowerCase() === target || l.code.toLowerCase() === target
        );
        if (found) {
          setCurrentLang(found);
        }
      }
    } catch (err) {
      // ignore
    }

    // Close language menu when clicking outside
    const handleOutsideClick = (e) => {
      if (!e.target.closest('#header-lang-selector')) {
        setLangMenuOpen(false);
      }
    };
    document.addEventListener('click', handleOutsideClick);

    return () => {
      window.removeEventListener('scroll', handleScrollAndTheme);
      window.removeEventListener('resize', handleScrollAndTheme);
      document.removeEventListener('click', handleOutsideClick);
    };
  }, [handleScrollAndTheme]);

  const changeLanguage = (lang) => {
    setCurrentLang(lang);
    setLangMenuOpen(false);

    try {
      if (lang.targetCode === 'en') {
        // Clear cookies for English
        document.cookie = 'googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
        document.cookie = `googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/; domain=${window.location.hostname};`;
        if (window.location.hostname.includes('.')) {
          const rootDomain = window.location.hostname.split('.').slice(-2).join('.');
          document.cookie = `googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/; domain=.${rootDomain};`;
        }
        
        const gtSelect = document.querySelector('.goog-te-combo');
        if (gtSelect) {
          gtSelect.value = '';
          gtSelect.dispatchEvent(new Event('change', { bubbles: true }));
        }
        
        // Force reload to clear Google Translate DOM mutations for English
        window.location.reload();
        return;
      }

      // Set the Google Translate translation cookie for root and subdomains
      const cookieValue = `/en/${lang.targetCode}`;
      document.cookie = `googtrans=${cookieValue}; path=/;`;
      document.cookie = `googtrans=${cookieValue}; path=/; domain=${window.location.hostname};`;
      if (window.location.hostname.includes('.')) {
        const rootDomain = window.location.hostname.split('.').slice(-2).join('.');
        document.cookie = `googtrans=${cookieValue}; path=/; domain=.${rootDomain};`;
      }

      // Force reload to apply cookie
      window.location.reload();
    } catch (err) {
      console.error('Translation error:', err);
    }
  };

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
    { name: 'Products', href: '/products' },
    { name: 'Markets', href: '/markets' },
    { name: 'Process', href: '/process' },
{ name: 'Blog', href: '/blog' },
    { name: 'Contact', href: '/contact' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 font-['Inter',sans-serif]">
      
      {/* 
        1. Top Information Bar:
        - Gmail & Phone at VERY LEFT side
        - GST & Language at VERY RIGHT side
        - Scrolls away cleanly when scrolling down
      */}
      <div 
        className={`transition-all duration-300 ease-in-out overflow-hidden ${
          isScrolled 
            ? 'max-h-0 opacity-0 -translate-y-full pointer-events-none border-b-0' 
            : 'max-h-[42px] opacity-100 translate-y-0 bg-black/40 backdrop-blur-sm border-b border-white/10'
        } hidden md:block text-[12px] text-white/90`}
      >
        <div className="w-full px-6 sm:px-8 lg:px-12 h-[38px] flex justify-between items-center">
          {/* VERY LEFT: Gmail & Phone Number */}
          <div className="flex items-center space-x-7">
            <a href="mailto:info@nexusexports.in" className="flex items-center space-x-1.5 hover:text-[#00A982] transition-colors">
              <Mail className="w-3.5 h-3.5 text-[#00A982]" />
              <span>info@nexusexports.in</span>
            </a>
            <a href="tel:+918003060101" className="flex items-center space-x-1.5 hover:text-[#00A982] transition-colors">
              <Phone className="w-3.5 h-3.5 text-[#00A982]" />
              <span>+91 80030 60101</span>
            </a>
          </div>

          {/* VERY RIGHT: Language Selector & GST Number */}
          <div className="flex items-center space-x-6">
            {/* Language Switcher */}
            <div id="header-lang-selector" className="relative">
              <button
                onClick={() => setLangMenuOpen(!langMenuOpen)}
                className="flex items-center space-x-1.5 text-white/90 hover:text-[#00A982] transition-colors py-0.5 px-2.5 rounded hover:bg-white/10 border border-white/10 text-xs"
                aria-label="Select Language"
              >
                <Globe className="w-3.5 h-3.5 text-[#DDBB3F]" />
                <span className="font-medium">{currentLang.flag} {currentLang.code}</span>
                <ChevronDown className={`w-3 h-3 transition-transform duration-200 ${langMenuOpen ? 'rotate-180' : ''}`} />
              </button>

              {/* Language Dropdown */}
              {langMenuOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-[#071F32] border border-white/15 rounded-xl shadow-2xl py-1.5 z-50 text-xs max-h-80 overflow-y-auto">
                  <div className="px-3 py-1 text-[10px] font-extrabold uppercase tracking-widest text-[#DDBB3F] border-b border-white/10 mb-1 sticky top-0 bg-[#071F32]">
                    Select Language
                  </div>
                  {languages.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => changeLanguage(lang)}
                      className={`w-full text-left px-3 py-2 flex items-center justify-between hover:bg-white/10 transition-colors ${
                        currentLang.code === lang.code ? 'text-[#00A982] font-bold bg-white/5' : 'text-white/80'
                      }`}
                    >
                      <span className="flex items-center space-x-2">
                        <span>{lang.flag}</span>
                        <span>{lang.name}</span>
                      </span>
                      {currentLang.code === lang.code && <Check className="w-3.5 h-3.5 text-[#00A982]" />}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* GST Number */}
            <div className="flex items-center tracking-wide font-medium text-[#DDBB3F] text-xs pl-4 border-l border-white/15">
              GST: 27FEBPA5600A1ZD
            </div>
          </div>
        </div>
      </div>

      {/* 
        2. Main Navigation Header (Sticky):
        - Distinct elevation, border, and frosted background when scrolling down
        - Clear separation between header and body content
      */}
      <div 
        className={`transition-all duration-500 ease-in-out ${
          (isScrolled || pathname.startsWith('/products'))
            ? 'bg-[#06211B]/95 backdrop-blur-md shadow-[0_8px_30px_rgba(0,0,0,0.3)] border-b border-white/10'
            : 'bg-transparent border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[60px] sm:h-[64px] flex items-center justify-between gap-4">
          
          {/* Left: Original Nexus Logo */}
          <Link href="/" className="flex items-center shrink-0 group">
            <div className="relative w-[180px] h-[46px] sm:w-[200px] sm:h-[50px] md:w-[215px] md:h-[52px] transition-all duration-300 group-hover:scale-[1.03]">
              <Image
                src="/images/nexus_logo.png"
                alt="Nexus Exports - Your Trusted Partner in Global Trade"
                fill
                className="object-contain object-left drop-shadow-sm"
                priority
              />
            </div>
          </Link>

          {/* Center/Right-Center: Navigation Menu */}
          <nav className="hidden lg:flex items-center justify-center flex-1 mx-4 space-x-5 xl:space-x-6">
            {navLinks.map((link) => {
              const isActive = pathname === link.href || (link.href === '/' && pathname === '');
              // When scrolled or on products page, background is #06211B (dark), so text must be light.
              // When at top, background is transparent, so text depends on isDarkSection.
              const useLightText = isScrolled || pathname.startsWith('/products') || isDarkSection;

              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`relative py-1 px-1.5 text-[14px] font-medium tracking-wide transition-all duration-300 ease-out hover:-translate-y-1 hover:scale-105 ${
                    useLightText
                      ? isActive
                        ? 'text-[#00A982] font-bold drop-shadow-md'
                        : 'text-white/95 hover:text-white hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.6)]'
                      : isActive
                        ? 'text-[#00A982] font-bold'
                        : 'text-slate-700 hover:text-[#00A982]'
                  } group`}
                >
                  {link.name}
                  {/* Active / hover underline */}
                  <span className={`absolute -bottom-1 left-0 h-[2px] transition-all duration-300 rounded-full bg-[#00A982] ${
                    isActive ? 'w-full opacity-100' : 'w-0 opacity-0 group-hover:w-full group-hover:opacity-100'
                  }`} />
                </Link>
              );
            })}
          </nav>

          {/* Right: Inquiry CTA Button & Mobile Menu */}
          <div className="flex items-center shrink-0 gap-4">
            <div className="hidden lg:flex items-center shrink-0">
              <button
                id="header-inquiry-button"
                onClick={() => onOpenQuoteModal ? onOpenQuoteModal() : window.location.href = '/contact'}
                className="h-[36px] px-4 text-[12px] sm:text-[13px] tracking-wider uppercase font-bold text-white bg-[#00A982] hover:bg-[#00B48A] rounded-full shadow-sm transition-all duration-200 hover:shadow-[0_4px_16px_rgba(0,169,130,0.4)] hover:-translate-y-0.5 active:scale-95 border border-emerald-400/30"
              >
                INQUIRY
              </button>
            </div>

            {/* Mobile / Tablet Menu Toggle */}
            <div className="lg:hidden flex items-center">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className={`p-1.5 rounded-lg border transition-colors ${
                  (isScrolled || pathname.startsWith('/products') || isDarkSection) 
                    ? 'text-white border-white/20 bg-white/10 hover:bg-white/20' 
                    : 'text-slate-800 border-slate-300 bg-slate-100 hover:bg-slate-200'
                }`}
                aria-label="Toggle menu"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white text-slate-900 border-b border-slate-200 px-6 py-5 space-y-3 shadow-2xl max-h-[80vh] overflow-y-auto">
          {navLinks.map((link) => {
            const isActive = pathname === link.href || (link.href === '/' && pathname === '');
            return (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`block py-1.5 text-[15px] font-medium transition-colors ${
                  isActive ? 'text-[#00A982] font-bold' : 'text-slate-700 hover:text-[#00A982]'
                }`}
              >
                {link.name}
              </Link>
            );
          })}
          <div className="pt-3 border-t border-slate-100">
            <button
              id="mobile-inquiry-button"
              onClick={() => {
                setMobileMenuOpen(false);
                if (onOpenQuoteModal) onOpenQuoteModal();
                else window.location.href = '/contact';
              }}
              className="w-full py-3 bg-[#00A982] hover:bg-[#00B48A] text-white font-bold text-xs tracking-wider uppercase rounded-xl flex items-center justify-center transition-all shadow-md"
            >
              INQUIRY
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
