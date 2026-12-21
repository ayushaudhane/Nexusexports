'use client';

export default function GlobalError({ error, reset }) {
  return (
    <html lang="en">
      <body className="bg-navy-950 text-white min-h-screen flex items-center justify-center p-6 text-center font-sans">
        <div className="max-w-md space-y-6">
          <h2 className="text-3xl font-black text-white">Application Error</h2>
          <p className="text-slate-300 text-sm">
            A system error occurred. Please click below to reload the application.
          </p>
          <button
            onClick={() => reset()}
            className="px-6 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-sm shadow-lg transition-all"
          >
            Reload Application
          </button>
        </div>
      </body>
    </html>
  );
}
