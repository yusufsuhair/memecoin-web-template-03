"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Flame, Zap, Rocket } from "lucide-react";

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const features = [
    { icon: Flame, text: "Pure Fire Energy", color: "from-orange-500 to-red-500" },
    { icon: Zap, text: "Lightning Fast", color: "from-amber-500 to-orange-500" },
    { icon: Rocket, text: "To The Moon", color: "from-yellow-500 to-amber-500" },
  ];

  return (
    <section id="about" className="py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-orange-500/5 to-transparent" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="grid md:grid-cols-2 gap-12 items-center"
        >
          {/* Text Content */}
          <div className="space-y-6">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
              transition={{ delay: 0.2, duration: 0.8 }}
            >
              <span className="inline-block px-4 py-2 rounded-full glass text-orange-400 text-sm font-semibold mb-4 border border-orange-500/30">
                About Us
              </span>
              <h2 className="text-4xl sm:text-5xl md:text-6xl font-display mb-6 fire-gradient"
                style={{ fontFamily: "var(--font-bangers)" }}
              >
                The Legend Begins
              </h2>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="space-y-4 text-lg text-white/80 leading-relaxed"
            >
              <p>
                In the depths of the crypto universe, where dreams are made and wallets are broken, 
                a <span className="text-orange-400 font-semibold">legend</span> was born. 
                [INSERT COIN NAME HERE] emerged from the chaos, not as a utility token, 
                not as a governance coin, but as pure, unadulterated <span className="text-amber-400 font-semibold">fire energy</span>.
              </p>
              <p>
                Born from the collective <span className="text-yellow-400 font-semibold">heat</span> of anons who had seen too many green candles and 
                not enough sleep, this coin represents everything that makes crypto beautiful: 
                irrational exuberance, diamond hands, and the unwavering belief that this time, 
                it's different.
              </p>
              <p>
                No roadmap? No problem. No utility? Who needs it. We're here for one thing and one thing only: 
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-amber-400 to-yellow-400 font-bold"> to the moon</span>. 🚀🔥
              </p>
            </motion.div>

            {/* Feature Pills */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="flex flex-wrap gap-3 mt-8"
            >
              {features.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                    transition={{ delay: 0.7 + index * 0.1 }}
                    whileHover={{ scale: 1.05, y: -2 }}
                    className={`px-4 py-2 rounded-full glass border-2 bg-gradient-to-r ${feature.color} bg-clip-padding`}
                    style={{
                      borderColor: `${feature.color.includes('orange') ? 'rgba(255, 107, 53, 0.5)' : feature.color.includes('amber') ? 'rgba(251, 191, 36, 0.5)' : 'rgba(252, 211, 77, 0.5)'}`,
                      boxShadow: `0 0 15px ${feature.color.includes('orange') ? 'rgba(255, 107, 53, 0.3)' : feature.color.includes('amber') ? 'rgba(251, 191, 36, 0.3)' : 'rgba(252, 211, 77, 0.3)'}`,
                    }}
                  >
                    <div className="flex items-center gap-2">
                      <Icon className="w-4 h-4 text-white" />
                      <span className="text-white text-sm font-medium">{feature.text}</span>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>

          {/* Image Placeholder with Modern Design */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="relative"
          >
            {/* Glow Effect */}
            <div className="absolute -inset-4 bg-gradient-to-r from-orange-500 via-amber-500 to-yellow-500 rounded-3xl blur-2xl opacity-30 animate-pulse" />
            
            {/* Main Card */}
            <div className="relative glass rounded-3xl p-8 border-2 border-orange-500/30 overflow-hidden">
              {/* Animated Background Gradient */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-br from-orange-500/20 via-amber-500/20 to-yellow-500/20"
                animate={{
                  backgroundPosition: ["0% 0%", "100% 100%"],
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  repeatType: "reverse",
                }}
              />
              
              <div className="relative z-10 text-center">
                <motion.div
                  animate={{ 
                    rotate: [0, 10, -10, 0],
                    scale: [1, 1.1, 1]
                  }}
                  transition={{ 
                    duration: 4,
                    repeat: Infinity,
                    repeatType: "reverse"
                  }}
                  className="text-8xl mb-4"
                >
                  🎭
                </motion.div>
                <div className="space-y-2">
                  <p className="text-white/80 text-sm font-semibold">Mascot Image Placeholder</p>
                  <p className="text-white/40 text-xs">Replace with your mascot image</p>
                </div>
                
                {/* Decorative Elements */}
                <div className="absolute top-4 right-4 w-2 h-2 bg-orange-400 rounded-full animate-ping" />
                <div className="absolute bottom-4 left-4 w-2 h-2 bg-amber-400 rounded-full animate-ping" style={{ animationDelay: "1s" }} />
                <div className="absolute top-1/2 right-4 w-2 h-2 bg-yellow-400 rounded-full animate-ping" style={{ animationDelay: "2s" }} />
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
