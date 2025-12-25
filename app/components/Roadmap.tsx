"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Rocket, Megaphone, TrendingUp, Flame } from "lucide-react";

const Roadmap = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const phases = [
    {
      phase: "Phase 1",
      title: "Launch",
      icon: Rocket,
      gradient: "from-orange-500 to-red-500",
      items: [
        "Token deployment on Solana/Ethereum",
        "Liquidity pool creation",
        "Community building",
        "Initial marketing push",
      ],
    },
    {
      phase: "Phase 2",
      title: "Marketing",
      icon: Megaphone,
      gradient: "from-amber-500 to-orange-500",
      items: [
        "Influencer partnerships",
        "Social media campaigns",
        "Community contests and giveaways",
        "Memes and viral content",
      ],
    },
    {
      phase: "Phase 3",
      title: "CEX Listings",
      icon: TrendingUp,
      gradient: "from-yellow-500 to-amber-500",
      items: [
        "Tier 1 exchange listings",
        "Increased liquidity",
        "Global expansion",
        "To the moon! 🚀",
      ],
    },
  ];

  return (
    <section id="roadmap" className="py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-orange-500/5 to-transparent" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
        >
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-4xl sm:text-5xl md:text-6xl font-display mb-16 text-center fire-gradient"
            style={{ fontFamily: "var(--font-bangers)" }}
          >
            Roadmap
          </motion.h2>

          <div className="relative">
            {/* Timeline Line (Desktop) */}
            <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 h-full w-1">
              <motion.div
                initial={{ height: 0 }}
                animate={isInView ? { height: "100%" } : { height: 0 }}
                transition={{ duration: 1.5, delay: 0.5 }}
                className="w-full bg-gradient-to-b from-orange-500 via-amber-500 to-yellow-500 rounded-full"
                style={{
                  boxShadow: "0 0 20px rgba(255, 107, 53, 0.5)",
                }}
              />
            </div>

            <div className="space-y-12 md:space-y-24">
              {phases.map((phase, index) => {
                const Icon = phase.icon;
                const isEven = index % 2 === 0;

                return (
                  <motion.div
                    key={phase.phase}
                    initial={{ opacity: 0, y: 50 }}
                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
                    transition={{ delay: 0.3 + index * 0.2, duration: 0.8 }}
                    className={`relative flex flex-col md:flex-row items-center gap-8 ${
                      isEven ? "md:flex-row" : "md:flex-row-reverse"
                    }`}
                  >
                    {/* Timeline Dot */}
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={isInView ? { scale: 1 } : { scale: 0 }}
                      transition={{ delay: 0.5 + index * 0.2, duration: 0.5, type: "spring" }}
                      className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-8 h-8 rounded-full border-4 border-[#0f0a0a] z-10"
                      style={{
                        background: `linear-gradient(135deg, ${phase.gradient.replace('from-', '').replace(' to-', ', ')})`,
                        boxShadow: `0 0 20px ${phase.gradient.includes('orange') ? 'rgba(255, 107, 53, 0.8)' : phase.gradient.includes('amber') ? 'rgba(251, 191, 36, 0.8)' : 'rgba(252, 211, 77, 0.8)'}`,
                      }}
                    >
                      <Flame className="w-4 h-4 text-white absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2" />
                    </motion.div>

                    {/* Card */}
                    <motion.div
                      whileHover={{ scale: 1.02, y: -5 }}
                      className={`w-full md:w-5/12 glass rounded-2xl p-6 md:p-8 border-2 relative overflow-hidden ${
                        isEven
                          ? "md:mr-auto border-orange-500/30"
                          : "md:ml-auto border-amber-500/30"
                      }`}
                      style={{
                        borderColor: `${phase.gradient.includes('orange') ? 'rgba(255, 107, 53, 0.3)' : phase.gradient.includes('amber') ? 'rgba(251, 191, 36, 0.3)' : 'rgba(252, 211, 77, 0.3)'}`,
                        boxShadow: `0 0 30px ${phase.gradient.includes('orange') ? 'rgba(255, 107, 53, 0.2)' : phase.gradient.includes('amber') ? 'rgba(251, 191, 36, 0.2)' : 'rgba(252, 211, 77, 0.2)'}`,
                      }}
                    >
                      {/* Gradient Background */}
                      <div className={`absolute inset-0 bg-gradient-to-br ${phase.gradient} opacity-0 hover:opacity-10 transition-opacity`} />
                      
                      <div className="relative z-10">
                        <div className="flex items-center gap-4 mb-6">
                          <motion.div
                            whileHover={{ rotate: 360, scale: 1.1 }}
                            transition={{ duration: 0.5 }}
                            className={`w-14 h-14 rounded-xl bg-gradient-to-br ${phase.gradient} flex items-center justify-center shadow-lg`}
                            style={{
                              boxShadow: `0 0 20px ${phase.gradient.includes('orange') ? 'rgba(255, 107, 53, 0.5)' : phase.gradient.includes('amber') ? 'rgba(251, 191, 36, 0.5)' : 'rgba(252, 211, 77, 0.5)'}`,
                            }}
                          >
                            <Icon className="w-7 h-7 text-white" />
                          </motion.div>
                          <div>
                            <p className="text-sm text-white/50 font-semibold uppercase tracking-wider">{phase.phase}</p>
                            <h3
                              className="text-2xl md:text-3xl font-bold fire-gradient"
                            >
                              {phase.title}
                            </h3>
                          </div>
                        </div>
                        <ul className="space-y-3 mt-6">
                          {phase.items.map((item, itemIndex) => (
                            <motion.li
                              key={itemIndex}
                              initial={{ opacity: 0, x: -10 }}
                              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -10 }}
                              transition={{ delay: 0.6 + index * 0.2 + itemIndex * 0.1 }}
                              className="flex items-start gap-3 text-white/80"
                            >
                              <motion.span
                                initial={{ scale: 0 }}
                                animate={isInView ? { scale: 1 } : { scale: 0 }}
                                transition={{ delay: 0.7 + index * 0.2 + itemIndex * 0.1 }}
                                className="text-orange-400 mt-1.5 text-xl"
                              >
                                🔥
                              </motion.span>
                              <span className="flex-1">{item}</span>
                            </motion.li>
                          ))}
                        </ul>
                      </div>
                    </motion.div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Roadmap;
