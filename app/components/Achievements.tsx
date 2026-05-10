// components/Achievements.tsx
"use client";
import AchievementCard from "./AchievementCard";
import FadeIn from "./FadeIn";
import { ACHIEVEMENTS } from "../constants/data";

export default function Achievements() {
  return (
    <section id="achievements" className="py-24 px-6 bg-slate-900/10 relative">
      <div className="max-w-6xl mx-auto relative z-10">
        <FadeIn>
          <h2 className="text-4xl font-bold mb-4 tracking-tighter">Achievements</h2>
          <p className="text-slate-400 mb-16 max-w-xl">A selection of honors and recognitions earned during my college life.</p>
        </FadeIn>

        {/* Stacked layout for cleaner presentation with images */}
        <div className="space-y-8">
          {ACHIEVEMENTS.map((achievement, idx) => (
            <AchievementCard 
              key={achievement.title} 
              achievement={achievement} 
              delay={idx * 0.15} 
            />
          ))}
        </div>
      </div>
    </section>
  );
}