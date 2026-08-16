import FeatureItem from "./ui/FeatureItem";

const FEATURES = [
  {
    index: "01",
    title: "Quality Equipment",
    description: "Training with the equipment available at Royal Fitness Club Branch 3.",
  },
  {
    index: "02",
    title: "Expert Guidance",
    description: "Professional guidance to help members train with purpose.",
  },
  {
    index: "03",
    title: "Dedicated Training Hours",
    description: "Separate ladies and boys timings for a comfortable training environment.",
  },
] as const;

export default function About() {
  return (
    <section id="about" className="bg-bg py-14 sm:py-20 lg:py-28">
      <div className="container-page grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
        {/* Image */}
        <div className="relative motion-safe:animate-fade-up">
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-sm border border-white/10 sm:aspect-[5/6] lg:aspect-[4/5]">
            <img
              src="/assets/images/about-gym.webp"
              alt="Training floor and equipment at Royal Fitness Club Branch 3"
              width={1000}
              height={1290}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-bg/60 via-transparent to-transparent" />
          </div>

          {/* Location badge */}
          <div className="absolute bottom-4 left-4 rounded-sm border border-gold/30 bg-bg/90 px-4 py-3 backdrop-blur-sm sm:bottom-6 sm:left-6">
            <p className="font-display text-lg leading-none text-gold sm:text-xl">Branch 03</p>
            <p className="mt-1 text-[10px] font-medium uppercase tracking-[0.15em] text-ink-muted sm:text-xs">
              Alnoor Town
            </p>
          </div>
        </div>

        {/* Content */}
        <div>
          <p className="eyebrow motion-safe:animate-fade-up">About Royal Fitness</p>
          <h2 className="mt-4 font-display text-4xl leading-[0.95] text-ink sm:text-5xl lg:text-6xl motion-safe:animate-fade-up [animation-delay:80ms]">
            MORE THAN
            <br />A <span className="text-gold">GYM.</span>
          </h2>

          <p className="mt-6 max-w-md text-sm leading-relaxed text-ink-muted sm:text-base motion-safe:animate-fade-up [animation-delay:140ms]">
            Royal Fitness Club Branch 3 provides a focused training environment
            with quality equipment, professional guidance and dedicated
            training hours for both men and women.
          </p>

          <div className="mt-10 flex flex-col gap-5">
            {FEATURES.map((feature, i) => (
              <div
                key={feature.index}
                className="motion-safe:animate-fade-up"
                style={{ animationDelay: `${200 + i * 90}ms` }}
              >
                <FeatureItem {...feature} />
              </div>
            ))}
          </div>

          <a
            href="#facilities"
            className="btn-primary mt-10 inline-flex motion-safe:animate-fade-up [animation-delay:480ms]"
          >
            Discover Our Gym →
          </a>
        </div>
      </div>
    </section>
  );
}
