'use client';
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Briefcase, UserCheck, Laptop, Wrench, ArrowUpRight, Search, FileText, CheckCircle2, ChevronDown } from 'lucide-react';

/**
 * FeaturesSection — Responsive Strategy:
 *
 * MOBILE / TABLET (<lg):
 *   True tap-to-expand accordion. Inactive cards are ONLY the header row
 *   (icon + label + chevron). Active card reveals content via AnimatePresence
 *   so there is zero phantom whitespace from hidden content.
 *   Visual panel sits BELOW the text content (stacked), with a fixed height
 *   of 220px on mobile and 280px on md.
 *
 * DESKTOP (lg+):
 *   Original horizontal expanding panel layout preserved exactly.
 *   Inactive cards show a rotated label. Active card shows text LEFT, visual RIGHT.
 */

const FeaturesSection = () => {
  const [activeId, setActiveId] = useState(0);

  const features = [
    {
      id: 0,
      icon: Briefcase,
      label: "Jobs",
      title: "The Verified Job Portal",
      desc: "Access a hidden market of premium finance roles. No ghost jobs, just verified opportunities from top-tier firms.",
      color: "#3b82f6",
      accentBg: "bg-blue-50",
      accentBorder: "border-blue-200",
      accentText: "text-blue-600",
      gradient: "from-blue-200/50 to-blue-100/50",
      bg: "bg-blue-50/40",
      Visual: () => (
        <div className="relative w-full h-full flex flex-col pt-5 px-5 sm:px-8">
          {/* Search Bar */}
          <div className="w-full h-10 bg-white rounded-full border border-slate-200 flex items-center px-4 gap-3 mb-5 shadow-md shadow-blue-100/40">
            <Search className="w-3.5 h-3.5 text-blue-500 shrink-0" />
            <div className="h-2 w-24 bg-slate-100 rounded-full" />
          </div>
          {/* Job Cards */}
          <div className="space-y-3">
            {[1, 2, 3].map((_, i) => (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.08 * i }}
                key={i}
                className="bg-white border border-blue-50 px-4 py-3 rounded-xl flex items-center justify-between shadow-sm shadow-blue-100/20"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-blue-600 text-white flex items-center justify-center shrink-0">
                    <Briefcase size={14} />
                  </div>
                  <div>
                    <div className="w-20 h-2.5 bg-slate-800 rounded mb-1.5" />
                    <div className="w-14 h-1.5 bg-slate-300 rounded" />
                  </div>
                </div>
                <div className="px-3 py-1 rounded-full bg-blue-600 text-white text-[9px] font-bold tracking-wider shadow-md shadow-blue-500/30">APPLY</div>
              </motion.div>
            ))}
          </div>
        </div>
      )
    },
    {
      id: 1,
      icon: UserCheck,
      label: "Training",
      title: "Articleship Guidance",
      desc: "Don't just count hours. Make them count. Strategic placement services for Industrial and Big 4 articleships.",
      color: "#a855f7",
      accentBg: "bg-purple-50",
      accentBorder: "border-purple-200",
      accentText: "text-purple-600",
      gradient: "from-purple-200/50 to-purple-100/50",
      bg: "bg-purple-50/30",
      Visual: () => (
        <div className="relative w-full h-full flex items-center justify-center">
          <div className="relative w-36 h-36 sm:w-44 sm:h-44">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 bg-purple-500/20 rounded-full blur-[35px] animate-pulse" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-white border-2 border-purple-100 rounded-full flex items-center justify-center z-10 shadow-xl shadow-purple-500/20">
              <UserCheck className="w-7 h-7 text-purple-600" />
            </div>
            {[0, 120, 240].map((deg, i) => (
              <motion.div
                key={i}
                className="absolute top-1/2 left-1/2 w-28 h-28 sm:w-36 sm:h-36 border border-purple-300 rounded-full -translate-x-1/2 -translate-y-1/2"
                animate={{ rotate: deg + 360 }}
                initial={{ rotate: deg }}
                transition={{ duration: 10 + i * 5, repeat: Infinity, ease: "linear" }}
              >
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3.5 h-3.5 bg-purple-600 border-2 border-white rounded-full shadow-[0_0_12px_#a855f7]" />
              </motion.div>
            ))}
          </div>
        </div>
      )
    },
    {
      id: 2,
      icon: Laptop,
      label: "Freelance",
      title: "The Gig Economy",
      desc: "Monetize your expertise. Direct access to high-value audits, taxation, and consulting projects.",
      color: "#10b981",
      accentBg: "bg-emerald-50",
      accentBorder: "border-emerald-200",
      accentText: "text-emerald-600",
      gradient: "from-emerald-200/50 to-emerald-100/50",
      bg: "bg-emerald-50/30",
      Visual: () => (
        <div className="relative w-full h-full flex flex-col justify-end p-5 sm:p-8">
          <div className="flex gap-2 items-end h-28 sm:h-36 w-full justify-between">
            {[30, 50, 45, 70, 60, 90, 80].map((h, i) => (
              <motion.div
                key={i}
                initial={{ height: 0 }}
                animate={{ height: `${h}%` }}
                transition={{ duration: 0.7, delay: 0.15 + i * 0.05 }}
                className="w-full bg-gradient-to-t from-emerald-500 to-emerald-300 rounded-t-sm shadow-[0_0_12px_-4px_#10b981]"
              />
            ))}
          </div>
          <div className="mt-4 flex items-center justify-between border-t border-slate-200 pt-3">
            <div>
              <div className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">Total Earnings</div>
              <div className="text-xl sm:text-2xl font-bold text-slate-900">₹8.5L</div>
            </div>
            <div className="px-3 py-1 bg-emerald-100 rounded-full text-emerald-700 text-xs font-bold ring-1 ring-emerald-500/20">+24%</div>
          </div>
        </div>
      )
    },
    {
      id: 3,
      icon: Wrench,
      label: "Toolkit",
      title: "Professional Tools",
      desc: "A suite of power tools. Tax calculators, AI Resume scorers, and engagement letter generators.",
      color: "#f97316",
      accentBg: "bg-orange-50",
      accentBorder: "border-orange-200",
      accentText: "text-orange-600",
      gradient: "from-orange-200/50 to-orange-100/50",
      bg: "bg-orange-50/30",
      Visual: () => (
        /* Grid fills the panel height; rows share space equally via min-h-0.
           No aspect-square — box height is driven by the row fraction, not width,
           so the 4 cards always fit within the fixed 220–280px panel on mobile/tablet
           and still look great in the tall desktop accordion. */
        <div className="relative w-full h-full grid grid-cols-2 grid-rows-2 gap-3 p-5 sm:p-6">
          {[
            { icon: FileText, label: "Templates" },
            { icon: Search, label: "Research" },
            { icon: Wrench, label: "Utils" },
            { icon: CheckCircle2, label: "Compliance" }
          ].map((item, i) => (
            <div key={i} className="bg-white border border-slate-100 rounded-xl min-h-0 flex flex-col items-center justify-center hover:shadow-lg hover:shadow-orange-500/10 transition-all duration-300 shadow-sm cursor-pointer group/card gap-2 py-2">
              <div className="p-2.5 rounded-full bg-orange-50 group-hover/card:bg-orange-500 transition-colors duration-300 shrink-0">
                <item.icon className="w-5 h-5 text-orange-500 group-hover/card:text-white transition-colors duration-300" />
              </div>
              <span className="text-[10px] text-slate-700 uppercase font-bold tracking-wider">{item.label}</span>
            </div>
          ))}
        </div>
      )
    }
  ];

  return (
    <section className="bg-slate-50 py-20 sm:py-32 px-4 md:px-8 border-t border-slate-200 overflow-hidden">
      <div className="max-w-[1800px] mx-auto">

        {/* Section Header */}
        <div className="text-center mb-12 sm:mb-16 lg:mb-20">
          <span className="text-[#3b82f6] uppercase tracking-[0.3em] text-xs font-bold mb-4 block">The Ecosystem</span>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-serif text-slate-900 mb-5">
            Everything Required. <br />
            <span className="text-slate-400">Nothing Redundant.</span>
          </h2>
          <p className="max-w-xl mx-auto text-slate-500 text-sm sm:text-base font-light px-4 sm:px-0">
            Experience the first vertically integrated operating system designed exclusively for the modern finance professional.
          </p>
        </div>

        {/* ── MOBILE / TABLET ACCORDION (<lg) ────────────────────────────
            AnimatePresence ensures closed cards take zero height.
            Each card = header row (always visible) + collapsible body.
            ────────────────────────────────────────────────────────────── */}
        <div className="lg:hidden flex flex-col gap-3">
          {features.map((feature) => {
            const isActive = activeId === feature.id;
            return (
              <div
                key={feature.id}
                className={`rounded-2xl border overflow-hidden transition-all duration-300
                  ${isActive ? `${feature.accentBorder} shadow-lg` : 'border-slate-200 bg-white'}`}
              >
                {/* Header — always visible, acts as the toggle trigger */}
                <button
                  className={`w-full flex items-center justify-between px-5 py-4 sm:px-6 sm:py-5 transition-colors
                    ${isActive ? `${feature.accentBg}` : 'bg-white hover:bg-slate-50'}`}
                  onClick={() => setActiveId(isActive ? -1 : feature.id)}
                  aria-expanded={isActive}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${feature.accentBg} shrink-0`}>
                      <feature.icon className="w-4 h-4" style={{ color: feature.color }} />
                    </div>
                    <div className="text-left">
                      <span className="block text-xs font-bold uppercase tracking-widest text-slate-400">{`0${feature.id + 1}`}</span>
                      <span className="block text-base sm:text-lg font-serif text-slate-900">{feature.title}</span>
                    </div>
                  </div>
                  <motion.div
                    animate={{ rotate: isActive ? 180 : 0 }}
                    transition={{ duration: 0.25 }}
                    className="shrink-0"
                  >
                    <ChevronDown className="w-4 h-4 text-slate-400" />
                  </motion.div>
                </button>

                {/* Collapsible Body */}
                <AnimatePresence initial={false}>
                  {isActive && (
                    <motion.div
                      key="body"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
                      style={{ overflow: 'hidden' }}
                    >
                      <div className={`${feature.accentBg}`}>
                        {/* Description */}
                        <div className="px-5 pt-4 pb-2 sm:px-6">
                          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">{feature.desc}</p>
                          <button className="mt-4 flex items-center gap-2 text-slate-900 text-xs font-bold uppercase tracking-widest group w-fit mb-4">
                            <span>Explore {feature.label}</span>
                            <div className="w-5 h-5 rounded-full bg-white flex items-center justify-center group-hover:bg-slate-900 group-hover:text-white transition-colors shadow-sm">
                              <ArrowUpRight className="w-3 h-3" />
                            </div>
                          </button>
                        </div>

                        {/* Visual panel — 220px mobile, 280px sm */}
                        <div className="w-full h-[220px] sm:h-[280px] relative overflow-hidden border-t border-slate-100/70">
                          <div className="absolute inset-0 bg-white/30">
                            <feature.Visual />
                          </div>
                          {/* subtle top fade */}
                          <div className="absolute top-0 inset-x-0 h-6 bg-gradient-to-b from-slate-50/60 to-transparent pointer-events-none" />
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* ── DESKTOP HORIZONTAL ACCORDION (lg+) ─────────────────────────
            Original expanding panel design — completely untouched.
            ────────────────────────────────────────────────────────────── */}
        <div className="hidden lg:flex gap-4 h-[600px]">
          {features.map((feature, index) => {
            const isActive = activeId === feature.id;
            return (
              <motion.div
                key={feature.id}
                layout
                onClick={() => setActiveId(feature.id)}
                onMouseEnter={() => setActiveId(feature.id)}
                className={`
                  relative rounded-3xl overflow-hidden cursor-pointer border border-slate-200
                  transition-all duration-700 ease-[0.32,0.72,0,1]
                  ${isActive ? 'flex-[3.5] opacity-100 shadow-xl' : 'flex-[1] opacity-70 hover:bg-slate-100'}
                  ${feature.bg} flex flex-col
                `}
              >
                {/* Active State Background Glow */}
                {isActive && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} pointer-events-none mix-blend-soft-light`}
                  />
                )}

                {/* Collapsed label (desktop, inactive) */}
                {!isActive && (
                  <div className="absolute inset-0 flex items-center justify-center z-10">
                    <div className="-rotate-90 whitespace-nowrap">
                      <span className="text-2xl font-serif font-bold text-slate-800 tracking-widest uppercase">{feature.label}</span>
                    </div>
                    <div className="absolute bottom-10 left-1/2 -translate-x-1/2">
                      <div className="w-10 h-10 rounded-full border border-slate-200 flex items-center justify-center bg-transparent text-slate-400">
                        <feature.icon className="w-4 h-4" />
                      </div>
                    </div>
                    <div className="absolute top-10 left-1/2 -translate-x-1/2 text-xs font-mono text-slate-400/50">0{index + 1}</div>
                  </div>
                )}

                {/* Active content (desktop) */}
                <div className={`relative w-full h-full flex ${isActive ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
                  {/* Text */}
                  <div className="w-2/5 p-10 xl:p-12 flex flex-col justify-between z-20 bg-gradient-to-b from-white/50 to-transparent">
                    <div>
                      <div className="w-12 h-12 rounded-2xl bg-white border border-slate-100 flex items-center justify-center mb-8 backdrop-blur-md shadow-lg shadow-slate-200/50">
                        <feature.icon className="w-6 h-6" style={{ color: feature.color }} />
                      </div>
                      <h3 className="text-3xl xl:text-5xl font-serif text-slate-900 mb-5 leading-tight">{feature.title}</h3>
                      <p className="text-slate-600 leading-relaxed mb-8">{feature.desc}</p>
                    </div>
                    <button className="flex items-center gap-2 text-slate-900 text-xs font-bold uppercase tracking-widest group w-fit">
                      <span>Explore {feature.label}</span>
                      <div className="w-6 h-6 rounded-full bg-slate-100 flex items-center justify-center group-hover:bg-slate-900 group-hover:text-white transition-colors">
                        <ArrowUpRight className="w-3 h-3" />
                      </div>
                    </button>
                  </div>

                  {/* Visual */}
                  <div className="w-3/5 h-full relative overflow-hidden">
                    <div className="absolute inset-0 bg-white/5">
                      <feature.Visual />
                    </div>
                    <div className="absolute inset-0 shadow-[inset_50px_0_100px_-20px_#ffffff] pointer-events-none" />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default FeaturesSection;