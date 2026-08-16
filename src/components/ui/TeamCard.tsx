import { ArrowUpRight, UserRound } from "lucide-react";
import { whatsappLink } from "../../lib/constants";

interface TeamCardProps {
  name: string;
  role: string;
  imageWebp?: string;
  imageJpg?: string;
  imageAlt?: string;
  note?: string;
  secondaryLabel?: string;
  tags?: string[];
  experience?: string[];
  ctaMessage?: string;
  placeholder?: boolean;
  noPhoto?: boolean;
}

export default function TeamCard({
  name,
  role,
  imageWebp,
  imageJpg,
  imageAlt,
  note,
  secondaryLabel,
  tags,
  experience,
  ctaMessage,
  placeholder = false,
  noPhoto = false,
}: TeamCardProps) {
  return (
    <div className="group relative flex flex-col overflow-hidden rounded-sm border border-white/10 bg-bg-card transition-colors duration-300 hover:border-gold/50">
      {/* Portrait — omitted entirely when noPhoto is set (no image, no placeholder) */}
      {!noPhoto && (
        <div
          className={`relative w-full overflow-hidden bg-bg-secondary ${
            placeholder ? "aspect-[16/9] sm:aspect-[4/5]" : "aspect-[4/5]"
          }`}
        >
          {placeholder || !imageWebp ? (
            <div className="flex h-full w-full flex-col items-center justify-center gap-2 border-b border-white/5 bg-gradient-to-b from-bg-card to-bg-secondary sm:gap-3">
              <UserRound size={36} strokeWidth={1.25} className="text-white/20 sm:h-11 sm:w-11" />
              <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/25">
                Photo coming soon
              </span>
            </div>
          ) : (
            <picture>
              <source srcSet={imageWebp} type="image/webp" />
              <img
                src={imageJpg}
                alt={imageAlt ?? `Royal Fitness Club ${role} ${name}`}
                width={800}
                height={1000}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
              />
            </picture>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/10 to-transparent" />
        </div>
      )}

      {/* Content */}
      <div
        className={`flex flex-1 flex-col p-5 sm:p-6 ${
          noPhoto ? "sm:min-h-[280px] sm:justify-center sm:text-center" : ""
        }`}
      >
        <h3 className="font-display text-xl tracking-wide text-ink sm:text-2xl">{name}</h3>
        <p className="mt-1 text-xs font-semibold uppercase tracking-[0.15em] text-gold">{role}</p>
        {secondaryLabel && (
          <p className="mt-0.5 text-[11px] uppercase tracking-wider text-ink-muted">
            {secondaryLabel}
          </p>
        )}

        {tags && tags.length > 0 && (
          <ul className="mt-4 flex flex-wrap gap-1.5">
            {tags.map((tag) => (
              <li
                key={tag}
                className="rounded-sm border border-white/10 bg-white/5 px-2 py-1 text-[10px] font-medium uppercase tracking-wide text-ink-muted"
              >
                {tag}
              </li>
            ))}
          </ul>
        )}

        {experience && experience.length > 0 && (
          <ul className="mt-4 space-y-0.5">
            {experience.map((line) => (
              <li key={line} className="text-xs text-ink-muted">
                {line}
              </li>
            ))}
          </ul>
        )}

        <div className={`mt-auto pt-5 ${noPhoto ? "sm:mt-6" : ""}`}>
          {note && <p className="mb-4 text-[11px] italic leading-relaxed text-ink-muted/80">{note}</p>}

          {ctaMessage && (
            <a
              href={whatsappLink(ctaMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-gold transition-colors hover:text-gold-light"
            >
              Book Training
              <ArrowUpRight
                size={14}
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
