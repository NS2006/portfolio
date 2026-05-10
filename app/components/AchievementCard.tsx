"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { FaFilePdf, FaExternalLinkAlt } from "react-icons/fa";
import { Achievement } from "../../types/index";

interface Props {
  achievement: Achievement;
  delay?: number;
}

export default function AchievementCard({ achievement, delay = 0 }: Props) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const images = achievement.images || [];
  const hasMultipleImages = images.length > 1;

  useEffect(() => {
    if (!hasMultipleImages) return;

    const timer = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % images.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [hasMultipleImages, images.length]);

  const openCertificate = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (achievement.certificate) {
      window.open(achievement.certificate, "_blank", "noopener,noreferrer");
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: delay }}
      className="relative group p-8 rounded-3xl bg-slate-900/40 border border-white/5 backdrop-blur-md overflow-hidden hover:border-blue-500/20 transition-all duration-500 flex flex-col md:flex-row gap-8"
    >
      <div className="absolute -top-12 -right-12 w-48 h-48 bg-blue-600/5 blur-[100px] group-hover:bg-blue-600/15 transition-all pointer-events-none" />

      <div className="flex-1 flex flex-col justify-between order-2 md:order-1">
        <div>
          <div className="flex items-center gap-4 mb-4">
            <div className="p-3 rounded-2xl bg-blue-500/10 border border-blue-500/20 text-xl text-blue-400 group-hover:scale-110 transition-transform duration-500">
              {achievement.icon}
            </div>
            <p className="text-sm text-slate-400 font-medium tracking-wide">{achievement.org}</p>
          </div>

          <span className="text-[10px] font-mono uppercase tracking-[0.3em] text-blue-500 mb-2 block">
            {achievement.date}
          </span>
          <h3 className="text-2xl md:text-3xl font-bold tracking-tight mb-3 group-hover:text-white transition-colors">
            {achievement.title}
          </h3>
          <p className="text-slate-400 text-sm md:text-base leading-relaxed max-w-xl text-justify">
            {achievement.description}
          </p>
        </div>

        <button
          onClick={openCertificate}
          className="mt-8 flex items-center gap-3 w-fit px-6 py-3 bg-white/5 hover:bg-blue-600 border border-white/10 hover:border-blue-500 rounded-xl text-sm font-semibold transition-all duration-300 group/btn cursor-pointer"
        >
          <FaFilePdf className="text-blue-400 group-hover/btn:text-white transition-colors" />
          <span>View Official Certificate</span>
          <FaExternalLinkAlt size={10} className="opacity-50 group-hover/btn:opacity-100" />
        </button>
      </div>

      <div className="relative aspect-video md:aspect-[4/3] w-full md:w-[400px] rounded-2xl overflow-hidden border border-white/10 shadow-2xl order-1 md:order-2 bg-slate-800 flex-shrink-0">

        <AnimatePresence mode="wait">
          {images.length > 0 ? (
            <motion.div
              key={currentImageIndex}
              initial={{ opacity: 0, filter: "blur(5px)" }}
              animate={{ opacity: 1, filter: "blur(0px)" }}
              exit={{ opacity: 0, filter: "blur(5px)" }}
              transition={{ duration: 0.7, ease: "easeInOut" }}
              className="absolute inset-0 w-full h-full"
            >
              <Image
                src={images[currentImageIndex]}
                alt={`${achievement.title} - View ${currentImageIndex + 1}`}
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
              />
            </motion.div>
          ) : (
            <div className="absolute inset-0 flex items-center justify-center text-slate-700 text-xs font-mono">
              [ NO IMAGE ]
            </div>
          )}
        </AnimatePresence>

        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 to-transparent opacity-60 z-10 pointer-events-none" />
      </div>
    </motion.div>
  );
}