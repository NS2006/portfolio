"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { FaSyncAlt, FaGraduationCap, FaBriefcase } from "react-icons/fa";
import { EXPERIENCES } from "../constants/data";
import FadeIn from "./FadeIn";

const FlipImage = ({ images }: { images?: string[] }) => {
  const [isFlipped, setIsFlipped] = useState(false);
  
  const [frontIndex, setFrontIndex] = useState(0);
  const [backIndex, setBackIndex] = useState(1);
  const [isInitialized, setIsInitialized] = useState(false);

  useEffect(() => {
    if (images && images.length > 0 && !isInitialized) {
      const randomIndex = Math.floor(Math.random() * images.length);
      setFrontIndex(randomIndex);
      setBackIndex((randomIndex + 1) % images.length);
      setIsInitialized(true);
    }
  }, [images, isInitialized]);

  if (!images || images.length < 2) return null;

  const handleFlip = () => {
    if (!isFlipped) {
      setFrontIndex((backIndex + 1) % images.length);
    } else {
      setBackIndex((frontIndex + 1) % images.length);
    }
    setIsFlipped(!isFlipped);
  };

  return (
    <div 
      className="hidden md:block w-full max-w-[400px] perspective-1000 group cursor-pointer"
      onClick={handleFlip}
    >
      <motion.div
        whileHover={{ scale: 1.03 }}
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ 
          duration: 0.6, 
          type: "spring", 
          stiffness: 260, 
          damping: 20 
        }}
        className="relative w-full aspect-video preserve-3d shadow-xl group-hover:shadow-blue-500/10 transition-shadow duration-300"
      >

        <div className="absolute inset-0 backface-hidden rounded-2xl overflow-hidden border border-white/10 shadow-2xl bg-slate-800">
          <Image 
            src={images[frontIndex]} 
            alt="Documentation Front" 
            fill 
            className="object-cover opacity-90 group-hover:opacity-100 transition-opacity" 
          />
          <div className="absolute bottom-3 right-3 bg-slate-900/80 p-2 rounded-full text-blue-400 opacity-0 group-hover:opacity-100 transition-opacity z-20">
            <FaSyncAlt size={14} />
          </div>
        </div>

        <div className="absolute inset-0 backface-hidden rounded-2xl overflow-hidden border border-white/10 shadow-2xl rotate-y-180 bg-slate-800">
          <Image 
            src={images[backIndex]} 
            alt="Documentation Back" 
            fill 
            className="object-cover opacity-90 group-hover:opacity-100 transition-opacity" 
          />
          <div className="absolute bottom-3 left-3 bg-slate-900/80 p-2 rounded-full text-blue-400 opacity-0 group-hover:opacity-100 transition-opacity z-20">
            <FaSyncAlt size={14} />
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default function Experiences() {
  return (
    <section id="experiences" className="py-24 px-6 bg-slate-900/30">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold mb-20 tracking-tighter">My Journey</h2>

        <div className="space-y-32 relative before:absolute before:inset-y-0 before:left-4 md:before:left-1/2 before:w-0.5 before:bg-slate-800">
          {EXPERIENCES.map((exp, index) => {
            const isEven = index % 2 === 0;
            return (
              <FadeIn key={`${exp.company}-${exp.role}-${index}`} direction={isEven ? "right" : "left"}>
                <div className={`relative flex flex-col md:flex-row items-center gap-12 ${isEven ? 'md:flex-row-reverse' : ''}`}>
                  
                  <div className="absolute left-0 md:left-1/2 top-0 md:top-1/2 transform -translate-x-1/2 md:-translate-y-1/2 w-10 h-10 rounded-full bg-slate-950 border-4 border-slate-800 flex items-center justify-center z-10 text-blue-400 shadow-glow">
                    {exp.company.includes("University") ? <FaGraduationCap /> : <FaBriefcase />}
                  </div>

                  <div className="ml-12 md:ml-0 md:w-1/2 p-8 rounded-3xl border border-white/5 bg-slate-900/40 backdrop-blur-md">
                    <span className="text-sm font-mono text-blue-500">{exp.period}</span>
                    <h3 className="text-2xl font-bold mt-2">{exp.role}</h3>
                    <p className="text-slate-400 mb-4">{exp.company}</p>
                    <ul className="space-y-2 text-slate-300 text-sm text-justify">
                      {exp.description.map(item => <li key={item}>• {item}</li>)}
                    </ul>
                  </div>

                  <div className="md:w-1/2 flex justify-center">
                    <FlipImage images={exp.images} />
                  </div>

                </div>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}