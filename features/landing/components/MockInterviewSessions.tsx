import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, Variants } from 'framer-motion';
import { Mic, Video, Brain, Activity, BarChart3, Fingerprint, Scan, Wifi, X } from 'lucide-react';

/**
 * MockInterviewSessions — Responsive Strategy:
 * - Mobile: Text section and HUD visual stack (order swapped:
 *   visual first on mobile to be more engaging, text below).
 * - Desktop (lg): Side-by-side, text left / HUD right.
 * - HUD floating cards (-right-12 / -left-12) are hidden below lg to
 *   prevent horizontal overflow.
 * - Metrics grid: 3-col on md+ but 1-col on mobile (stacks cleanly).
 * - Heading scales: text-4xl → text-7xl.
 */
const MockInterviewSessions = () => {
  const [activeMetic, setActiveMetric] = useState(0);

  const scanVariants: Variants = {
    scanning: {
      top: ["0%", "100%"],
      transition: {
        duration: 3,
        repeat: Infinity,
        ease: "linear" as const
      }
    }
  };

  const metrics = [
    {
      id: 0,
      label: "Technical Accuracy",
      value: "94%",
      trend: "+12%",
      icon: Brain,
      color: "#3b82f6",
      desc: "Responses benchmarked against top-tier firm standards."
    },
    {
      id: 1,
      label: "Communication",
      value: "88%",
      trend: "Stable",
      icon: Activity,
      color: "#10b981",
      desc: "Tone analysis and articulation scoring in real-time."
    },
    {
      id: 2,
      label: "Confidence",
      value: "High",
      trend: "Rising",
      icon: Fingerprint,
      color: "#f59e0b",
      desc: "Behavioral cues and posture calibration."
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveMetric(prev => (prev + 1) % metrics.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="bg-white py-20 sm:py-32 px-4 sm:px-6 md:px-12 border-t border-slate-100 overflow-hidden relative">

      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-[300px] sm:w-[500px] h-[300px] sm:h-[500px] bg-indigo-900/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-[1800px] mx-auto grid lg:grid-cols-2 gap-12 sm:gap-16 lg:gap-20 items-center">

        {/* LEFT: Text & Context — order-2 on mobile (below HUD), order-1 on lg */}
        <div className="relative z-10 order-2 lg:order-1">
          <span className="text-gray-500 uppercase tracking-[0.4em] text-xs font-bold mb-6 flex items-center gap-3">
            <span className="w-8 h-[1px] bg-gray-600"></span>
            Simulation Lab
          </span>

          <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif text-slate-900 mb-6 sm:mb-8 leading-[1.05]">
            Practice in <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-cyan-500">High Fidelity.</span>
          </h2>

          <p className="text-base sm:text-xl text-slate-500 font-light leading-relaxed mb-10 sm:mb-12 max-w-lg">
            Don&apos;t let your dream job be your practice run. Step into our hyper-realistic interview simulator powered by domain-expert AI models.
          </p>

          {/* Interactive Metrics Grid — 1-col on mobile, 3-col on md+ */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 mb-10 sm:mb-12">
            {metrics.map((m, i) => (
              <div
                key={m.id}
                className={`border rounded-2xl p-4 transition-all duration-500 cursor-default
                  ${activeMetic === i ? 'bg-slate-50 border-slate-200 shadow-md' : 'bg-transparent border-slate-100 opacity-50'}
                `}
              >
                <div className="flex justify-between items-start mb-4">
                  <m.icon className="w-5 h-5" style={{ color: m.color }} />
                  <span className="text-[10px] font-mono text-slate-400">{m.trend}</span>
                </div>
                <div className="text-xl sm:text-2xl font-bold text-slate-900 mb-1">{m.value}</div>
                <div className="text-[10px] uppercase tracking-wider text-slate-500 font-bold">{m.label}</div>
              </div>
            ))}
          </div>

          <button className="group relative px-8 py-4 bg-slate-900 text-white text-xs font-bold uppercase tracking-widest rounded-full overflow-hidden hover:scale-105 transition-transform duration-300 shadow-xl">
            <span className="relative z-10">Initialize Session</span>
            <div className="absolute inset-0 bg-slate-800 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
          </button>
        </div>

        {/* RIGHT: HUD Visual — order-1 on mobile (shown first) */}
        <div className="relative order-1 lg:order-2">

          {/* Main Window */}
          <div className="relative w-full aspect-[4/3] bg-slate-900 rounded-xl border border-slate-200 shadow-2xl overflow-hidden group">

            {/* Video Feed Layer */}
            <div className="absolute inset-0 z-0">
              <img
                src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=2664&auto=format&fit=crop"
                className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-all duration-700"
                alt="Simulation"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/40"></div>

              {/* Scanning Line */}
              <motion.div
                variants={scanVariants}
                animate="scanning"
                className="absolute left-0 right-0 h-[2px] bg-cyan-500/50 shadow-[0_0_20px_#22d3ee] z-10"
              />
            </div>

            {/* HUD Overlay */}
            <div className="absolute inset-0 z-20 p-4 sm:p-6 flex flex-col justify-between pointer-events-none">

              {/* Top Bar */}
              <div className="flex justify-between items-start">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                  <span className="text-[10px] font-mono text-red-400 uppercase tracking-widest bg-red-900/20 px-2 py-1 rounded">Live Rec</span>
                </div>
                <div className="flex gap-2">
                  <div className="bg-black/40 backdrop-blur border border-white/10 p-2 rounded-lg">
                    <Wifi className="w-4 h-4 text-green-500" />
                  </div>
                  <div className="bg-black/40 backdrop-blur border border-white/10 p-2 rounded-lg">
                    <Scan className="w-4 h-4 text-cyan-500" />
                  </div>
                </div>
              </div>

              {/* Center Analysis Text */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full px-6 sm:px-12 text-center">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeMetic}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="inline-block bg-black/50 backdrop-blur-md border border-white/10 px-4 sm:px-6 py-2 sm:py-3 rounded-full"
                  >
                    <p className="text-white text-xs sm:text-sm font-medium">
                      <span className="text-gray-400 uppercase text-[10px] tracking-widest mr-3">Analyzing</span>
                      {metrics[activeMetic].label}...
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Bottom Controls */}
              <div className="flex items-center justify-between pointer-events-auto">
                <div className="flex items-center gap-3 sm:gap-4">
                  <div className="w-9 sm:w-10 h-9 sm:h-10 rounded-full bg-white/10 backdrop-blur border border-white/10 flex items-center justify-center hover:bg-white hover:text-black transition-colors cursor-pointer">
                    <Mic className="w-4 h-4" />
                  </div>
                  <div className="w-9 sm:w-10 h-9 sm:h-10 rounded-full bg-white/10 backdrop-blur border border-white/10 flex items-center justify-center hover:bg-white hover:text-black transition-colors cursor-pointer">
                    <Video className="w-4 h-4" />
                  </div>
                </div>

                <div className="hidden sm:flex bg-black/40 backdrop-blur border border-white/10 px-4 py-2 rounded-lg items-center gap-3">
                  <div className="flex gap-0.5 items-end h-4">
                    {[40, 70, 50, 90, 30, 60, 80].map((h, i) => (
                      <div key={i} className="w-1 bg-cyan-500 animate-[pulse_1s_ease-in-out_infinite]" style={{ height: `${h}%`, animationDelay: `${i * 0.1}s` }} />
                    ))}
                  </div>
                  <span className="text-[10px] text-cyan-400 font-mono">VOICE_PATTERN_MATCHED</span>
                </div>
              </div>
            </div>

            {/* Floating Metric Cards — hidden on mobile to prevent overflow */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-1/4 -right-12 bg-white border border-slate-100 p-4 rounded-xl shadow-xl z-30 hidden lg:block w-48"
            >
              <div className="flex justify-between items-center mb-2">
                <span className="text-[10px] text-slate-500 uppercase">Confidence</span>
                <span className="text-xs font-bold text-green-500">98%</span>
              </div>
              <div className="w-full bg-slate-100 h-1 rounded-full overflow-hidden">
                <div className="h-full bg-green-500 w-[98%]"></div>
              </div>
            </motion.div>

            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute bottom-1/4 -left-12 bg-white border border-slate-100 p-4 rounded-xl shadow-xl z-30 hidden lg:block w-48"
            >
              <div className="flex justify-between items-center mb-2">
                <span className="text-[10px] text-slate-500 uppercase">Knowledge</span>
                <BarChart3 className="w-3 h-3 text-blue-500" />
              </div>
              <div className="flex items-end gap-1 h-8">
                <div className="w-1/4 bg-blue-500/20 h-[40%] rounded-sm"></div>
                <div className="w-1/4 bg-blue-500/40 h-[60%] rounded-sm"></div>
                <div className="w-1/4 bg-blue-500/60 h-[30%] rounded-sm"></div>
                <div className="w-1/4 bg-blue-500 h-[80%] rounded-sm"></div>
              </div>
            </motion.div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default MockInterviewSessions;