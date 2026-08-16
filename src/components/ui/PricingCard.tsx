import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { whatsappLink } from "../../lib/constants";

interface PricingCardProps {
  label: string;
  price: string;
  priceUnit?: string;
  features?: string[];
  ctaLabel: string;
  ctaMessage: string;
  highlighted?: boolean;
  children?: ReactNode;
}

export default function PricingCard({
  label,
  price,
  priceUnit,
  features,
  ctaLabel,
  ctaMessage,
  highlighted = false,
  children,
}: PricingCardProps) {
  return (
    <div
      className={`group relative flex flex-col rounded-sm border bg-bg-card p-7 transition-all duration-300 hover:-translate-y-1 sm:p-8 ${
        highlighted ? "border-gold/60" : "border-white/10 hover:border-gold/40"
      }`}
    >
      {highlighted && (
        <span className="absolute -top-3 left-7 rounded-sm bg-gold px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-bg">
          Ladies Hours
        </span>
      )}

      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">{label}</p>

      <div className="mt-4 flex items-baseline gap-2">
        <span className="font-display text-4xl text-ink sm:text-5xl">{price}</span>
      </div>
      {priceUnit && (
        <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.15em] text-ink-muted">
          {priceUnit}
        </p>
      )}

      {features && features.length > 0 && (
        <ul className="mt-6 space-y-2.5 border-t border-white/10 pt-6">
          {features.map((feature) => (
            <li key={feature} className="flex items-center gap-2 text-sm text-ink-muted">
              <span className="h-1 w-1 shrink-0 rounded-full bg-gold" aria-hidden />
              {feature}
            </li>
          ))}
        </ul>
      )}

      {children}

      <a
        href={whatsappLink(ctaMessage)}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-8 inline-flex items-center justify-center gap-2 rounded-sm border border-gold/60 px-5 py-3 text-xs font-semibold uppercase tracking-wider text-gold transition-all duration-300 group-hover:bg-gold group-hover:text-bg"
      >
        {ctaLabel}
        <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
      </a>
    </div>
  );
}
