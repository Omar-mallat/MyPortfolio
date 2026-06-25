type Props = {
  skill: string;
};

export function SkillPill({ skill }: Props) {
  return (
    <span className="inline-flex items-center text-sm font-mono bg-zinc-100 dark:bg-zinc-800/80 text-zinc-700 dark:text-zinc-300 px-3 py-1 rounded-full border border-zinc-200 dark:border-zinc-700/60 hover:border-accent hover:text-accent dark:hover:border-accent dark:hover:text-accent transition-colors cursor-default select-none">
      {skill}
    </span>
  );
}
