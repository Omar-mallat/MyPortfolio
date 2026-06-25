import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SkillPill } from "@/components/ui/SkillPill";
import { skills } from "@/data/portfolio";

export function Skills() {
  return (
    <section
      id="skills"
      className="py-20 md:py-28 bg-white dark:bg-zinc-950"
      aria-label="Skills"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <AnimatedSection>
          <SectionHeading
            number="03"
            title="Skills"
            subtitle="Technologies I work with across the full stack."
          />
        </AnimatedSection>

        <div className="space-y-7">
          {skills.map((group, i) => (
            <AnimatedSection key={group.category} delay={i * 0.07}>
              <div className="flex flex-col sm:flex-row sm:items-start gap-3 sm:gap-6">
                <span className="sm:w-36 text-xs font-mono font-medium text-zinc-400 dark:text-zinc-500 pt-1 flex-shrink-0 uppercase tracking-wider">
                  {group.category}
                </span>
                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <SkillPill key={skill} skill={skill} />
                  ))}
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
