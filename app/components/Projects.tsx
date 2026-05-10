"use client";
import { PROJECTS } from "../constants/data";
import ProjectCard from "./ProjectCard";
import FadeIn from "./FadeIn";

export default function Projects() {
  return (
    <section id="projects" className="py-24 px-6 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-blue-600/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-5xl mx-auto relative z-10">
        <FadeIn>
          <div className="mb-16">
            <h2 className="text-4xl font-bold mb-4 tracking-tighter text-white">
              Projects
            </h2>
            <p className="text-slate-400 max-w-xl leading-relaxed text-justify">
              These are my projects from college—a collection of application software. From full-stack web platforms to mobile apps, these builds represent my journey.
            </p>
          </div>
        </FadeIn>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {PROJECTS.map((project, index) => (
            <FadeIn key={project.title} delay={index * 0.1}>
              <ProjectCard project={project} />
            </FadeIn>
          ))}
        </div>

        <FadeIn delay={0.4}>
          <div className="mt-20 pt-8 border-t border-white/5 flex justify-center">
            <p className="text-slate-500 text-sm font-mono">
              [ Total Projects Evaluated: {PROJECTS.length} ]
            </p>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}