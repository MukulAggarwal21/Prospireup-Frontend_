import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Briefcase, UserCheck, Laptop, Wrench, ArrowUpRight, Search, FileText, CheckCircle2 } from 'lucide-react';

const FeaturesSection = () => {
  const [activeId, setActiveId] = useState(0);

  const features = [
    {
      id: 0,
      icon: Briefcase,
      label: "Jobs",
      title: "The Verified Job Portal",
      desc: "Access a hidden market of premium finance roles. No ghost jobs, just verified opportunities from top-tier firms.",
      color: "#3b82f6", // Blue
      gradient: "from-blue-200/50 to-blue-100/50",
      border: "group-hover:border-blue-500/50",
      bg: "bg-blue-50/50",
      Visual: () => (
        <div className="relative w-full h-full flex flex-col pt-8 px-8">
          {/* Search Bar Mockup */}
          <div className="w-full h-12 bg-white rounded-full border border-slate-200 flex items-center px-4 gap-3 mb-8 shadow-lg shadow-blue-100/50">
            <Search className="w-4 h-4 text-blue-500" />
            <div className="h-2 w-32 bg-slate-100 rounded-full"></div>
          </div>
          {/* Job Cards */}
          <div className="space-y-4 relative">
            {[1, 2, 3].map((_, i) => (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * i }}
                key={i}
                className="bg-white border border-blue-50 p-4 rounded-xl flex items-center justify-between shadow-md shadow-blue-100/20 hover:shadow-lg hover:shadow-blue-200/40 transition-shadow"
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg bg-blue-600 text-white flex items-center justify-center">
                    <Briefcase size={18} />
                  </div>
                  <div>
                    <div className="w-24 h-3 bg-slate-800 rounded mb-2"></div>
                    <div className="w-16 h-2 bg-slate-400 rounded"></div>
                  </div>
                </div>
                <div className="px-4 py-1.5 rounded-full bg-blue-600 text-white text-[10px] font-bold tracking-wider shadow-lg shadow-blue-500/30">APPLY</div>
              </motion.div>
            ))}
            {/* Blur Fade at bottom */}
            <div className="absolute -bottom-10 left-0 w-full h-20 bg-gradient-to-t from-blue-50 to-transparent z-10" />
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
      color: "#a855f7", // Purple
      gradient: "from-purple-200/50 to-purple-100/50",
      border: "group-hover:border-purple-500/50",
      bg: "bg-purple-50/30",
      Visual: () => (
        <div className="relative w-full h-full flex items-center justify-center">
          <div className="relative w-48 h-48">
            {/* Central Node */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 bg-purple-500/20 rounded-full blur-[40px] opacity-100 animate-pulse"></div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 bg-white border-2 border-purple-100 rounded-full flex items-center justify-center z-10 shadow-2xl shadow-purple-500/20">
              <UserCheck className="w-8 h-8 text-purple-600" />
            </div>
            {/* Orbiting Elements */}
            {[0, 120, 240].map((deg, i) => (
              <motion.div
                key={i}
                className="absolute top-1/2 left-1/2 w-36 h-36 border border-purple-300 rounded-full"
                style={{ rotate: deg }}
                animate={{ rotate: deg + 360 }}
                transition={{ duration: 10 + i * 5, repeat: Infinity, ease: "linear" }}
              >
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-purple-600 border-2 border-white rounded-full shadow-[0_0_15px_#a855f7]"></div>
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
      color: "#10b981", // Emerald
      gradient: "from-emerald-200/50 to-emerald-100/50",
      border: "group-hover:border-emerald-500/50",
      bg: "bg-emerald-50/30",
      Visual: () => (
        <div className="relative w-full h-full flex flex-col justify-end p-8">
          <div className="flex gap-2 items-end h-40 w-full justify-between">
            {[30, 50, 45, 70, 60, 90, 80].map((h, i) => (
              <motion.div
                key={i}
                initial={{ height: 0 }}
                animate={{ height: `${h}%` }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="w-full bg-gradient-to-t from-emerald-500 to-emerald-300 rounded-t-sm relative overflow-hidden group-hover:to-emerald-400 transition-all shadow-[0_0_15px_-5px_#10b981]"
              >
                <div className="absolute top-0 left-0 w-full h-[2px] bg-emerald-200/50"></div>
              </motion.div>
            ))}
          </div>
          <div className="mt-6 flex items-center justify-between border-t border-slate-200 pt-4">
            <div>
              <div className="text-[10px] text-slate-800 uppercase tracking-widest font-bold">Total Earnings</div>
              <div className="text-3xl font-bold text-slate-900">₹8.5L</div>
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
      color: "#f97316", // Orange
      gradient: "from-orange-200/50 to-orange-100/50",
      border: "group-hover:border-orange-500/50",
      bg: "bg-orange-50/30",
      Visual: () => (
        <div className="relative w-full h-full grid grid-cols-2 gap-4 p-8 content-center">
          {[
            { icon: FileText, label: "Templates" },
            { icon: Search, label: "Research" },
            { icon: Wrench, label: "Utils" },
            { icon: CheckCircle2, label: "Compliance" }
          ].map((item, i) => (
            <div key={i} className="bg-white border border-slate-100 rounded-xl flex flex-col items-center justify-center aspect-square hover:bg-white hover:scale-105 hover:shadow-xl hover:shadow-orange-500/10 transition-all duration-300 text-center group/card shadow-sm cursor-pointer">
              <div className="p-3 rounded-full bg-orange-50 mb-3 group-hover/card:bg-orange-500 transition-colors duration-300">
                <item.icon className="w-6 h-6 text-orange-500 group-hover/card:text-white transition-colors duration-300" />
              </div>
              <span className="text-xs text-slate-800 uppercase font-bold tracking-wider">{item.label}</span>
            </div>
          ))}
        </div>
      )
    }
  ];

  return (
    <section className="bg-slate-50 py-32 px-4 md:px-8 border-t border-slate-200 overflow-hidden">
      <div className="max-w-[1800px] mx-auto">

        {/* Section Header */}
        <div className="text-center mb-20">
          <span className="text-[#3b82f6] uppercase tracking-[0.3em] text-xs font-bold mb-4 block">The Ecosystem</span>
          <h2 className="text-4xl md:text-6xl font-serif text-slate-900 mb-6">
            Everything Required. <br />
            <span className="text-slate-500">Nothing Redundant.</span>
          </h2>
          <p className="max-w-xl mx-auto text-slate-500 text-lg font-light">
            Experience the first vertically integrated operating system designed exclusively for the modern finance professional.
          </p>
        </div>

        {/* Expanding Accordion */}
        <div className="flex flex-col lg:flex-row gap-4 h-auto lg:h-[600px]">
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
                                    ${isActive ? 'lg:flex-[3.5] opacity-100 shadow-xl' : 'lg:flex-[1] opacity-70 hover:bg-slate-100'}
                                    ${feature.bg} flex flex-col lg:block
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

                {/* Collapsed Vertical Label (Desktop Only - When Inactive) */}
                {!isActive && (
                  <div className="hidden lg:flex absolute inset-0 items-center justify-center z-10">
                    <div className="-rotate-90 whitespace-nowrap">
                      <span className="text-2xl font-serif font-bold text-slate-800 tracking-widest uppercase">{feature.label}</span>
                    </div>
                    <div className="absolute bottom-10 left-1/2 -translate-x-1/2">
                      <div className={`w-10 h-10 rounded-full border border-slate-200 flex items-center justify-center ${isActive ? 'bg-slate-900 text-white' : 'bg-transparent text-slate-400'}`}>
                        <feature.icon className="w-4 h-4" />
                      </div>
                    </div>
                    <div className="absolute top-10 left-1/2 -translate-x-1/2 text-xs font-mono text-slate-400/50">0{index + 1}</div>
                  </div>
                )}

                {/* Content Layout */}
                <div className={`relative w-full h-full flex flex-col md:flex-row ${isActive ? 'opacity-100' : 'opacity-0 lg:opacity-0 pointer-events-none'}`}>

                  {/* Text Content */}
                  <div className="w-full md:w-2/5 p-8 md:p-12 flex flex-col justify-between z-20 bg-gradient-to-b from-white/50 to-transparent">
                    <div>
                      <div className={`w-12 h-12 rounded-2xl bg-white border border-slate-100 flex items-center justify-center mb-8 backdrop-blur-md shadow-lg shadow-slate-200/50`}>
                        <feature.icon className="w-6 h-6" style={{ color: feature.color }} />
                      </div>
                      <h3 className="text-3xl lg:text-5xl font-serif text-slate-900 mb-6 leading-tight">
                        {feature.title}
                      </h3>
                      <p className="text-base text-slate-600 leading-relaxed mb-8">
                        {feature.desc}
                      </p>
                    </div>
                    <button className="flex items-center gap-2 text-slate-900 text-xs font-bold uppercase tracking-widest group w-fit">
                      <span>Explore {feature.label}</span>
                      <div className="w-6 h-6 rounded-full bg-slate-100 flex items-center justify-center group-hover:bg-slate-900 group-hover:text-white transition-colors">
                        <ArrowUpRight className="w-3 h-3" />
                      </div>
                    </button>
                  </div>

                  {/* Visual Content */}
                  <div className="w-full md:w-3/5 h-[300px] md:h-full relative overflow-hidden">
                    <div className="absolute inset-0 bg-white/5 md:bg-transparent">
                      <feature.Visual />
                    </div>
                    {/* Inner Shadow for blend */}
                    <div className="absolute inset-0 shadow-[inset_50px_0_100px_-20px_#ffffff] pointer-events-none hidden md:block"></div>
                  </div>

                </div>

                {/* Mobile Fallback for Inactive Items (Stack vertically usually, but here we just show small header) */}
                <div className="lg:hidden p-6 border-b border-slate-100">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <feature.icon className="w-5 h-5 text-slate-500" />
                      <span className="text-slate-900 font-serif text-xl">{feature.label}</span>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-slate-400" />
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