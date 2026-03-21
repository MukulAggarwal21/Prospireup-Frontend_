import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

/**
 * LandingAbout — Responsive Strategy:
 * - Mobile-first: Single column, reduced vertical spacing.
 * - Tablet (md): Grid columns start to emerge.
 * - Desktop (lg): Full side-by-side layout.
 * Heading scales via responsive text utilities; image panel has a fixed
 * min-height on mobile and auto-height on desktop.
 */
const LandingAbout = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, margin: "-10%" });

  return (
    <div className="bg-white text-slate-600 py-20 sm:py-24 md:py-32 px-4 sm:px-6 md:px-12 border-t border-slate-200 relative overflow-hidden">

      {/* Background Ambience */}
      <div className="absolute top-0 right-0 w-[300px] sm:w-[500px] h-[300px] sm:h-[500px] bg-blue-200/30 rounded-full blur-[120px] pointer-events-none mix-blend-multiply" />

      <div ref={ref} className="max-w-[1800px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="flex flex-col lg:flex-row gap-12 lg:gap-32 items-start"
        >
          {/* Left: The Hook */}
          <div className="w-full lg:w-1/3">
            <span className="text-[#3b82f6] uppercase tracking-[0.3em] text-xs font-bold mb-6 block">Who We Are</span>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-serif text-slate-900 leading-tight">
              Architects of <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-emerald-600">Ambition.</span>
            </h2>
            <div className="mt-8 h-[1px] w-24 bg-slate-200" />
          </div>

          {/* Right: The Narrative */}
          <div className="w-full lg:w-2/3 flex flex-col gap-10 sm:gap-12">
            <p className="text-lg sm:text-xl md:text-2xl text-slate-500 font-light leading-relaxed">
              ProspireUp isn't just a platform; it's a <span className="text-slate-900">paradigm shift</span> for Chartered Accountants and finance professionals. We've replaced the fragmented job market with a unified, verified ecosystem where connections are meaningful and opportunities are prestigious.
            </p>

            {/* 1-col on mobile, 2-col on md+ */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="group border-l border-slate-200 pl-6 hover:border-[#3b82f6] transition-colors duration-500">
                <h3 className="text-slate-900 font-serif text-xl sm:text-2xl mb-2">Aspire</h3>
                <p className="text-sm text-slate-500 leading-relaxed">
                  Discover where you belong. We align your potential with firms that value your distinct expertise.
                </p>
              </div>
              <div className="group border-l border-slate-200 pl-6 hover:border-emerald-500 transition-colors duration-500">
                <h3 className="text-slate-900 font-serif text-xl sm:text-2xl mb-2">Prospire</h3>
                <p className="text-sm text-slate-500 leading-relaxed">
                  Grow without limits. From articleships to C-Suite roles, we engineer the path to your pinnacle.
                </p>
              </div>
            </div>

            <motion.button
              whileHover={{ x: 10 }}
              className="flex items-center gap-2 text-slate-900 text-sm font-bold uppercase tracking-widest mt-4 w-fit"
            >
              Read Our Story <ArrowUpRight className="w-4 h-4 text-[#3b82f6]" />
            </motion.button>
          </div>
        </motion.div>

        {/* The Visual Split — stacks on mobile, side-by-side on lg */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-20 sm:mt-32 grid grid-cols-1 lg:grid-cols-2 gap-0 border border-slate-200 rounded-3xl overflow-hidden"
        >
          {/* Image panel — fixed height on mobile, auto on desktop */}
          <div className="relative h-[300px] sm:h-[400px] lg:h-auto bg-slate-50 overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent z-10" />
            <img
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1200&auto=format&fit=crop&q=80"
              alt="Team"
              className="w-full h-full object-cover group-hover:scale-105 transition-all duration-700"
            />
            <div className="absolute bottom-8 sm:bottom-10 left-8 sm:left-10 z-20">
              <h3 className="text-2xl sm:text-3xl font-serif text-white mb-2">For The Aspirant</h3>
              <p className="text-gray-400 text-sm sm:text-base">Guidance, mentorship, and the right first step.</p>
            </div>
          </div>

          {/* Content panel */}
          <div className="relative bg-white p-8 sm:p-12 lg:p-20 flex flex-col justify-center">
            <div className="absolute top-0 right-0 p-32 bg-[#3b82f6]/5 rounded-full blur-3xl pointer-events-none" />

            <h3 className="text-2xl sm:text-3xl font-serif text-slate-900 mb-6">ProspireUp Direct</h3>
            <p className="text-slate-500 text-base sm:text-lg leading-relaxed mb-8">
              Whether you need Article-ship placement, full-time employment, or freelance audit work, our algorithm matches you with precision. No noise, just verified opportunities.
            </p>

            <button className="px-8 py-4 bg-slate-900 text-white text-sm font-bold uppercase tracking-widest hover:bg-[#3b82f6] hover:text-white transition-colors duration-300 w-fit">
              View Opportunities
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export default LandingAbout;