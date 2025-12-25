"use client";

import { motion } from "framer-motion";
import { Twitter, Send, TrendingUp, Flame } from "lucide-react";

const Footer = () => {
  const socialLinks = [
    { icon: Twitter, label: "Twitter/X", href: "https://twitter.com", color: "from-orange-500 to-red-500" },
    { icon: Send, label: "Telegram", href: "https://t.me", color: "from-amber-500 to-orange-500" },
    { icon: TrendingUp, label: "DexScreener", href: "https://dexscreener.com", color: "from-yellow-500 to-amber-500" },
  ];

  return (
    <footer className="relative py-16 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-orange-500/5 to-transparent" />
      
      {/* Border */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-orange-500/50 to-transparent" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="space-y-8"
        >
          {/* Logo and Social Links */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            {/* Logo */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="flex items-center gap-3"
            >
              <motion.div
                animate={{
                  boxShadow: [
                    "0 0 20px rgba(255, 107, 53, 0.5)",
                    "0 0 30px rgba(251, 191, 36, 0.7)",
                    "0 0 20px rgba(255, 107, 53, 0.5)",
                  ],
                }}
                transition={{ duration: 2, repeat: Infinity }}
                className="w-12 h-12 bg-gradient-to-br from-orange-600 via-amber-500 to-yellow-400 rounded-xl flex items-center justify-center"
              >
                <Flame className="w-7 h-7 text-white" />
              </motion.div>
              <div>
                <h3 className="text-2xl font-display bg-gradient-to-r from-orange-400 via-amber-400 to-yellow-400 bg-clip-text text-transparent font-bold"
                  style={{ fontFamily: "var(--font-bangers)" }}
                >
                  $[INSERT TICKER HERE]
                </h3>
                <p className="text-white/50 text-sm">To the moon! 🚀🔥</p>
              </div>
            </motion.div>

            {/* Social Links */}
            <div className="flex items-center gap-4">
              {socialLinks.map((social, index) => {
                const Icon = social.icon;
                return (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, scale: 0 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ scale: 1.15, y: -3, rotate: 5 }}
                    whileTap={{ scale: 0.95 }}
                    className={`w-12 h-12 rounded-xl glass flex items-center justify-center hover:shadow-lg transition-all bg-gradient-to-br ${social.color} opacity-80 hover:opacity-100 border-2 border-transparent hover:border-orange-500/50`}
                    style={{
                      boxShadow: "0 0 20px rgba(255, 107, 53, 0.3)",
                    }}
                    aria-label={social.label}
                  >
                    <Icon className="w-5 h-5 text-white" />
                  </motion.a>
                );
              })}
            </div>
          </div>

          {/* Copyright and Disclaimer */}
          <div className="pt-8 border-t border-white/10 space-y-4 text-center">
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-white/60 text-sm"
            >
              © {new Date().getFullYear()} [INSERT COIN NAME HERE]. All rights reserved.
            </motion.p>
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="text-white/40 text-xs max-w-3xl mx-auto leading-relaxed"
            >
              <strong className="text-white/60">Disclaimer:</strong> This is a memecoin with no intrinsic value or expectation of financial return. 
              This is not an investment. DYOR (Do Your Own Research). The coin is for entertainment purposes only. 
              Not financial advice. Invest at your own risk. You may lose all of your money.
            </motion.p>
          </div>

          {/* Decorative Elements */}
          <div className="flex justify-center gap-2 pt-4">
            {[...Array(5)].map((_, i) => (
              <motion.div
                key={i}
                className="w-2 h-2 rounded-full bg-gradient-to-r from-orange-500 to-amber-500"
                animate={{
                  scale: [1, 1.5, 1],
                  opacity: [0.5, 1, 0.5],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: i * 0.2,
                }}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
