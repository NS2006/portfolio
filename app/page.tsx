import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import CVSection from "./components/CVSection";
import ProjectCard from "./components/ProjectCard";
import FadeIn from "./components/FadeIn";
import { PROJECTS, EXPERIENCES } from "./constants/data";
import { FaGraduationCap, FaBriefcase } from "react-icons/fa";
import Contact from "./components/Contact";
import Experiences from "./components/Experiences";
import Achievements from "./components/Achievements";
import Projects from "./components/Projects";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 bg-grid-pattern text-white selection:bg-blue-500/30 overflow-x-hidden">
      <Navbar />
      
      <div className="fixed top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-600/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="fixed bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-600/10 rounded-full blur-[120px] pointer-events-none" />

      <Hero />

      <Achievements/>
      
      <Experiences/>

      <Projects/>

      <FadeIn>
        <CVSection />
      </FadeIn>

      <Contact />
      
      <footer className="py-20 text-center border-t border-white/5">
        <p className="text-slate-500 text-sm">Next.js • Tailwind CSS • Framer Motion</p>
        <p className="text-slate-600 text-[10px] uppercase tracking-widest mt-2">© 2026 Niko Sutiono</p>
      </footer>
    </main>
  );
}