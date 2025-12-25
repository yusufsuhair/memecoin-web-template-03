"use client";

import { motion } from "framer-motion";

const Marquee = () => {
  const ticker = "$[INSERT TICKER HERE]";
  const items = Array(15).fill(ticker);

  return (
    <section className="relative py-12 overflow-hidden">
      {/* Gradient Overlays */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#0f0a0a] via-transparent to-[#0f0a0a] z-10 pointer-events-none" />
      
      <div className="relative">
        {/* First Marquee - Forward */}
        <motion.div
          className="flex whitespace-nowrap"
          animate={{
            x: [0, -100 * items.length + "%"],
          }}
          transition={{
            x: {
              repeat: Infinity,
              repeatType: "loop",
              duration: 30,
              ease: "linear",
            },
          }}
        >
          {[...items, ...items].map((item, index) => (
            <motion.div
              key={`forward-${index}`}
              className="text-4xl sm:text-5xl md:text-6xl font-display px-8 inline-flex items-center gap-4"
              style={{ fontFamily: "var(--font-bangers)" }}
            >
              <span className="bg-gradient-to-r from-orange-400 via-amber-400 to-yellow-400 bg-clip-text text-transparent">
                {item}
              </span>
              <span className="text-2xl">🔥</span>
              <span className="bg-gradient-to-r from-amber-400 via-yellow-400 to-orange-400 bg-clip-text text-transparent">
                🚀
              </span>
              <span className="text-2xl">•</span>
              <span className="bg-gradient-to-r from-yellow-400 via-orange-400 to-red-400 bg-clip-text text-transparent">
                🌙
              </span>
              <span className="text-2xl">•</span>
            </motion.div>
          ))}
        </motion.div>

        {/* Second Marquee - Reverse (for layered effect) */}
        <motion.div
          className="flex whitespace-nowrap mt-4"
          animate={{
            x: [-100 * items.length + "%", 0],
          }}
          transition={{
            x: {
              repeat: Infinity,
              repeatType: "loop",
              duration: 35,
              ease: "linear",
            },
          }}
        >
          {[...items, ...items].map((item, index) => (
            <motion.div
              key={`reverse-${index}`}
              className="text-3xl sm:text-4xl md:text-5xl font-display px-8 inline-flex items-center gap-4 opacity-60"
              style={{ fontFamily: "var(--font-bangers)" }}
            >
              <span className="bg-gradient-to-r from-red-400 via-orange-400 to-amber-400 bg-clip-text text-transparent">
                💎
              </span>
              <span className="text-xl">•</span>
              <span className="bg-gradient-to-r from-orange-400 via-amber-400 to-yellow-400 bg-clip-text text-transparent">
                {item}
              </span>
              <span className="text-xl">⚡</span>
              <span className="text-xl">•</span>
              <span className="bg-gradient-to-r from-amber-400 via-yellow-400 to-orange-400 bg-clip-text text-transparent">
                ⭐
              </span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Marquee;
