import type { LucideIcon } from "lucide-react";
import { ArrowRight } from "lucide-react";

interface ContactCardProps {
  icon: LucideIcon;
  label: string;
  value: string;
  ctaLabel: string;
  href: string;
}

export default function ContactCard({ icon: Icon, label, value, ctaLabel, href }: ContactCardProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex flex-col rounded-sm border border-white/10 bg-bg-card p-6 transition-colors duration-300 hover:border-gold/50 sm:p-7"
    >
      <Icon size={22} strokeWidth={1.5} className="text-gold" />
      <p className="mt-5 text-xs font-semibold uppercase tracking-[0.2em] text-ink-muted">
        {label}
      </p>
      <p className="mt-1.5 text-base font-semibold text-ink sm:text-lg">{value}</p>

      <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-gold">
        {ctaLabel}
        <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
      </span>
    </a>
  );
}
