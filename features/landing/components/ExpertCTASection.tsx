import React from 'react';
import { ArrowRight } from 'lucide-react';

const ExpertCTASection = () => {
  return (
    <section className="bg-white py-20 px-4 md:px-8 border-t border-slate-100">
      <div className="max-w-7xl mx-auto relative overflow-hidden rounded-[2rem] bg-white border border-slate-200 shadow-2xl shadow-slate-200/50 group">

        {/* Hover Gradient Glow */}
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-900/20 rounded-full blur-[120px] pointer-events-none group-hover:bg-blue-800/30 transition-colors duration-700 mix-blend-screen" />

        <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[500px]">
          {/* Left Side - Image */}
          <div className="relative h-64 lg:h-auto overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-white via-transparent to-transparent z-10 lg:bg-gradient-to-t" />
            <img
              src="https://plus.unsplash.com/premium_photo-1661494254248-8685d9da6a1c?w=1200&auto=format&fit=crop&q=80"
              alt="Expert Accountant"
              className="w-full h-full object-cover  opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
            />
          </div>

          {/* Right Side - Content */}
          <div className="flex flex-col justify-center p-12 lg:p-20 relative z-20">
            <span className="text-[#3b82f6] text-xs font-bold uppercase tracking-[0.3em] mb-4">Direct Access</span>
            <h2 className="text-4xl md:text-5xl font-serif text-slate-900 mb-6 leading-tight">
              Consult with Verified <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">Financial Architects.</span>
            </h2>

            <p className="text-slate-500 text-lg leading-relaxed mb-10 font-light">
              Bypass the search fatigue. ProspireUp connects you directly with Chartered Accountants specializing in audits, international taxation, and compliance. Verified, reviewed, and ready to execute.
            </p>

            <button className="group flex items-center gap-4 bg-slate-900 text-white px-8 py-4 rounded-full w-fit hover:bg-[#3b82f6] hover:text-white transition-all duration-300">
              <span className="text-sm font-bold uppercase tracking-widest">Find an Expert</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExpertCTASection;