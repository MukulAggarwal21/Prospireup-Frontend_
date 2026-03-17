"use client";

import { motion } from "framer-motion";

function seededRandom(seed: number) {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
}

export default function FloatingBackground() {
  return (
    <>
      {[...Array(4)].map((_, i) => {
        const r1 = seededRandom(i * 7 + 1);
        const r2 = seededRandom(i * 7 + 2);
        const r3 = seededRandom(i * 7 + 3);
        const r4 = seededRandom(i * 7 + 4);
        const r5 = seededRandom(i * 7 + 5);

        const colors = [
          "rgba(59,130,246,0.04)",
          "rgba(99,102,241,0.035)",
          "rgba(59,130,246,0.025)",
          "rgba(99,102,241,0.03)",
        ];

        return (
          <motion.div
            key={`orb-${i}`}
            animate={{
              x: [0, (r1 - 0.5) * 40, 0],
              y: [0, (r2 - 0.5) * 30, 0],
              opacity: [0.6, 1, 0.6],
            }}
            transition={{
              duration: Number((r3 * 20 + 25).toFixed(2)),
              repeat: Infinity,
              delay: Number((r4 * 5).toFixed(2)),
              ease: "easeInOut",
            }}
            className="absolute rounded-full"
            style={{
              left: `${(r4 * 70 + 15).toFixed(2)}%`,
              top: `${(r5 * 70 + 15).toFixed(2)}%`,
              width: `${(r1 * 400 + 300).toFixed(0)}px`,
              height: `${(r2 * 400 + 300).toFixed(0)}px`,
              background: `radial-gradient(circle, ${colors[i]}, transparent 70%)`,
              filter: "blur(80px)",
            }}
          />
        );
      })}
    </>
  );
}