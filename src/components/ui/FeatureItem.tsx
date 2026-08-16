interface FeatureItemProps {
  index: string;
  title: string;
  description: string;
}

export default function FeatureItem({ index, title, description }: FeatureItemProps) {
  return (
    <div className="flex gap-4 border-t border-white/10 pt-5">
      <span className="font-display text-2xl leading-none text-gold/70">{index}</span>
      <div>
        <h3 className="text-sm font-semibold uppercase tracking-wider text-ink">{title}</h3>
        <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">{description}</p>
      </div>
    </div>
  );
}
