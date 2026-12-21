'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldCheck, Eye, ExternalLink, X, FileText } from 'lucide-react';

export default function CertificationsSection() {
  const [selectedCertModal, setSelectedCertModal] = useState(null);

  const certs = [
    { 
      code: 'IEC', 
      title: 'IEC Licence', 
      authority: 'Directorate General of Foreign Trade (DGFT)',
      regNo: 'FEBPA5600A',
      status: 'Verified'
    },
    {
      code: 'GST',
      title: 'GST Registration Certificate',
      authority: 'Government of India — Form GST REG-06',
      isViewable: true,
      fileUrl: '/documents/gst_certificate.pdf',
      regNo: '27FEBPA5600A1ZD',
      status: 'Verified'
    },
    {
      code: 'MSME',
      title: 'MSME Udyam Certificate',
      authority: 'Govt. of India — MSME Ministry',
      regNo: 'UDYAM-MH-08-0093677',
      status: 'Verified'
    },
  ];

  return (
    <section id="certifications" className="py-20 bg-[#f1f5f9] text-slate-900 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">

          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 mt-3">
            Certifications
          </h2>
          <p className="mt-3 text-slate-600 text-base">
            Fully authorized for international agricultural export and food safety standards.
          </p>
        </div>

        {/* Cert Badges Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-5xl mx-auto">
          {certs.map((cert, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: idx * 0.05 }}
              className={`group relative bg-white p-5 rounded-xl border border-slate-200 hover:border-[#059669] transition-all text-center flex flex-col justify-between overflow-hidden shadow-sm hover:shadow-md ${
                cert.isViewable ? 'cursor-pointer' : ''
              }`}
              onClick={() => {
                if (cert.isViewable) setSelectedCertModal(cert);
              }}
            >
              <div>
                <div className="flex items-center justify-center space-x-1.5 mb-3">
                  <span className="text-xs font-extrabold text-[#059669] bg-emerald-50 px-3 py-1 rounded-md border border-emerald-200 uppercase inline-block">
                    {cert.code}
                  </span>
                  {(cert.isViewable || cert.status) && (
                    <span className="text-[10px] font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full flex items-center space-x-1">
                      <FileText className="w-3 h-3" />
                      <span>{cert.status || "Verified"}</span>
                    </span>
                  )}
                </div>

                <h3 className="text-sm font-bold text-slate-900">
                  {cert.title}
                </h3>
                <p className="text-[11px] text-slate-500 mt-2 leading-relaxed">
                  {cert.authority}
                </p>
                {cert.regNo && (
                  <p className="text-[10px] font-mono font-bold text-emerald-800 mt-1 bg-emerald-50/80 py-0.5 px-2 rounded inline-block">
                    Reg No: {cert.regNo}
                  </p>
                )}
              </div>

              {/* Hover View Overlay for Viewable Certificate */}
              {cert.isViewable && (
                <div className="absolute inset-0 bg-[#062e26]/90 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center p-4 text-white">
                  <Eye className="w-7 h-7 text-[#2cd9b0] mb-2 animate-bounce" />
                  <span className="text-xs font-bold bg-[#059669] text-white px-3 py-1.5 rounded-lg shadow-lg flex items-center space-x-1.5">
                    <span>View Credential</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </span>
                </div>
              )}
            </motion.div>
          ))}
        </div>

      </div>

      {/* Interactive Certificate View Modal */}
      <AnimatePresence>
        {selectedCertModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-900/80 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white w-full max-w-4xl rounded-2xl overflow-hidden shadow-2xl border border-slate-200 flex flex-col max-h-[90vh]"
            >
              {/* Modal Header */}
              <div className="p-4 sm:p-5 bg-slate-900 text-white flex items-center justify-between border-b border-white/10">
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-emerald-500/20 rounded-lg">
                    <ShieldCheck className="w-5 h-5 text-emerald-400" />
                  </div>
                  <div>
                    <h3 className="text-base sm:text-lg font-bold">
                      {selectedCertModal.title}
                    </h3>
                    <p className="text-xs text-slate-300">
                      {selectedCertModal.authority} {selectedCertModal.regNo ? `• Reg: ${selectedCertModal.regNo}` : ''}
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => setSelectedCertModal(null)}
                  className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors"
                  aria-label="Close"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Modal PDF Viewer Body - Protected View Only */}
              <div 
                className="flex-1 bg-slate-100 p-2 sm:p-4 min-h-[520px] select-none"
                onContextMenu={(e) => e.preventDefault()}
              >
                <iframe
                  src={`${selectedCertModal.fileUrl}#toolbar=0&navpanes=0&scrollbar=0`}
                  className="w-full h-full min-h-[520px] rounded-xl border border-slate-300 bg-white pointer-events-auto"
                  title={selectedCertModal.title}
                />
              </div>

              {/* Modal Footer */}
              <div className="p-3 bg-slate-50 border-t border-slate-200 text-center text-xs text-slate-500 flex flex-col sm:flex-row items-center justify-between gap-2 px-6">
                <span>Government of India • {selectedCertModal.title}</span>
                <span className="font-semibold text-emerald-700">Official Registered Export Credential</span>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
