import type { LucideIcon } from "lucide-react";

interface TrainingFeatureProps {
  index: string;
  icon: LucideIcon;
  title: string;
}

export default function TrainingFeature({ index, icon: Icon, title }: TrainingFeatureProps) {
  return (
    <div className="flex items-center gap-3 border-t border-white/10 py-3.5 first:border-t-0 sm:first:border-t sm:py-4">
      <span className="font-display text-sm text-gold/70">{index}</span>
      <Icon size={18} strokeWidth={1.5} className="shrink-0 text-gold" />
      <span className="text-xs font-semibold uppercase tracking-wide text-ink sm:text-sm">
        {title}
      </span>
    </div>
  );
}
