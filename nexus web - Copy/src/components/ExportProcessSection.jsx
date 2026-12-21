'use client';

import { motion } from 'framer-motion';
import {
  MessageSquare,
  FileText,
  Microscope,
  LockKeyhole,
  PackageCheck,
  FolderCheck,
  Anchor,
  CheckCircle2,
  ArrowRight,
} from 'lucide-react';
import { exportProcessSteps } from '@/data/exportData';

const processIcons = {
  MessageSquare,
  FileText,
  Microscope,
  LockKeyhole,
  PackageCheck,
  FolderCheck,
  Anchor,
  CheckCircle2,
};

export default function ExportProcessSection() {
  return (
    <section className="py-24 bg-white text-slate-900 relative overflow-hidden">
      {/* Subtle BG texture */}
      <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(#10B981_1px,transparent_1px)] [background-size:32px_32px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-xs font-bold text-emerald-600 uppercase tracking-widest bg-emerald-500/10 px-3 py-1 rounded-full">
            Standard Operating Procedure
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-navy-950 mt-3">
            FROM ENQUIRY TO CONTAINER SHIPMENT
          </h2>
          <div className="w-20 h-1.5 bg-emerald-500 rounded-full mx-auto mt-4" />
          <p className="mt-4 text-slate-600 text-base sm:text-lg">
            From initial RFQ to final port delivery, every stage is systematically tracked and verified for compliance.
          </p>
        </div>

        {/* ─── DESKTOP HORIZONTAL TIMELINE ─── */}
        <div className="hidden lg:block">
          <div className="relative">

            {/* Base grey connecting line */}
            <div className="absolute top-10 left-[calc(100%/14)] right-[calc(100%/14)] h-0.5 bg-slate-200 z-0" />

            {/* Animated emerald progress line */}
            <motion.div
              className="absolute top-10 left-[calc(100%/14)] h-0.5 bg-gradient-to-r from-emerald-400 via-emerald-500 to-emerald-400 z-0 rounded-full"
              initial={{ width: '0%' }}
              whileInView={{ width: 'calc(100% - 100%/7)' }}
              viewport={{ once: true }}
              transition={{ duration: 2.2, ease: 'easeOut', delay: 0.3 }}
            />

            {/* Steps row */}
            <div className="relative z-10 flex items-start justify-between gap-2">
              {exportProcessSteps.map((step, index) => {
                const IconComp = processIcons[step.icon] || MessageSquare;
                const isLast = index === exportProcessSteps.length - 1;

                return (
                  <motion.div
                    key={step.step}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.18 }}
                    className="flex flex-col items-center text-center flex-1 group"
                  >
                    {/* Step circle with icon */}
                    <div className="relative mb-5">
                      <div className="w-20 h-20 rounded-full bg-white border-4 border-slate-200 group-hover:border-emerald-500 text-slate-400 group-hover:text-emerald-500 flex items-center justify-center shadow-md group-hover:shadow-emerald-500/30 group-hover:shadow-lg transition-all duration-400 relative z-10">
                        <IconComp className="w-8 h-8 transition-transform duration-300 group-hover:scale-110" />
                      </div>
                      {/* Pulsing outer ring on hover */}
                      <div className="absolute inset-0 rounded-full border-2 border-emerald-400/0 group-hover:border-emerald-400/50 scale-100 group-hover:scale-125 transition-all duration-500 opacity-0 group-hover:opacity-100" />
                    </div>

                    {/* Step badge */}
                    <span className="text-[10px] font-black text-emerald-600 bg-emerald-500/10 px-2.5 py-0.5 rounded-full uppercase tracking-widest mb-2 group-hover:bg-emerald-500 group-hover:text-white transition-colors duration-300">
                      STEP {step.step}
                    </span>

                    {/* Title */}
                    <h3 className="text-sm font-extrabold text-navy-950 group-hover:text-emerald-600 transition-colors duration-300 mt-1 leading-tight">
                      {step.title}
                    </h3>

                    {/* Description */}
                    <p className="text-xs text-slate-500 mt-2 px-1 leading-relaxed max-w-[130px]">
                      {step.description}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Bottom "From Product Sourcing to Delivery" straight line bar */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 1.6 }}
            className="mt-12 flex items-center justify-between bg-slate-50 rounded-2xl p-5 border border-slate-200"
          >
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 rounded-full bg-emerald-500 text-white flex items-center justify-center text-xs font-black">01</div>
              <span className="text-sm font-bold text-navy-950">Product Sourcing</span>
              <span className="text-xs text-slate-400">— Step 01 Origin</span>
            </div>
            <div className="flex-1 mx-6 h-px bg-gradient-to-r from-emerald-300 via-emerald-500 to-emerald-300" />
            <div className="flex items-center space-x-3">
              <span className="text-xs text-slate-400">Destination Port —</span>
              <span className="text-sm font-bold text-navy-950">Final Delivery</span>
              <div className="w-8 h-8 rounded-full bg-emerald-500 text-white flex items-center justify-center text-xs font-black">
                <CheckCircle2 className="w-4 h-4" />
              </div>
            </div>
          </motion.div>
        </div>

        {/* ─── MOBILE VERTICAL TIMELINE ─── */}
        <div className="lg:hidden relative pl-8">

          {/* Vertical base line */}
          <div className="absolute left-3.5 top-0 bottom-0 w-0.5 bg-slate-200" />

          {/* Animated progress line */}
          <motion.div
            className="absolute left-3.5 top-0 w-0.5 bg-gradient-to-b from-emerald-400 to-emerald-600 rounded-full"
            initial={{ height: '0%' }}
            whileInView={{ height: '100%' }}
            viewport={{ once: true }}
            transition={{ duration: 2.5, ease: 'easeOut', delay: 0.2 }}
          />

          <div className="space-y-6">
            {exportProcessSteps.map((step, index) => {
              const IconComp = processIcons[step.icon] || MessageSquare;
              const isLast = index === exportProcessSteps.length - 1;

              return (
                <motion.div
                  key={step.step}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="relative flex items-start space-x-4 group"
                >
                  {/* Circle node on the line */}
                  <div className="absolute -left-8 top-0 w-7 h-7 rounded-full bg-white border-2 border-emerald-500 text-emerald-600 flex items-center justify-center shadow z-10 group-hover:bg-emerald-500 group-hover:text-white transition-colors duration-300">
                    <IconComp className="w-3.5 h-3.5" />
                  </div>

                  {/* Card */}
                  <div className="bg-slate-50 rounded-2xl p-5 border border-slate-200 shadow-sm hover:shadow-lg hover:border-emerald-500/40 transition-all duration-300 flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      <span className="text-[10px] font-black text-white bg-emerald-500 px-2.5 py-0.5 rounded-full uppercase tracking-widest">
                        STEP {step.step}
                      </span>
                      {!isLast && <ArrowRight className="w-3 h-3 text-slate-400" />}
                    </div>
                    <h3 className="font-bold text-navy-950 group-hover:text-emerald-600 transition-colors">
                      {step.title}
                    </h3>
                    <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
