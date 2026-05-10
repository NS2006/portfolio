"use client";
import { useEffect, useState } from "react";
import { motion, useSpring, useMotionValue } from "framer-motion";

export default function CustomCursor() {
  const [isClicked, setIsClicked] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const springConfig = { damping: 25, stiffness: 250 };
  const smoothX = useSpring(cursorX, springConfig);
  const smoothY = useSpring(cursorY, springConfig);

  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      if (!isVisible) setIsVisible(true);

      const target = e.target as HTMLElement;
      setIsHovering(!!target.closest("a, button, .cursor-pointer, input, textarea"));
    };

    const handleMouseDown = () => setIsClicked(true);
    const handleMouseUp = () => setIsClicked(false);

    window.addEventListener("mousemove", moveCursor);
    window.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mouseup", handleMouseUp);

    return () => {
      window.removeEventListener("mousemove", moveCursor);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
    };
  }, [isVisible, cursorX, cursorY]);

  if (!isVisible) return null;

  // Arms styling
  const lineClass = "absolute bg-cyan-400 rounded-full";

  return (
    <div className="fixed top-0 left-0 pointer-events-none z-[9999]">
      {/* 1. The Center Dot */}
      <motion.div
        className="w-1 h-1 bg-white rounded-full shadow-[0_0_8px_#22d3ee] border-[0.5px] border-black/50"
        style={{ x: cursorX, y: cursorY, translateX: "-50%", translateY: "-50%" }}
        animate={{ scale: isClicked ? 1.5 : 1 }}
      />


      <motion.div
        style={{ x: smoothX, y: smoothY, translateX: "-50%", translateY: "-65%" }}
        animate={{
          rotate: isHovering ? 45 : 0, // 0deg = +, 45deg = X
          scale: isClicked ? 0.8 : (isHovering ? 1.2 : 1),
        }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
        className="relative w-6 h-6"
      >
        
        <motion.div 
          className={`${lineClass} w-0.5 h-2 top-0 left-1/2 -translate-x-1/2`}
          animate={{ y: isClicked ? 2 : 0 }} 
        />
        
        <motion.div 
          className={`${lineClass} w-0.5 h-2 bottom-0 left-1/2 -translate-x-1/2`} 
          animate={{ y: isClicked ? -2 : 0 }}
        />
        
        <motion.div 
          className={`${lineClass} h-0.5 w-2 left-0 top-1/2 -translate-y-1/2`} 
          animate={{ x: isClicked ? 2 : 0 }}
        />
        
        <motion.div 
          className={`${lineClass} h-0.5 w-2 right-0 top-1/2 -translate-y-1/2`} 
          animate={{ x: isClicked ? -2 : 0 }}
        />
      </motion.div>

      {isClicked && (
        <motion.div
          initial={{ scale: 0.5, opacity: 0.8 }}
          animate={{ scale: 2, opacity: 0 }}
          className="absolute w-6 h-6 border border-cyan-400 rounded-full"
          style={{ x: cursorX, y: cursorY, translateX: "-50%", translateY: "-165%" }}
          transition={{ duration: 0.4 }}
        />
      )}
    </div>
  );
}