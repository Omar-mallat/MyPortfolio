type Props = {
  number: string;
  title: string;
  subtitle?: string;
};

export function SectionHeading({ number, title, subtitle }: Props) {
  return (
    <div className="mb-14">
      <span className="font-mono text-xs text-accent font-semibold tracking-widest uppercase">
        {number}
      </span>
      <h2 className="text-3xl sm:text-4xl font-bold text-zinc-900 dark:text-white mt-1 mb-3 tracking-tight">
        {title}
      </h2>
      <span className="block w-10 h-[3px] bg-accent rounded-full mb-4" />
      {subtitle && (
        <p className="text-zinc-500 dark:text-zinc-400 max-w-xl text-base leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}
