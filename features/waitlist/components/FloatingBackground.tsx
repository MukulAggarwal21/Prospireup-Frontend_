"use client";

import { motion } from "framer-motion";
import { Star, Sparkles } from "lucide-react";

// deterministic random
function seededRandom(seed: number) {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
}

export default function FloatingBackground() {
  return (
    <>
      {/* Royal Icons */}
      {[...Array(15)].map((_, i) => {
        const Icon = i % 2 === 0 ? Star : Sparkles;

        const r1 = seededRandom(i * 7 + 1);
        const r2 = seededRandom(i * 7 + 2);
        const r3 = seededRandom(i * 7 + 3);
        const r4 = seededRandom(i * 7 + 4);
        const r5 = seededRandom(i * 7 + 5);
        const r6 = seededRandom(i * 7 + 6);

        return (
          <motion.div
            key={`royal-${i}`}
            initial={{ opacity: 0, y: 50 }}
            animate={{
              opacity: [0, 0.6, 0],
              y: [r1 * 50, -50],
              rotate: [0, 45, 0],
              scale: [0.8, 1, 0.8],
            }}
            transition={{
              duration: Number((r2 * 10 + 20).toFixed(2)),
              repeat: Infinity,
              delay: Number((r3 * 15).toFixed(2)),
              ease: "easeInOut",
            }}
            className="absolute text-amber-500/50"
            style={{
              left: `${(r4 * 90 + 5).toFixed(2)}%`,
              top: `${(r5 * 90 + 5).toFixed(2)}%`,
            }}
          >
            <Icon size={Number((r6 * 10 + 14).toFixed(2))} strokeWidth={1} />
          </motion.div>
        );
      })}

      {/* Dust Particles */}
      {[...Array(25)].map((_, i) => {
        const d1 = seededRandom(i * 4 + 100);
        const d2 = seededRandom(i * 4 + 101);
        const d3 = seededRandom(i * 4 + 102);
        const d4 = seededRandom(i * 4 + 103);

        return (
          <motion.div
            key={`dust-${i}`}
            initial={{ opacity: 0 }}
            animate={{
              opacity: [0, 0.6, 0],
              y: [0, -30],
            }}
            transition={{
              duration: Number((d1 * 5 + 10).toFixed(2)),
              repeat: Infinity,
              delay: Number((d2 * 10).toFixed(2)),
              ease: "easeInOut",
            }}
            className="absolute w-[3px] h-[3px] bg-slate-400/30 rounded-full"
            style={{
              left: `${(d3 * 100).toFixed(2)}%`,
              top: `${(d4 * 100).toFixed(2)}%`,
            }}
          />
        );
      })}
    </>
  );
}