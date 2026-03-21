import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { Target, Shield, Zap, Eye, Lock, Globe, ArrowDown } from 'lucide-react';

/**
 * Missions — Responsive Strategy:
 * - The sticky-scroll 3D effect requires a tall container (300vh).
 *   On very small screens this is preserved but the text cards are
 *   clamped to viewport width so they never overflow horizontally.
 * - Heading scales: text-5xl (mobile) → text-8xl (md+).
 * - Text cards: full-width on mobile with bottom positioning,
 *   half-width on md+ with left/right positioning.
 * - Central visual: smaller on mobile (w-60/h-60), full size on md+.
 */
const Missions = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const springScroll = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

  const missions = [
    {
      id: 1,
      title: "Radical Transparency",
      subtitle: "Protocol 01",
      desc: "The fog of entry-level finance is deliberate. We clear it. Verified salaries, authentic reviews, and direct access to decision-makers means you never fly blind again.",
      color: "#3b82f6",
      icon: Eye,
      accent: "from-blue-600/20 to-blue-900/0"
    },
    {
      id: 2,
      title: "Career Sovereignty",
      subtitle: "Protocol 02",
      desc: "Your skills are your equity. We provide the decentralized infrastructure to monetize them freely—whether through full-time roles or high-value freelance audits.",
      color: "#10b981",
      icon: Lock,
      accent: "from-emerald-600/20 to-emerald-900/0"
    },
    {
      id: 3,
      title: "Maximum Velocity",
      subtitle: "Protocol 03",
      desc: "Time is the only non-renewable resource. Our matching algorithms cut search times by 70%, connecting you instantly with opportunities that fit your exact profile.",
      color: "#f59e0b",
      icon: Globe,
      accent: "from-amber-600/20 to-amber-900/0"
    },
  ];

  return (
    <section className="bg-slate-50 relative pt-20 sm:pt-32">

      {/* Section Heading */}
      <div className="relative max-w-[1800px] mx-auto px-4 sm:px-6 md:px-12 mb-16 sm:mb-24 z-20">
        <div className="flex flex-col items-center text-center">
          {/* Decorative Line */}
          <motion.div
            initial={{ height: 0 }}
            whileInView={{ height: 100 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5 }}
            className="w-[1px] bg-gradient-to-b from-transparent via-[#3b82f6] to-transparent mb-8"
          />

          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-[#3b82f6] uppercase tracking-[0.4em] text-xs font-bold mb-6"
          >
            The Manifesto
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-5xl sm:text-6xl md:text-8xl font-serif text-slate-900 mb-8 tracking-tight leading-[0.9]"
          >
            Our Core <br />
            <span className="italic text-transparent bg-clip-text bg-gradient-to-b from-slate-400 to-slate-700">Directive.</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 1 }}
            className="max-w-2xl text-slate-500 text-base sm:text-lg md:text-xl font-light leading-relaxed mb-12 px-4 sm:px-0"
          >
            We aren't just building a platform. We are codifying a new standard for the financial elite, built on three unshakable pillars.
          </motion.p>

          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="text-slate-400"
          >
            <ArrowDown className="w-6 h-6" />
          </motion.div>
        </div>
      </div>

      {/* Sticky Scroll Container */}
      <div ref={containerRef} className="relative h-[300vh]">
        <div className="sticky top-0 h-screen overflow-hidden flex items-center justify-center">

          {/* Dynamic Background Ambience */}
          <div className="absolute inset-0 z-0">
            <motion.div
              style={{ opacity: useTransform(springScroll, [0, 0.2, 0.3], [0, 1, 0]) }}
              className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-blue-100 via-slate-50 to-slate-50"
            />
            <motion.div
              style={{ opacity: useTransform(springScroll, [0.3, 0.5, 0.6], [0, 1, 0]) }}
              className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-emerald-100 via-slate-50 to-slate-50"
            />
            <motion.div
              style={{ opacity: useTransform(springScroll, [0.6, 0.8, 1], [0, 1, 0]) }}
              className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-amber-100 via-slate-50 to-slate-50"
            />
            <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10 mix-blend-multiply"></div>
          </div>

          {/* Central 3D Visual — scaled down on mobile */}
          <div className="absolute z-10 w-[200px] h-[200px] sm:w-[300px] sm:h-[300px] md:w-[500px] md:h-[500px] flex items-center justify-center pointer-events-none">
            <motion.div
              style={{
                rotate: useTransform(springScroll, [0, 1], [0, 180]),
                scale: useTransform(springScroll, [0, 0.5, 1], [1, 1.2, 1])
              }}
              className="absolute inset-0 border border-slate-200 rounded-full"
            />
            <motion.div
              style={{
                rotate: useTransform(springScroll, [0, 1], [0, -90]),
              }}
              className="absolute inset-8 sm:inset-12 md:inset-24 border border-dashed border-slate-300 rounded-full"
            />

            <div className="relative w-16 h-16 sm:w-24 sm:h-24 md:w-32 md:h-32 flex items-center justify-center bg-white rounded-full border border-slate-200 shadow-2xl z-20">
              {missions.map((m, i) => {
                const start = i * 0.33;
                const end = (i + 1) * 0.33;
                const opacity = useTransform(springScroll, [start, start + 0.1, end - 0.1, end], [0, 1, 1, 0]);
                const scale = useTransform(springScroll, [start, start + 0.15, end], [0.5, 1, 0.8]);

                return (
                  <motion.div
                    key={m.id}
                    style={{ opacity, scale }}
                    className="absolute inset-0 flex items-center justify-center"
                  >
                    <m.icon className="w-7 h-7 sm:w-10 sm:h-10 md:w-12 md:h-12" style={{ color: m.color }} />
                    <div className="absolute inset-0 blur-xl opacity-50" style={{ backgroundColor: m.color }}></div>
                  </motion.div>
                )
              })}
            </div>
          </div>

          {/* Text Cards — full-width on mobile with bottom-third anchoring,
              half-width left/right positioning on md+ */}
          <div className="relative z-20 w-full max-w-7xl px-4 sm:px-6 grid grid-cols-1 md:grid-cols-2 h-full pointer-events-none">
            {missions.map((m, i) => {
              const start = i * 0.33;
              const end = (i + 1) * 0.33;
              const opacity = useTransform(springScroll, [start, start + 0.1, end - 0.1, end], [0, 1, 1, 0]);
              const y = useTransform(springScroll, [start, start + 0.1, end], [100, 0, -100]);

              return (
                <motion.div
                  key={m.id}
                  style={{ opacity, y }}
                  className={`absolute flex flex-col justify-center
                    /* Mobile: center-bottom so it doesn't overlap the central icon */
                    bottom-[5%] left-4 right-4
                    /* md+: restore the original left/right split layout */
                    md:bottom-auto md:top-1/2 md:-translate-y-1/2
                    ${i % 2 === 0
                      ? 'md:left-4 md:right-auto md:text-left md:items-start'
                      : 'md:right-4 md:left-auto md:text-right md:items-end'}
                    md:max-w-sm lg:max-w-xl
                    p-6 sm:p-8 md:p-12
                    backdrop-blur-md rounded-3xl border border-slate-200 bg-white/80 pointer-events-auto shadow-sm`}
                >
                  <div className="flex items-center gap-3 mb-4 sm:mb-6">
                    <span className="text-xs font-mono text-slate-500 uppercase tracking-widest px-2 py-1 border border-slate-200 rounded">
                      {m.subtitle}
                    </span>
                    <div className="h-[1px] w-12 bg-slate-300"></div>
                  </div>

                  <h3 className="text-2xl sm:text-3xl md:text-5xl font-serif text-slate-900 mb-4 sm:mb-6 leading-[1.1]">
                    {m.title}
                  </h3>

                  <p className="text-sm sm:text-base md:text-lg text-slate-600 font-light leading-relaxed">
                    {m.desc}
                  </p>

                  <div className="mt-6 sm:mt-8 w-full h-1 bg-slate-100 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-white"
                      style={{ width: useTransform(springScroll, [start, end], ["0%", "100%"]), backgroundColor: m.color }}
                    />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Missions;