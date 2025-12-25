"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Copy, Check, Twitter, Send, TrendingUp, Flame } from "lucide-react";
import { toast } from "sonner";

const Hero = () => {
  const [copied, setCopied] = useState(false);
  const contractAddress = "0x0000000000000000000000000000000000000000"; // Replace with actual CA

  const copyToClipboard = () => {
    navigator.clipboard.writeText(contractAddress);
    setCopied(true);
    toast.success("Contract address copied to clipboard!", {
      duration: 2000,
    });
    setTimeout(() => setCopied(false), 2000);
  };

  const socialLinks = [
    { icon: Twitter, label: "Twitter/X", href: "https://twitter.com", color: "from-orange-500 to-red-500" },
    { icon: Send, label: "Telegram", href: "https://t.me", color: "from-amber-500 to-orange-500" },
    { icon: TrendingUp, label: "DexScreener", href: "https://dexscreener.com", color: "from-yellow-500 to-amber-500" },
  ];

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Animated Fire Particles */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(30)].map((_, i) => {
          const randomX = Math.random() * 100;
          const randomY = Math.random() * 100;
          const delay = Math.random() * 2;
          return (
            <motion.div
              key={i}
              className="absolute w-1 h-1 rounded-full bg-gradient-to-r from-orange-500 to-yellow-500"
              initial={{
                x: `${randomX}%`,
                y: `${randomY}%`,
                opacity: 0.3,
              }}
              animate={{
                y: [`${randomY}%`, `${Math.max(0, randomY - 20)}%`],
                opacity: [0.3, 0.8, 0.3],
                scale: [1, 1.5, 1],
              }}
              transition={{
                duration: 3 + Math.random() * 2,
                repeat: Infinity,
                delay: delay,
                ease: "easeOut",
              }}
            />
          );
        })}
      </div>

      {/* Fire Gradient Orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-orange-500/30 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-amber-500/30 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "1s" }} />
      <div className="absolute top-1/2 right-1/3 w-72 h-72 bg-red-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "2s" }} />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Flame Icon */}
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          animate={{ 
            opacity: 1, 
            scale: [1, 1.15, 1],
          }}
          transition={{ 
            opacity: { duration: 1 },
            scale: { duration: 2, repeat: Infinity, repeatDelay: 2 }
          }}
          className="mb-8 flex justify-center"
        >
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-orange-500 via-amber-500 to-yellow-500 rounded-full blur-2xl opacity-60 animate-pulse" />
            <motion.div
              animate={{
                rotate: [0, 5, -5, 0],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="relative w-32 h-32 sm:w-40 sm:h-40 bg-gradient-to-br from-orange-600 via-amber-500 to-yellow-400 rounded-3xl flex items-center justify-center shadow-2xl transform"
              style={{
                boxShadow: "0 0 60px rgba(255, 107, 53, 0.6)",
              }}
            >
              <Flame className="w-16 h-16 sm:w-20 sm:h-20 text-white" />
            </motion.div>
          </div>
        </motion.div>

        {/* Main Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="text-5xl sm:text-6xl md:text-8xl lg:text-9xl font-display mb-6 fire-gradient"
          style={{ 
            fontFamily: "var(--font-bangers)", 
            letterSpacing: "0.05em",
            textShadow: "0 0 40px rgba(255, 107, 53, 0.5)",
            filter: "drop-shadow(0 0 30px rgba(251, 191, 36, 0.4))",
          }}
        >
          [INSERT COIN NAME HERE]
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="inline-flex items-center gap-3 px-8 py-4 rounded-full glass mb-4 border-2 border-orange-500/30"
        >
          <span className="text-2xl sm:text-3xl md:text-4xl font-display bg-gradient-to-r from-orange-400 via-amber-400 to-yellow-400 bg-clip-text text-transparent font-bold">
            $[INSERT TICKER HERE]
          </span>
          <motion.span
            animate={{ 
              scale: [1, 1.3, 1],
              rotate: [0, 180, 360]
            }}
            transition={{ duration: 2, repeat: Infinity }}
            className="text-3xl"
          >
            🔥
          </motion.span>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="text-lg sm:text-xl text-white/70 mb-12 max-w-2xl mx-auto leading-relaxed"
        >
          The most <span className="text-orange-400 font-semibold">fiery</span> memecoin on the blockchain. 
          No utility, just pure <span className="text-amber-400 font-semibold">heat</span> and 
          <span className="text-yellow-400 font-semibold"> moon energy</span>. 🚀🔥🌙
        </motion.p>

        {/* Contract Address Box */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="mb-12"
        >
          <div 
            className="inline-flex items-center gap-3 glass rounded-xl px-8 py-4 hover:bg-white/10 transition-all cursor-pointer group border-2 border-transparent hover:border-orange-500/50"
            onClick={copyToClipboard}
            style={{
              animation: "neon-border 3s ease-in-out infinite",
            }}
          >
            <code className="text-sm sm:text-base bg-gradient-to-r from-orange-400 to-amber-400 bg-clip-text text-transparent font-mono font-semibold">
              {contractAddress.slice(0, 6)}...{contractAddress.slice(-4)}
            </code>
            {copied ? (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
              >
                <Check className="w-5 h-5 text-green-400" />
              </motion.div>
            ) : (
              <Copy className="w-5 h-5 text-white/50 group-hover:text-orange-400 transition-colors" />
            )}
          </div>
        </motion.div>

        {/* Social Links */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="flex justify-center gap-6 flex-wrap"
        >
          {socialLinks.map((social, index) => {
            const Icon = social.icon;
            return (
              <motion.a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.15, y: -5, rotate: [0, -10, 10, 0] }}
                whileTap={{ scale: 0.95 }}
                initial={{ opacity: 0, y: 20, rotate: -10 }}
                animate={{ opacity: 1, y: 0, rotate: 0 }}
                transition={{ delay: 1 + index * 0.1, duration: 0.5 }}
                className={`w-14 h-14 sm:w-16 sm:h-16 glass rounded-xl flex items-center justify-center hover:shadow-lg transition-all bg-gradient-to-br ${social.color} opacity-80 hover:opacity-100 border-2 border-transparent hover:border-orange-500/50`}
                style={{
                  boxShadow: "0 0 20px rgba(255, 107, 53, 0.3)",
                }}
                aria-label={social.label}
              >
                <Icon className="w-6 h-6 sm:w-7 sm:h-7 text-white" />
              </motion.a>
            );
          })}
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="flex flex-col items-center gap-2"
        >
          <span className="text-white/50 text-sm">Scroll</span>
          <div className="w-6 h-10 border-2 border-orange-500/50 rounded-full flex justify-center relative overflow-hidden">
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-1.5 h-3 bg-gradient-to-b from-orange-400 to-amber-400 rounded-full mt-2"
            />
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
