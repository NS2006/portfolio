"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function IntroGreeting() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const GREETING_KEY = "last_portfolio_visit";
    const COOL_DOWN = 10 * 60 * 1000; 
    
    const lastVisit = localStorage.getItem(GREETING_KEY);
    const now = Date.now();

    if (!lastVisit || now - parseInt(lastVisit) > COOL_DOWN) {
      setIsVisible(true);
      localStorage.setItem(GREETING_KEY, now.toString());

      const timer = setTimeout(() => {
        setIsVisible(false);
      }, 3500);

      return () => clearTimeout(timer);
    }
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1, ease: "easeInOut" }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950"
        >
          <div className="text-center px-6">
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.8 }}
            >
              <h1 className="text-3xl md:text-5xl font-bold tracking-tighter text-white mb-4">
                Welcome to my portfolio.
              </h1>
              <p className="text-blue-400 font-mono text-sm tracking-widest uppercase">
                Feel free to explore
              </p>
            </motion.div>
            
            {/* Animated Loading Line */}
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: "100%" }}
              transition={{ duration: 2.5, ease: "easeInOut" }}
              className="h-[1px] bg-blue-500 mt-8 mx-auto max-w-[200px]"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}