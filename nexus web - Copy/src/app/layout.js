import './globals.css';
import Script from 'next/script';
import { GoogleAnalytics } from '@next/third-parties/google';
import FloatingContactButtons from '@/components/FloatingContactButtons';

export const metadata = {
  metadataBase: new URL('https://www.nexusexports.in'),
  title: 'Nexus Exports | Your Trusted Partner in Global Trade',
  description: 'Nexus Exports is a premier Indian B2B export house and your trusted partner in global trade. Supplying premium Basmati Rice, Spices, and Pulses globally. APEDA, FSSAI & ISO certified.',
  keywords: 'Nexus Exports, nexus exports, Indian exporters, wholesale exporters from India, Basmati rice exporter, bulk spices exporter India, pulses B2B, Indian agricultural export company, your trusted partner in global trade',
  icons: {
    icon: '/favicon.png',
    shortcut: '/favicon.png',
    apple: '/favicon.png',
  },
  openGraph: {
    title: 'Nexus Exports | Your Trusted Partner in Global Trade',
    description: 'Nexus Exports is your trusted partner in global trade, supplying premium Indian agricultural products globally with full regulatory compliance.',
    url: 'https://www.nexusexports.in',
    siteName: 'Nexus Exports',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Nexus Exports | Your Trusted Partner in Global Trade',
    description: 'Nexus Exports is your trusted partner in global trade, supplying premium Indian agricultural products globally.',
  }
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="icon" href="/favicon.png" type="image/png" sizes="any" />
        <link rel="shortcut icon" href="/favicon.png" type="image/png" />
        <link rel="apple-touch-icon" href="/favicon.png" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
        <Script
          id="schema-org"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Organization',
              name: 'Nexus Exports',
              url: 'https://www.nexusexports.in',
              logo: 'https://www.nexusexports.in/icon.png',
              description: 'Nexus Exports is a premier Indian B2B export house and your trusted partner in global trade, supplying premium agricultural products globally with full regulatory compliance.',
              address: {
                '@type': 'PostalAddress',
                streetAddress: 'Datta Mandir Ward, Warora',
                addressLocality: 'Chandrapur',
                addressRegion: 'Maharashtra',
                postalCode: '442907',
                addressCountry: 'IN'
              },
              contactPoint: {
                '@type': 'ContactPoint',
                telephone: '+91-80030-60101',
                contactType: 'customer service',
                email: 'info@nexusexports.in',
                availableLanguage: ['English', 'Hindi']
              }
            })
          }}
        />
      </head>
      <body suppressHydrationWarning className="font-sans bg-white dark:bg-navy-950 text-slate-900 dark:text-slate-100 antialiased selection:bg-emerald-500 selection:text-white">
        {/* Google Translate Hidden Mount Point */}
        <div id="google_translate_element" style={{ position: 'absolute', top: '-9999px', left: '-9999px', opacity: 0, pointerEvents: 'none' }} />
        
        {/* Global Google Translate Initialization */}
        <Script
          id="google-translate-init"
          strategy="lazyOnload"
          dangerouslySetInnerHTML={{
            __html: `
              window.googleTranslateElementInit = function() {
                if (window.google && window.google.translate) {
                  new window.google.translate.TranslateElement({
                    pageLanguage: 'en',
                    includedLanguages: 'en,ar,fr,de,es,ru,vi,zh-CN,it,pt,ja,ko,tr',
                    autoDisplay: false,
                    layout: window.google.translate.TranslateElement.InlineLayout.SIMPLE
                  }, 'google_translate_element');
                }
              };
            `,
          }}
        />
        <Script
          id="google-translate-script"
          strategy="lazyOnload"
          src="https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit"
        />

        {children}
        <FloatingContactButtons />
      </body>
      <GoogleAnalytics gaId="G-T4J0HPHC8Q" />
    </html>
  );
}
