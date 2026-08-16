import ProgramCard from "./ui/ProgramCard";

const PROGRAMS = [
  {
    label: "01 / 04",
    title: "Muscle Building",
    description: "Build strength and muscle through structured resistance training.",
    size: "large" as const,
  },
  {
    label: "02 / 04",
    title: "Fat Loss",
    description: "Stay active, improve fitness and work toward your body-composition goals.",
    size: "medium" as const,
  },
  {
    label: "03 / 04",
    title: "Strength Training",
    description: "Improve strength, endurance and overall physical performance.",
    size: "medium" as const,
  },
  {
    label: "04 / 04",
    title: "Personal Training",
    description: "Get focused guidance and training support based on your goals.",
    size: "large" as const,
  },
];

export default function TrainingPrograms() {
  return (
    <section id="programs" className="bg-[#0D0D0D] py-14 sm:py-20 lg:py-28">
      <div className="container-page">
        <div className="max-w-2xl">
          <p className="eyebrow">Training Programs</p>
          <h2 className="mt-4 font-display text-4xl leading-[0.95] text-ink sm:text-5xl lg:text-6xl">
            BUILD YOUR BODY.
            <br />
            BUILD YOUR <span className="text-gold">DISCIPLINE.</span>
          </h2>
          <p className="mt-5 text-sm leading-relaxed text-ink-muted sm:text-base">
            Choose a training approach that matches your goals and stay
            consistent with the process.
          </p>
        </div>

        {/* Editorial grid: 01 large, 02+03 medium side by side, 04 large */}
        <div className="mt-8 grid grid-cols-1 gap-5 sm:mt-16 lg:grid-cols-2">
          <ProgramCard {...PROGRAMS[0]} className="lg:row-span-1" />
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-start-2">
            <ProgramCard {...PROGRAMS[1]} />
            <ProgramCard {...PROGRAMS[2]} />
          </div>
          <ProgramCard {...PROGRAMS[3]} className="lg:col-span-2" />
        </div>
      </div>
    </section>
  );
}
