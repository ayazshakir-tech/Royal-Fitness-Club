interface ProgramCardProps {
  label: string;
  title: string;
  description: string;
  size?: "large" | "medium";
  className?: string;
}

export default function ProgramCard({
  label,
  title,
  description,
  size = "medium",
  className = "",
}: ProgramCardProps) {
  return (
    <a
      href="#programs"
      className={`group relative flex flex-col justify-between overflow-hidden rounded-sm border border-white/10 bg-bg-secondary p-5 transition-colors duration-300 hover:border-gold/50 sm:p-8 ${
        size === "large" ? "sm:p-10" : ""
      } ${className}`}
    >
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-ink-muted">
          {label}
        </span>
        <span
          aria-hidden
          className="h-px w-8 bg-gold/60 transition-all duration-300 group-hover:w-14 group-hover:bg-gold"
        />
      </div>

      <div className="mt-6 sm:mt-8">
        <h3
          className={`font-display leading-tight text-ink ${
            size === "large" ? "text-3xl sm:text-4xl" : "text-2xl sm:text-3xl"
          }`}
        >
          {title}
        </h3>
        <p className="mt-3 max-w-sm text-sm leading-relaxed text-ink-muted">{description}</p>

        <span className="mt-5 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-gold sm:mt-6">
          Explore
          <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
        </span>
      </div>
    </a>
  );
}
