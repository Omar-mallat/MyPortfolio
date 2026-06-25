import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { experience } from "@/data/portfolio";

export function Experience() {
  return (
    <section
      id="experience"
      className="py-20 md:py-28 bg-zinc-50 dark:bg-zinc-900/30"
      aria-label="Experience"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <AnimatedSection>
          <SectionHeading number="04" title="Experience" />
        </AnimatedSection>

        <div className="relative">
          {/* Vertical timeline line */}
          <div
            aria-hidden
            className="absolute left-[19px] top-3 bottom-3 w-px bg-zinc-200 dark:bg-zinc-800"
          />

          <ol className="space-y-8" role="list">
            {experience.map((exp, i) => (
              <AnimatedSection key={exp.company} delay={i * 0.12}>
                <li className="relative pl-14">
                  {/* Timeline dot */}
                  <div
                    aria-hidden
                    className="absolute left-3 top-3 w-3.5 h-3.5 -translate-x-1/2 rounded-full bg-accent ring-4 ring-zinc-50 dark:ring-zinc-900/30 ring-offset-0"
                  />

                  <article className="bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 p-6 hover:border-accent/30 transition-colors duration-300">
                    <div className="flex flex-wrap items-start justify-between gap-2 mb-4">
                      <div>
                        <h3 className="font-bold text-zinc-900 dark:text-white text-base">
                          {exp.company}
                        </h3>
                        <p className="text-sm text-accent font-medium mt-0.5">
                          {exp.role}
                        </p>
                      </div>
                      <time className="text-xs font-mono text-zinc-400 dark:text-zinc-500 bg-zinc-100 dark:bg-zinc-800 px-2.5 py-1 rounded-lg flex-shrink-0">
                        {exp.period}
                      </time>
                    </div>

                    <ul className="space-y-2 mb-4" role="list">
                      {exp.description.map((line, j) => (
                        <li
                          key={j}
                          className="flex gap-2.5 text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed"
                        >
                          <span
                            aria-hidden
                            className="text-accent mt-0.5 flex-shrink-0 font-bold"
                          >
                            ›
                          </span>
                          {line}
                        </li>
                      ))}
                    </ul>

                    {exp.tech && exp.tech.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 pt-3 border-t border-zinc-100 dark:border-zinc-800">
                        {exp.tech.map((t) => (
                          <span
                            key={t}
                            className="text-xs font-mono bg-zinc-100 dark:bg-zinc-800 text-zinc-500 dark:text-zinc-400 px-2 py-0.5 rounded-md"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    )}
                  </article>
                </li>
              </AnimatedSection>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
