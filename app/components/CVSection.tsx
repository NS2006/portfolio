"use client";
import { FaExternalLinkAlt, FaDownload } from "react-icons/fa";
import FadeIn from "./FadeIn";

export default function CVSection() {
  return (
    <section id="cv" className="py-24 px-6 bg-slate-900/30 border-t border-white/5">
      <div className="max-w-5xl mx-auto">
        <FadeIn>
          <h2 className="text-4xl font-bold mb-4 tracking-tighter">Curriculum Vitae</h2>
        </FadeIn>
        
        <div className="grid md:grid-cols-2 gap-12 items-center">
          
          <FadeIn delay={0.1}>
            <div className="aspect-[3/4] bg-slate-800 rounded-xl overflow-hidden border border-white/10 relative shadow-2xl">
              <iframe 
                src="/CV.pdf#view=FitH&toolbar=0&navpanes=0&scrollbar=0" 
                className="w-full h-full pointer-events-none" 
                title="CV Preview"
              />
              
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/20 to-transparent pointer-events-none" />
            </div>
          </FadeIn>
          
          <FadeIn delay={0.2}>
            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-semibold mb-4">A closer look at my experience.</h3>
                <p className="text-slate-400 leading-relaxed">
                  Here is a preview of my technical background, educational journey, and key achievements.
                </p>
                <div className="mt-4 p-4 border-l-2 border-blue-500 bg-blue-500/10 rounded-r-lg">
                  <p className="text-sm text-blue-200">
                    For a more comfortable reading experience, you can open the CV in fullscreen or download it directly below.
                  </p>
                </div>
              </div>

              <div className="flex flex-col gap-4">
                <a 
                  href="/CV.pdf" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-4 bg-slate-800 rounded-xl hover:bg-slate-700 transition-colors border border-white/5 group"
                >
                  <span className="flex items-center gap-3 font-medium">
                    <FaExternalLinkAlt className="text-slate-400 group-hover:text-white transition-colors" /> 
                    Open Fullscreen
                  </span>
                  <span className="text-xs text-slate-500 font-mono">PDF</span>
                </a>
                
                <a 
                  href="/CV.pdf" 
                  download="Niko_Sutiono_CV.pdf" 
                  className="flex items-center justify-between p-4 bg-blue-600 rounded-xl hover:bg-blue-500 transition-colors shadow-lg shadow-blue-900/20 group"
                >
                  <span className="flex items-center gap-3 font-medium text-white">
                    <FaDownload className="text-blue-200 group-hover:text-white transition-colors" /> 
                    Download for Offline
                  </span>
                  <span className="text-xs text-blue-200 font-mono">Adobe PDF</span>
                </a>
              </div>
            </div>
          </FadeIn>

        </div>
      </div>
    </section>
  );
}