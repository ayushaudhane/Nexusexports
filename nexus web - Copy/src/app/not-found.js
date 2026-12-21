'use client';

import Link from 'next/link';
import { Home, AlertCircle } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-navy-950 text-white flex items-center justify-center p-6 text-center">
      <div className="max-w-md space-y-6">
        <div className="w-20 h-20 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto border border-emerald-500/40">
          <AlertCircle className="w-10 h-10 text-emerald-400" />
        </div>
        <div>
          <span className="text-6xl font-black text-emerald-400">404</span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-2">Page Not Found</h2>
        </div>
        <p className="text-slate-300 text-sm leading-relaxed">
          The page or requested resource could not be found. Return to the home overview for agricultural commodities and export services.
        </p>
        <Link
          href="/"
          className="inline-flex items-center space-x-2 px-6 py-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-sm shadow-lg shadow-emerald-500/30 transition-all"
        >
          <Home className="w-4 h-4" />
          <span>Return to Homepage</span>
        </Link>
      </div>
    </div>
  );
}
