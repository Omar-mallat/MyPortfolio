import { Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import { social, personal } from "@/data/portfolio";

const iconMap = {
  github: GitHubIcon,
  linkedin: LinkedInIcon,
  mail: Mail,
} as const;

export function Footer() {
  return (
    <footer className="border-t border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-sm text-zinc-400 dark:text-zinc-500">
          © {new Date().getFullYear()}{" "}
          <span className="text-zinc-600 dark:text-zinc-400 font-medium">
            {personal.name}
          </span>
          . Designed &amp; built from scratch.
        </p>

        <div className="flex items-center gap-1">
          {social.map((link) => {
            const Icon = iconMap[link.icon];
            return (
              <a
                key={link.label}
                href={link.href}
                target={link.href.startsWith("mailto") ? undefined : "_blank"}
                rel="noopener noreferrer"
                aria-label={link.label}
                className="w-9 h-9 flex items-center justify-center rounded-lg text-zinc-400 hover:text-accent dark:text-zinc-500 dark:hover:text-accent hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
              >
                <Icon size={17} />
              </a>
            );
          })}
        </div>
      </div>
    </footer>
  );
}
