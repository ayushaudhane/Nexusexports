'use client';

import dynamic from 'next/dynamic';

const DynamicGlobe = dynamic(() => import('./GlobeComponent'), { 
  ssr: false,
  loading: () => (
    <div className="w-full h-full bg-slate-900 rounded-3xl animate-pulse flex items-center justify-center">
      <span className="text-emerald-500 font-semibold tracking-wider text-sm">INITIALIZING GLOBAL NETWORK...</span>
    </div>
  )
});

export default function InteractiveTradeMap() {
  return (
    <div className="w-full h-full bg-[#031511] rounded-3xl overflow-hidden relative shadow-2xl flex items-center justify-center">
      
      {/* 3D Globe */}
      <div className="absolute inset-0">
        <DynamicGlobe />
      </div>
      
      {/* Overlay Gradient */}
      <div className="absolute inset-0 bg-gradient-to-tr from-[#031511]/90 via-transparent to-[#059669]/20 pointer-events-none"></div>

      {/* Label */}
      <div className="absolute bottom-6 left-6 right-6 p-4 bg-black/50 backdrop-blur-md rounded-xl border border-white/10 text-white pointer-events-none z-10">
        <p className="text-sm font-bold uppercase tracking-widest text-[#2cd9b0]">Active Trade Routes</p>
        <p className="text-xs mt-1 text-slate-300 flex items-center space-x-2">
          <span className="w-2 h-2 rounded-full bg-[#059669] inline-block"></span>
          <span>Sourcing Hub (India)</span>
          <span className="w-4 border-b border-dashed border-[#2cd9b0] mx-2"></span>
          <span className="w-2 h-2 rounded-full bg-white inline-block"></span>
          <span>Global Markets</span>
        </p>
      </div>
    </div>
  );
}
