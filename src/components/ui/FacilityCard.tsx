import type { LucideIcon } from "lucide-react";
import { ArrowUpRight } from "lucide-react";

interface FacilityCardProps {
  index: string;
  icon: LucideIcon;
  title: string;
  description: string;
}

export default function FacilityCard({ index, icon: Icon, title, description }: FacilityCardProps) {
  return (
    <div className="group relative flex flex-col justify-between rounded-sm border border-white/10 bg-bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-gold/50 sm:p-7">
      <div>
        <div className="flex items-start justify-between">
          <span className="font-display text-sm text-ink-muted">{index}</span>
          <Icon
            size={22}
            strokeWidth={1.5}
            className="text-ink-muted transition-colors duration-300 group-hover:text-gold"
          />
        </div>
        <h3 className="mt-6 text-base font-semibold uppercase tracking-wide text-ink sm:text-lg">
          {title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-ink-muted">{description}</p>
      </div>
      <ArrowUpRight
        size={18}
        className="mt-6 text-ink-muted transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-gold"
      />
    </div>
  );
}
