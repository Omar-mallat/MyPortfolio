import { Trophy, Award, Star } from "lucide-react";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { achievements, type Achievement } from "@/data/portfolio";

const iconMap: Record<Achievement["icon"], typeof Trophy> = {
  trophy: Trophy,
  award: Award,
  star: Star,
};

export function Achievements() {
  return (
    <section
      id="achievements"
      className="py-20 md:py-28 bg-white dark:bg-zinc-950"
      aria-label="Achievements"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <AnimatedSection>
          <SectionHeading number="05" title="Achievements" />
        </AnimatedSection>

        <div className="grid sm:grid-cols-3 gap-5">
          {achievements.map((achievement, i) => {
            const Icon = iconMap[achievement.icon];
            return (
              <AnimatedSection key={achievement.title} delay={i * 0.1}>
                <article className="group bg-zinc-50 dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 p-6 hover:border-accent/40 dark:hover:border-accent/40 transition-all duration-300 hover:-translate-y-1 h-full">
                  <div className="w-11 h-11 rounded-xl bg-accent/10 flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors">
                    <Icon size={22} className="text-accent" />
                  </div>
                  <h3 className="font-bold text-zinc-900 dark:text-white text-sm leading-snug mb-2">
                    {achievement.title}
                  </h3>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
                    {achievement.description}
                  </p>
                </article>
              </AnimatedSection>
            );
          })}
        </div>
      </div>
    </section>
  );
}
