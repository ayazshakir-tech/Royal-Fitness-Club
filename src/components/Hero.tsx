import { ArrowRight, ChevronDown } from "lucide-react";
import { BUSINESS } from "../lib/constants";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-hero-mobile w-full flex-col justify-end overflow-hidden sm:min-h-hero-desktop sm:justify-center"
    >
      {/* Background image */}
      <div className="absolute inset-0 -z-20 motion-safe:animate-scale-slow">
        <picture>
          <source
            type="image/webp"
            srcSet="/assets/images/hero-720.webp 720w, /assets/images/hero-1080.webp 1080w, /assets/images/hero-1600.webp 1600w"
            sizes="100vw"
          />
          <img
            src="/assets/images/hero-1600.jpg"
            srcSet="/assets/images/hero-720.jpg 720w, /assets/images/hero-1080.jpg 1080w, /assets/images/hero-1600.jpg 1600w"
            sizes="100vw"
            alt="Inside Royal Fitness Club Branch 3 training floor in Alnoor Town"
            className="h-full w-full object-cover object-center"
            width={1600}
            height={825}
            fetchPriority="high"
            decoding="async"
          />
        </picture>
      </div>

      {/* Overlay for text readability */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-bg via-bg/80 to-bg/40" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-bg/70 via-transparent to-bg/40" />

      <div className="container-page relative flex flex-col pb-24 pt-32 sm:pb-16 sm:pt-24">
        <p className="eyebrow animate-fade-up [animation-delay:0ms]">
          {BUSINESS.name.toUpperCase()} — {BUSINESS.branchLabel.toUpperCase()}
        </p>

        <h1 className="mt-4 max-w-3xl font-display text-[13vw] leading-[0.95] text-ink sm:text-6xl md:text-7xl lg:text-8xl animate-fade-up [animation-delay:120ms]">
          TRAIN HARD.
          <br />
          BECOME STRONG.
          <br />
          <span className="text-gold">STAY ROYAL.</span>
        </h1>

        <p className="mt-6 max-w-md text-sm text-ink-muted sm:text-base animate-fade-up [animation-delay:220ms]">
          Premium fitness training, expert guidance and a focused environment
          built to help you reach your goals.
        </p>

        <p className="mt-4 text-xs font-medium uppercase tracking-[0.2em] text-ink-muted animate-fade-up [animation-delay:280ms]">
          Alnoor Town • Farooq Colony • Walton Road
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row animate-fade-up [animation-delay:340ms]">
          <a
            href={BUSINESS.whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary group"
          >
            Join Now
            <ArrowRight
              size={16}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </a>
          <a href="#about" className="btn-secondary group">
            Explore Gym
            <ChevronDown
              size={16}
              className="transition-transform duration-300 group-hover:translate-y-1"
            />
          </a>
        </div>

        {/* Stats strip */}
        <dl className="mt-12 grid grid-cols-3 gap-4 border-t border-white/10 pt-6 sm:max-w-xl animate-fade [animation-delay:450ms]">
          <div>
            <dt className="text-[10px] font-semibold uppercase tracking-[0.15em] text-gold sm:text-xs">
              Branch 03
            </dt>
            <dd className="mt-1 text-xs text-ink-muted sm:text-sm">Alnoor Town</dd>
          </div>
          <div>
            <dt className="text-[10px] font-semibold uppercase tracking-[0.15em] text-gold sm:text-xs">
              Fitness
            </dt>
            <dd className="mt-1 text-xs text-ink-muted sm:text-sm">
              Training &amp; Guidance
            </dd>
          </div>
          <div>
            <dt className="text-[10px] font-semibold uppercase tracking-[0.15em] text-gold sm:text-xs">
              Open
            </dt>
            <dd className="mt-1 text-xs text-ink-muted sm:text-sm">
              05:00 AM – 01:00 AM*
            </dd>
          </div>
        </dl>
        <p className="mt-2 text-[10px] text-ink-muted sm:max-w-xl">
          *Combined facility hours — separate ladies' and boys' timings apply. Details in the Timings section.
        </p>
      </div>

      {/* Scroll indicator */}
      <div className="pointer-events-none absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 sm:flex">
        <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-ink-muted">
          Scroll
        </span>
        <span className="relative h-10 w-px overflow-hidden bg-white/15">
          <span className="absolute inset-x-0 top-0 h-4 bg-gold motion-safe:animate-scroll-line" />
        </span>
      </div>
    </section>
  );
}
