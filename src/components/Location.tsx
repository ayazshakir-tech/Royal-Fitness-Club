import { MapPin, ArrowRight } from "lucide-react";
import { BUSINESS } from "../lib/constants";

export default function Location() {
  return (
    <section id="location" className="bg-bg-secondary py-14 sm:py-20 lg:py-28">
      <div className="container-page grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
        {/* Info */}
        <div>
          <p className="eyebrow">Visit Branch 03</p>
          <h2 className="mt-4 font-display text-4xl leading-[0.95] text-ink sm:text-5xl lg:text-6xl">
            FIND YOUR
            <br />
            <span className="text-gold">GYM.</span>
          </h2>
          <p className="mt-5 max-w-md text-sm leading-relaxed text-ink-muted sm:text-base">
            Visit Royal Fitness Club Branch 3 at Alnoor Town, Farooq Colony,
            Walton Road.
          </p>

          <div className="mt-8 max-w-sm rounded-sm border border-white/10 bg-bg-card p-6 sm:p-7">
            <p className="font-display text-xl tracking-wide text-ink sm:text-2xl">
              ROYAL FITNESS CLUB
            </p>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
              Branch 03
            </p>

            <address className="mt-4 space-y-0.5 text-sm not-italic leading-relaxed text-ink-muted">
              <p>Alnoor Town</p>
              <p>Farooq Colony</p>
              <p>Walton Road</p>
            </address>

            <a
              href={BUSINESS.mapsLink}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-gold transition-colors hover:text-gold-light"
            >
              Get Directions
              <ArrowRight size={14} />
            </a>
          </div>
        </div>

        {/* Map placeholder card — no fabricated pin/coordinates */}
        <a
          href={BUSINESS.mapsLink}
          target="_blank"
          rel="noopener noreferrer"
          className="group relative flex aspect-[4/3] w-full flex-col items-center justify-center overflow-hidden rounded-sm border border-gold/25 bg-bg-card p-8 text-center transition-colors duration-300 hover:border-gold/60 sm:aspect-[16/10]"
        >
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-[0.06]"
            style={{
              backgroundImage:
                "linear-gradient(#F5B400 1px, transparent 1px), linear-gradient(90deg, #F5B400 1px, transparent 1px)",
              backgroundSize: "32px 32px",
            }}
          />

          <MapPin size={30} strokeWidth={1.25} className="text-gold" />
          <p className="mt-4 text-xs font-semibold uppercase tracking-[0.2em] text-ink-muted">
            Alnoor Town
          </p>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-ink-muted">
            Farooq Colony
          </p>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-ink-muted">
            Walton Road
          </p>

          <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-gold transition-transform duration-300 group-hover:translate-x-1">
            Get Directions <ArrowRight size={16} />
          </span>
        </a>
      </div>
    </section>
  );
}
