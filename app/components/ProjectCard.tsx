// "use client";
// import React, { useRef, useState } from "react";
// import { Project } from "../../types";
// import Image from "next/image";

// import { FaGithub } from "react-icons/fa";
// import { FiExternalLink } from "react-icons/fi";

// export default function ProjectCard({ project }: { project: Project }) {
//   const divRef = useRef<HTMLDivElement>(null);
//   const [position, setPosition] = useState({ x: 0, y: 0 });
//   const [opacity, setOpacity] = useState(0);

//   const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
//     if (!divRef.current) return;
//     const div = divRef.current;
//     const rect = div.getBoundingClientRect();
//     setPosition({ x: e.clientX - rect.left, y: e.clientY - rect.top });
//   };

//   return (
//     <div
//       ref={divRef}
//       onMouseMove={handleMouseMove}
//       onMouseEnter={() => setOpacity(1)}
//       onMouseLeave={() => setOpacity(0)}
//       className="relative overflow-hidden rounded-2xl border border-white/10 bg-slate-900/50 p-6 transition-all duration-300 hover:border-blue-500/40"
//     >
      
//       <div
//         className="pointer-events-none absolute -inset-px transition duration-300"
//         style={{
//           opacity,
//           background: `radial-gradient(600px circle at ${position.x}px ${position.y}px, rgba(59, 130, 246, 0.15), transparent 40%)`,
//         }}
//       />
      
//       <div className="relative z-10 flex flex-col h-full">
//         <div className="mb-4 overflow-hidden rounded-xl border border-white/5 h-48 relative bg-slate-800">
//             <Image 
//               src={project.imagePath} 
//               alt={project.title} 
//               fill 
//               className="object-cover transition-transform duration-500 hover:scale-110" 
//               sizes="(max-width: 768px) 100vw, 50vw"
//             />
//         </div>
        
//         <h3 className="text-xl font-bold mb-2 text-white">{project.title}</h3>
//         <p className="text-slate-400 text-sm mb-4 line-clamp-3 text-justify">{project.description}</p>
        
//         <div className="flex flex-wrap gap-2 mb-6">
//           {project.techStack.map((tech) => (
//             <span key={tech} className="text-[10px] uppercase tracking-wider font-bold px-2 py-1 bg-blue-500/10 text-blue-400 rounded border border-blue-500/20">
//               {tech}
//             </span>
//           ))}
//         </div>

//         <div className="flex gap-4 mt-auto pt-4 border-t border-white/5">
//           {project.githubUrl && (
//             <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-white transition-colors flex items-center gap-2 text-sm">
//               <FaGithub size={18}/> Code
//             </a>
//           )}
//           {project.liveUrl && (
//             <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-white transition-colors flex items-center gap-2 text-sm">
//               <FiExternalLink size={18}/> Demo
//             </a>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// }


"use client";
import React, { useRef, useState, useEffect } from "react";
import { Project } from "../../types";
import Image from "next/image";
import { FaGithub, FaChevronLeft, FaChevronRight, FaTimes, FaExpandAlt } from "react-icons/fa";
import { FiExternalLink } from "react-icons/fi";

export default function ProjectCard({ project }: { project: Project }) {
  const divRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [opacity, setOpacity] = useState(0);
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentImgIndex, setCurrentImgIndex] = useState(0);

  const allImages = [project.mainImage, ...(project.gallery || [])];

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!divRef.current) return;
    const rect = divRef.current.getBoundingClientRect();
    setPosition({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  const nextImage = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    setCurrentImgIndex((prev) => (prev + 1) % allImages.length);
  };

  const prevImage = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    setCurrentImgIndex((prev) => (prev - 1 + allImages.length) % allImages.length);
  };

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsModalOpen(false);
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, []);

  return (
    <>
      <div
        ref={divRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setOpacity(1)}
        onMouseLeave={() => setOpacity(0)}
        className="group relative overflow-hidden rounded-2xl border border-white/10 bg-slate-900/50 p-6 transition-all duration-300 hover:border-blue-500/40 flex flex-col h-full"
      >
        <div
          className="pointer-events-none absolute -inset-px transition duration-300"
          style={{
            opacity,
            background: `radial-gradient(600px circle at ${position.x}px ${position.y}px, rgba(59, 130, 246, 0.15), transparent 40%)`,
          }}
        />

        <div className="relative z-10 flex flex-col h-full">
          <div 
            onClick={() => setIsModalOpen(true)}
            className="mb-6 overflow-hidden rounded-xl border border-white/5 h-48 relative bg-slate-800 cursor-zoom-in group/image"
          >
            <Image
              src={project.mainImage}
              alt={project.title}
              fill
              className="object-contain p-1 transition-transform duration-500 group-hover/image:scale-102"
              sizes="(max-width: 768px) 100vw, 50vw"
              priority
            />
            
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover/image:opacity-100 transition-opacity duration-300 flex items-center justify-center">
              <div className="flex items-center gap-2 text-white font-medium bg-blue-600/80 px-5 py-2.5 rounded-full backdrop-blur-sm transform translate-y-4 group-hover/image:translate-y-0 transition-transform">
                <FaExpandAlt size={14} />
                <span>Showcase</span>
              </div>
            </div>
          </div>

          <h3 className="text-xl font-bold mb-2 text-white">{project.title}</h3>
          <p className="text-slate-400 text-sm mb-4 text-justify leading-relaxed">
            {project.description}
          </p>

          <div className="flex flex-wrap gap-2 mb-6">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="text-[10px] uppercase tracking-wider font-bold px-2 py-1 bg-blue-500/10 text-blue-400 rounded border border-blue-500/20"
              >
                {tech}
              </span>
            ))}
          </div>
          
          <div className="flex gap-4 mt-auto pt-4 border-t border-white/5">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-400 hover:text-white transition-colors flex items-center gap-2 text-sm"
              >
                <FaGithub size={18} /> Code
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-400 hover:text-white transition-colors flex items-center gap-2 text-sm"
              >
                <FiExternalLink size={18} /> Demo
              </a>
            )}
          </div>
        </div>
      </div>

      {isModalOpen && (
        <div 
          className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/95 backdrop-blur-xl p-4 md:p-12 animate-in fade-in duration-300"
          onClick={() => setIsModalOpen(false)}
        >
          <button 
            className="absolute top-8 right-8 text-white/40 hover:text-white hover:rotate-90 transition-all z-[110]"
            onClick={() => setIsModalOpen(false)}
          >
            <FaTimes size={32} />
          </button>

          {allImages.length > 1 && (
            <>
              <button 
                className="absolute left-6 md:left-12 top-1/2 -translate-y-1/2 p-4 text-white/30 hover:text-white transition-all z-[110] bg-white/5 hover:bg-white/10 rounded-full"
                onClick={prevImage}
              >
                <FaChevronLeft size={32} />
              </button>
              <button 
                className="absolute right-6 md:right-12 top-1/2 -translate-y-1/2 p-4 text-white/30 hover:text-white transition-all z-[110] bg-white/5 hover:bg-white/10 rounded-full"
                onClick={nextImage}
              >
                <FaChevronRight size={32} />
              </button>
            </>
          )}

          <div 
            className="relative w-full max-w-6xl h-[70vh] md:h-[80vh]"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={allImages[currentImgIndex]}
              alt={`${project.title} screenshot ${currentImgIndex + 1}`}
              fill
              className="object-contain"
              quality={100}
            />
            
            <div className="absolute -bottom-16 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
              <span className="text-white/60 text-xs font-mono tracking-widest uppercase">
                {project.title} — {currentImgIndex + 1} / {allImages.length}
              </span>
              <div className="flex gap-1.5">
                {allImages.map((_, i) => (
                  <div 
                    key={i} 
                    className={`h-1 rounded-full transition-all duration-300 ${i === currentImgIndex ? 'w-8 bg-blue-500' : 'w-2 bg-white/20'}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}