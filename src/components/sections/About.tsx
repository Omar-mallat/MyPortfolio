import { MapPin, Mail, Phone } from "lucide-react";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { personal } from "@/data/portfolio";
import { ReactNode } from "react";

export function About() {
  return (
    <section
      id="about"
      className="py-20 md:py-28 bg-white dark:bg-zinc-950"
      aria-label="About"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <AnimatedSection>
          <SectionHeading number="01" title="About Me" />
        </AnimatedSection>

        <div className="grid md:grid-cols-5 gap-12">
          <AnimatedSection className="md:col-span-3 space-y-5" delay={0.1}>
            <p className="text-zinc-600 dark:text-zinc-300 leading-relaxed text-base">
              {personal.bio}
            </p>
            <p className="text-zinc-600 dark:text-zinc-300 leading-relaxed text-base">
              I enjoy building products that solve real problems — from
              AI-driven educational tools for children to healthcare
              transcription platforms. I&apos;m comfortable across the full
              stack and particularly passionate about RAG architectures,
              real-time systems, and clean, performant code.
            </p>
            <p className="text-zinc-600 dark:text-zinc-300 leading-relaxed text-base">
              When I&apos;m not coding, you&apos;ll find me competing in
              programming contests or exploring the latest advances in AI and
              language models.
            </p>
          </AnimatedSection>

          <AnimatedSection className="md:col-span-2" delay={0.2}>
            <div className="bg-zinc-50 dark:bg-zinc-900 rounded-2xl p-6 border border-zinc-200 dark:border-zinc-800 space-y-4">
              <h3 className="text-xs font-mono font-semibold text-zinc-400 dark:text-zinc-500 uppercase tracking-wider">
                Get in touch
              </h3>
              <InfoRow
                icon={<MapPin size={14} />}
                label="Location"
                value={personal.location}
              />
              <InfoRow
                icon={<Mail size={14} />}
                label="Email"
                value={personal.email}
                href={`mailto:${personal.email}`}
              />
              <InfoRow
                icon={<Phone size={14} />}
                label="Phone"
                value={personal.phone}
                href={`tel:${personal.phone.replace(/\s/g, "")}`}
              />
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}

function InfoRow({
  icon,
  label,
  value,
  href,
}: {
  icon: ReactNode;
  label: string;
  value: string;
  href?: string;
}) {
  const base =
    "flex items-center gap-3 text-sm text-zinc-600 dark:text-zinc-400 group";
  const inner = (
    <>
      <span className="text-accent flex-shrink-0">{icon}</span>
      <div>
        <span className="block text-[10px] font-mono text-zinc-400 dark:text-zinc-500 uppercase tracking-wider">
          {label}
        </span>
        <span className="group-hover:text-accent transition-colors">
          {value}
        </span>
      </div>
    </>
  );

  return href ? (
    <a href={href} className={base}>
      {inner}
    </a>
  ) : (
    <div className={base}>{inner}</div>
  );
}
