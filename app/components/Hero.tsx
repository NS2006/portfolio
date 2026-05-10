"use client";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { PERSONAL_INFO } from "../constants/data";
import { FaArrowRight } from "react-icons/fa";
import { useState, useEffect } from "react";

export default function Hero() {
  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement, MouseEvent>, href: string) => {
    e.preventDefault();
    const targetId = href.replace("#", "");
    const elem = document.getElementById(targetId);
    
    if (elem) {
      const offset = 100;
      const elementPosition = elem.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  const highlightText = (text: string) => {
    const keywords = [
      "BINUS University", 
      "Korea University", 
      "Best Performing Part-Time Lab Assistant", 
      "Mentor Scholarship",
      "Lab Assistant",
      "HIMTI and KMBD organizations",
      "3.95 GPA"
    ];
    
    const regex = new RegExp(`(${keywords.join("|")})`, "gi");
    const parts = text.split(regex);

    return parts.map((part, i) => 
      keywords.some(keyword => keyword.toLowerCase() === part.toLowerCase()) ? (
        <span key={i} className="text-white font-semibold">{part}</span>
      ) : (
        part
      )
    );
  };

  const [index, setIndex] = useState(0);
  const images = PERSONAL_INFO.profilePics;

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 10000);
    return () => clearInterval(timer);
  }, [images.length]);

  return (
    <section className="pt-32 pb-20 px-6 max-w-5xl mx-auto">
      <div className="flex flex-col md:flex-row items-center gap-12">
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="relative w-56 h-56 md:w-80 md:h-80 flex-shrink-0"
        >
          <div className="absolute inset-0 bg-blue-600 rounded-2xl rotate-6 z-0 opacity-20 shadow-[0_0_30px_rgba(37,99,235,0.2)]" />
          
          <div className="relative z-10 w-full h-full rounded-2xl overflow-hidden border-2 border-white/10 shadow-2xl bg-slate-900">
            <AnimatePresence mode="wait">
              <motion.div
                key={index}
                initial={{ opacity: 0, filter: "blur(10px)" }}
                animate={{ opacity: 1, filter: "blur(0px)" }}
                exit={{ opacity: 0, filter: "blur(10px)" }}
                transition={{ duration: 0.8, ease: "easeInOut" }}
                className="absolute inset-0 w-full h-full"
              >
                <Image 
                  src={images[index]} 
                  alt={PERSONAL_INFO.name}
                  fill
                  className="object-cover"
                  priority
                />
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>

        <div className="flex-1 text-center md:text-left">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <span className="text-blue-400 font-mono text-sm mb-2 block uppercase tracking-widest flex items-center gap-2 justify-center md:justify-start">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
              </span>
              {PERSONAL_INFO.statusLabel}: {PERSONAL_INFO.location}
            </span>

            <h1 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight">
              I'm <span className="text-white">{PERSONAL_INFO.name}</span>.
            </h1>

            <p className="text-slate-400 text-lg mb-8 leading-relaxed whitespace-pre-line text-justify">
              {highlightText(PERSONAL_INFO.bio)}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <a 
                href="#projects" 
                onClick={(e) => handleScrollTo(e, "#projects")}
                className="bg-blue-600 hover:bg-blue-500 text-white px-8 py-3 rounded-xl font-semibold flex items-center justify-center gap-2 transition-all"
              >
                View My Projects <FaArrowRight size={14} />
              </a>

              <a 
                href="#cv" 
                onClick={(e) => handleScrollTo(e, "#cv")}
                className="bg-white/5 hover:bg-white/10 text-white border border-white/10 px-8 py-3 rounded-xl font-semibold flex items-center justify-center gap-2 transition-all"
              >
                View My CV <FaArrowRight size={14} className="rotate-90" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}