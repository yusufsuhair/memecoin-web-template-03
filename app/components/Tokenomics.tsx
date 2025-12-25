"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { CheckCircle, XCircle, Coins, TrendingUp, Lock, Flame } from "lucide-react";

const Tokenomics = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const totalSupply = "1,000,000,000";
  const tax = "0/0";
  const liquidityBurned = true;

  // Token distribution data
  const tokenDistribution = [
    { label: "Public Sale", value: 80, color: "#ff6b35", icon: Coins },
    { label: "Liquidity", value: 15, color: "#fbbf24", icon: TrendingUp },
    { label: "Team", value: 5, color: "#fcd34d", icon: Lock },
  ];

  const stats = [
    {
      icon: Coins,
      label: "Total Supply",
      value: totalSupply,
      subtext: "Tokens",
      color: "from-orange-500 to-red-500",
    },
    {
      icon: TrendingUp,
      label: "Tax",
      value: `${tax}%`,
      subtext: "Buy/Sell Tax",
      color: "from-amber-500 to-orange-500",
    },
    {
      icon: liquidityBurned ? CheckCircle : XCircle,
      label: "Liquidity",
      value: liquidityBurned ? "Burned 🔥" : "Not Burned",
      subtext: liquidityBurned ? "Liquidity is locked forever" : "Liquidity not locked",
      color: liquidityBurned ? "from-green-500 to-emerald-500" : "from-red-500 to-orange-500",
      status: liquidityBurned,
    },
  ];

  return (
    <section id="tokenomics" className="py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background Gradient */}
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
            className="text-4xl sm:text-5xl md:text-6xl font-display mb-12 text-center fire-gradient"
            style={{ fontFamily: "var(--font-bangers)" }}
          >
            Tokenomics
          </motion.h2>

          <div className="grid md:grid-cols-2 gap-8 lg:gap-12 items-start">
            {/* Stats Cards */}
            <div className="space-y-6">
              {stats.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, x: -30 }}
                    animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
                    transition={{ delay: 0.3 + index * 0.1, duration: 0.8 }}
                    whileHover={{ scale: 1.02, y: -2 }}
                    className="glass rounded-2xl p-6 border-2 border-orange-500/30 hover:border-orange-500/50 transition-all relative overflow-hidden group"
                    style={{
                      boxShadow: "0 0 20px rgba(255, 107, 53, 0.2)",
                    }}
                  >
                    {/* Gradient Background on Hover */}
                    <div className={`absolute inset-0 bg-gradient-to-br ${stat.color} opacity-0 group-hover:opacity-10 transition-opacity`} />
                    
                    <div className="relative z-10">
                      <div className="flex items-center gap-4 mb-4">
                        <motion.div
                          whileHover={{ rotate: 360 }}
                          transition={{ duration: 0.5 }}
                          className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center`}
                          style={{
                            boxShadow: `0 0 20px ${stat.color.includes('orange') ? 'rgba(255, 107, 53, 0.5)' : stat.color.includes('amber') ? 'rgba(251, 191, 36, 0.5)' : 'rgba(239, 68, 68, 0.5)'}`,
                          }}
                        >
                          <Icon className="w-6 h-6 text-white" />
                        </motion.div>
                        <h3 className="text-xl font-semibold text-orange-300">{stat.label}</h3>
                      </div>
                      <p className={`text-3xl font-bold mb-2 ${
                        stat.status === false ? 'text-red-400' : 
                        stat.status === true ? 'text-green-400' : 
                        'text-white'
                      }`}>
                        {stat.value}
                      </p>
                      <p className="text-sm text-white/50">{stat.subtext}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Distribution Chart */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="glass rounded-2xl p-8 border-2 border-orange-500/30"
              style={{
                boxShadow: "0 0 30px rgba(255, 107, 53, 0.2)",
              }}
            >
              <h3 className="text-2xl font-semibold mb-8 text-center fire-gradient">Distribution</h3>
              
              {/* Modern Pie Chart */}
              <div className="relative w-64 h-64 mx-auto mb-8">
                <svg className="transform -rotate-90" viewBox="0 0 200 200">
                  {tokenDistribution.map((item, index) => {
                    const previousValue = tokenDistribution
                      .slice(0, index)
                      .reduce((acc, curr) => acc + curr.value, 0);
                    const offset = (previousValue / 100) * 628.32;
                    const strokeDasharray = (item.value / 100) * 628.32;
                    
                    return (
                      <motion.circle
                        key={item.label}
                        cx="100"
                        cy="100"
                        r="80"
                        fill="none"
                        stroke={item.color}
                        strokeWidth="40"
                        strokeLinecap="round"
                        initial={{ strokeDasharray: "0 628.32" }}
                        animate={isInView ? { strokeDasharray: `${strokeDasharray} 628.32` } : { strokeDasharray: "0 628.32" }}
                        transition={{ delay: 0.5 + index * 0.2, duration: 1.5, ease: "easeOut" }}
                        strokeDashoffset={-offset}
                        style={{
                          filter: `drop-shadow(0 0 8px ${item.color}80)`,
                        }}
                      />
                    );
                  })}
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-4xl font-bold fire-gradient">100%</div>
                    <div className="text-sm text-white/50">Allocated</div>
                  </div>
                </div>
              </div>

              {/* Legend */}
              <div className="space-y-4">
                {tokenDistribution.map((item, index) => {
                  const Icon = item.icon;
                  return (
                    <motion.div
                      key={item.label}
                      initial={{ opacity: 0, x: 20 }}
                      animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 20 }}
                      transition={{ delay: 0.7 + index * 0.1, duration: 0.5 }}
                      whileHover={{ x: 5 }}
                      className="flex items-center justify-between p-3 rounded-lg glass border-2 border-transparent hover:border-orange-500/30 transition-all"
                    >
                      <div className="flex items-center gap-3">
                        <motion.div
                          whileHover={{ rotate: 360 }}
                          transition={{ duration: 0.5 }}
                          className="w-5 h-5 rounded-lg flex items-center justify-center"
                          style={{ 
                            backgroundColor: `${item.color}40`,
                            boxShadow: `0 0 10px ${item.color}60`,
                          }}
                        >
                          <Icon className="w-3 h-3" style={{ color: item.color }} />
                        </motion.div>
                        <span className="text-white/80 font-medium">{item.label}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span 
                          className="text-lg font-bold"
                          style={{ color: item.color }}
                        >
                          {item.value}%
                        </span>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Tokenomics;
