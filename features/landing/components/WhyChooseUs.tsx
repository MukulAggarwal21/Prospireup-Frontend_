import React from 'react';
import { CheckCircle2, ShieldCheck, Filter, Users } from 'lucide-react';

/**
 * WhyChooseUs — Responsive Strategy:
 * - Mobile: Single column — text/images first, feature grid below.
 * - Desktop (lg): Two columns side-by-side.
 * - Image grid: both images same height on mobile (h-48), staggered on md+.
 * - Feature grid: 1-col on mobile, 2-col on sm+.
 * - Heading: scales text-4xl → text-6xl.
 */
export default function WhyChooseUs() {
  const reasons = [
    {
      id: "01",
      title: "Made for CAs, by CAs",
      desc: "Built exclusively for the CA community, addressing real professional challenges with practical, purpose-driven solutions.",
      icon: Users
    },
    {
      id: "02",
      title: "Smart Filters, Real Results",
      desc: "CA-focused filters cut through noise, helping you find the right jobs, articleships, and work faster and smarter.",
      icon: Filter
    },
    {
      id: "03",
      title: "Verified & Transparent",
      desc: "All profiles and firms are verified, creating a trusted and credible professional environment.",
      icon: ShieldCheck
    },
    {
      id: "04",
      title: "More Than a Platform",
      desc: "A collaborative ecosystem where CAs connect, grow, and shape the future together.",
      icon: CheckCircle2
    }
  ];

  return (
    <section className="bg-slate-50 py-20 sm:py-24 px-4 sm:px-6 md:px-12 border-t border-slate-200 overflow-hidden">
      <div className="max-w-[1800px] mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 sm:gap-16 lg:gap-20 items-center">

          {/* Left Side — Typography & Image Grid */}
          <div className="relative">
            <span className="text-[#3b82f6] uppercase tracking-[0.3em] text-xs font-bold mb-4 block">The Advantage</span>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-serif text-slate-900 mb-6 sm:mb-8 leading-[1.1]">
              Why the Top 1% <br />
              <span className="text-slate-500 italic font-light">Choose ProspireUp.</span>
            </h2>
            <p className="text-slate-500 text-base sm:text-lg mb-10 sm:mb-16 max-w-lg font-light">
              Generic platforms dilute your value. We built a fortress of excellence specifically for the finance elite.
            </p>

            {/* Image Grid */}
            <div className="grid grid-cols-2 gap-4 relative">
              <div className="absolute -left-6 sm:-left-10 -top-6 sm:-top-10 w-24 sm:w-32 h-24 sm:h-32 bg-blue-500/20 rounded-full blur-3xl pointer-events-none" />

              <img
                src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=500&h=600&fit=crop"
                className="w-full h-48 sm:h-64 object-cover rounded-lg hover:scale-105 transition-all duration-700"
                alt="Why Us 1"
              />
              <img
                src="https://images.unsplash.com/photo-1556761175-b413da4baf72?w=500&h=600&fit=crop"
                className="w-full h-48 sm:h-64 object-cover rounded-lg sm:mt-12 hover:scale-105 transition-all duration-700"
                alt="Why Us 2"
              />
            </div>
          </div>

          {/* Right Side — Feature Grid: 1-col mobile, 2-col sm+ */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 sm:gap-x-12 gap-y-10 sm:gap-y-16">
            {reasons.map((item) => (
              <div key={item.id} className="group cursor-default">
                <div className="flex items-center gap-4 mb-4">
                  <span className="text-xs font-bold text-[#3b82f6] border border-[#3b82f6]/30 px-2 py-1 rounded bg-[#3b82f6]/10">
                    {item.id}
                  </span>
                  <div className="h-[1px] flex-1 bg-slate-200 group-hover:bg-slate-300 transition-colors" />
                </div>

                <h3 className="text-xl sm:text-2xl font-serif text-slate-900 mb-3 group-hover:text-[#3b82f6] transition-colors">{item.title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed group-hover:text-slate-600 transition-colors">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
