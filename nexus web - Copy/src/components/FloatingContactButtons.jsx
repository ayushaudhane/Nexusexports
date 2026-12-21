'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, X } from 'lucide-react';

// Official Google Gmail SVG Icon
function GmailIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 48 48">
      <path fill="#4285F4" d="M45 16.2V38c0 2.2-1.8 4-4 4H33V25.2l12-9z"/>
      <path fill="#34A853" d="M15 42H7c-2.2 0-4-1.8-4-4V16.2l12 9V42z"/>
      <path fill="#EA4335" d="M33 10.2V25.2L24 32l-9-6.8V10.2L24 17l9-6.8z"/>
      <path fill="#FBBC05" d="M41 6h-8l-9 6.8L15 6H7C4.8 6 3 7.8 3 10v6.2l21 15.8l21-15.8V10c0-2.2-1.8-4-4-4z"/>
      <path fill="#C5221F" d="M33 10.2L24 17L15 10.2V6h18v4.2z"/>
    </svg>
  );
}

// WhatsApp SVG Icon
function WhatsAppIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

export default function FloatingContactButtons() {
  const [whatsAppHovered, setWhatsAppHovered] = useState(false);
  const [gmailHovered, setGmailHovered]       = useState(false);

  const WHATSAPP_NUMBER = '918003060101';
  const GMAIL_ADDRESS   = 'info@nexusexports.in';
  const GMAIL_SUBJECT   = encodeURIComponent('Export Inquiry — Nexus International Exports');
  const GMAIL_BODY      = encodeURIComponent('Hello,\n\nI am interested in your export products. Please share details.\n\nCompany:\nProduct Required:\nQuantity:\nDestination Port:\n');

  const whatsAppLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Hello Nexus Exports! I am interested in your products.')}`;
  const gmailLink    = `https://mail.google.com/mail/?view=cm&to=${GMAIL_ADDRESS}&su=${GMAIL_SUBJECT}&body=${GMAIL_BODY}`;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-4">

      {/* ── Gmail Button (top) ────────────── */}
      <div className="relative flex items-center">
        {/* Tooltip label */}
        <AnimatePresence>
          {gmailHovered && (
            <motion.div
              initial={{ opacity: 0, x: 10, scale: 0.9 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 10, scale: 0.9 }}
              transition={{ duration: 0.18 }}
              className="absolute right-16 bg-slate-900 text-white text-xs font-semibold px-3 py-1.5 rounded-lg whitespace-nowrap shadow-xl border border-slate-700 flex items-center space-x-2"
            >
              <Mail className="w-3.5 h-3.5 text-red-400" />
              <span>Send Email Inquiry</span>
              <span className="absolute right-[-6px] top-1/2 -translate-y-1/2 border-4 border-transparent border-l-slate-900" />
            </motion.div>
          )}
        </AnimatePresence>

        <motion.a
          href={gmailLink}
          target="_blank"
          rel="noopener noreferrer"
          onMouseEnter={() => setGmailHovered(true)}
          onMouseLeave={() => setGmailHovered(false)}
          aria-label="Send Email on Gmail"
          whileHover={{ scale: 1.12 }}
          whileTap={{ scale: 0.95 }}
          className="w-14 h-14 rounded-full bg-white border border-slate-200 flex items-center justify-center shadow-xl transition-shadow duration-300"
          style={{
            boxShadow: gmailHovered
              ? '0 0 0 4px rgba(234,67,53,0.25), 0 8px 25px rgba(234,67,53,0.4)'
              : '0 4px 20px rgba(0,0,0,0.15)',
          }}
        >
          <GmailIcon className="w-7 h-7" />
        </motion.a>
      </div>

      {/* ── WhatsApp Button (bottom) ──────── */}
      <div className="relative flex items-center">
        {/* Tooltip label */}
        <AnimatePresence>
          {whatsAppHovered && (
            <motion.div
              initial={{ opacity: 0, x: 10, scale: 0.9 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 10, scale: 0.9 }}
              transition={{ duration: 0.18 }}
              className="absolute right-16 bg-slate-900 text-white text-xs font-semibold px-3 py-1.5 rounded-lg whitespace-nowrap shadow-xl border border-slate-700 flex items-center space-x-2"
            >
              <WhatsAppIcon className="w-3.5 h-3.5 text-green-400" />
              <span>Chat on WhatsApp</span>
              <span className="absolute right-[-6px] top-1/2 -translate-y-1/2 border-4 border-transparent border-l-slate-900" />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Ping ring animation */}
        <span className="absolute inset-0 rounded-full bg-green-400/25 animate-ping" />

        <motion.a
          href={whatsAppLink}
          target="_blank"
          rel="noopener noreferrer"
          onMouseEnter={() => setWhatsAppHovered(true)}
          onMouseLeave={() => setWhatsAppHovered(false)}
          aria-label="Chat on WhatsApp"
          whileHover={{ scale: 1.12 }}
          whileTap={{ scale: 0.95 }}
          className="relative w-14 h-14 rounded-full flex items-center justify-center shadow-xl transition-shadow duration-300"
          style={{
            background: 'linear-gradient(135deg, #25D366 0%, #128C7E 100%)',
            boxShadow: whatsAppHovered
              ? '0 0 0 4px rgba(37,211,102,0.25), 0 8px 25px rgba(37,211,102,0.5)'
              : '0 4px 20px rgba(37,211,102,0.4)',
          }}
        >
          <WhatsAppIcon className="w-8 h-8 text-white" />
        </motion.a>
      </div>

    </div>
  );
}
