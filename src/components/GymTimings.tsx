import { Sunrise, Users, Dumbbell } from "lucide-react";

const BLOCKS = [
  {
    index: "01",
    icon: Sunrise,
    time: ["05:00 AM", "09:00 AM"],
    label: "General Gym Hours",
  },
  {
    index: "02",
    icon: Users,
    time: ["09:00 AM", "04:00 PM"],
    label: "Ladies",
  },
  {
    index: "03",
    icon: Dumbbell,
    time: ["04:00 PM", "01:00 AM"],
    label: "Boys",
  },
] as const;

export default function GymTimings() {
  return (
    <section className="bg-bg py-14 sm:py-20 lg:py-28">
      <div className="container-page">
        <div className="max-w-xl">
          <p className="eyebrow">Gym Timings</p>
          <h2 className="mt-4 font-display text-4xl leading-[0.95] text-ink sm:text-5xl lg:text-6xl">
            TRAIN ON
            <br />
            YOUR <span className="text-gold">TIME.</span>
          </h2>
          <p className="mt-5 text-sm leading-relaxed text-ink-muted sm:text-base">
            Choose your training window and stay consistent.
          </p>
        </div>

        <div className="relative mt-14 max-w-2xl sm:mt-16">
          {/* Vertical connecting line */}
          <div
            aria-hidden
            className="absolute left-[19px] top-2 bottom-2 w-px bg-gradient-to-b from-gold/60 via-gold/25 to-gold/60 sm:left-[23px]"
          />

          <ol className="space-y-10 sm:space-y-12">
            {BLOCKS.map((block) => {
              const Icon = block.icon;
              return (
                <li
                  key={block.index}
                  className="relative flex gap-5 pl-0 motion-safe:animate-fade-up sm:gap-6"
                >
                  <div className="relative z-10 grid h-10 w-10 shrink-0 place-items-center rounded-full border border-gold/50 bg-bg-card sm:h-12 sm:w-12">
                    <Icon size={18} strokeWidth={1.5} className="text-gold" />
                  </div>

                  <div className="pt-0.5">
                    <span className="text-xs font-semibold text-ink-muted">{block.index}</span>
                    <p className="mt-1 font-display text-2xl leading-tight text-ink sm:text-3xl">
                      {block.time[0]}
                      <span className="mx-2 text-gold">—</span>
                      {block.time[1]}
                    </p>
                    <p className="mt-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-gold">
                      {block.label}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
