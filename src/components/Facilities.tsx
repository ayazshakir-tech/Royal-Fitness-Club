import { Dumbbell, HeartPulse, Weight, UserCheck, Users, Activity } from "lucide-react";
import FacilityCard from "./ui/FacilityCard";

const FACILITIES = [
  {
    index: "01",
    icon: Dumbbell,
    title: "Strength Training",
    description: "Build strength through structured weight training.",
  },
  {
    index: "02",
    icon: HeartPulse,
    title: "Cardio Training",
    description: "Cardio-focused training with treadmill access available as an additional option.",
  },
  {
    index: "03",
    icon: Weight,
    title: "Weight Training",
    description: "A dedicated area for strength and resistance workouts.",
  },
  {
    index: "04",
    icon: UserCheck,
    title: "Personal Training",
    description: "One-on-one guidance with trainer support.",
  },
  {
    index: "05",
    icon: Users,
    title: "Ladies Training",
    description: "Dedicated ladies training hours.",
  },
  {
    index: "06",
    icon: Activity,
    title: "Fitness Training",
    description: "Training options for different fitness goals and experience levels.",
  },
] as const;

export default function Facilities() {
  return (
    <section id="facilities" className="bg-bg-secondary py-14 sm:py-20 lg:py-28">
      <div className="container-page">
        <div className="max-w-xl">
          <p className="eyebrow">Our Facilities</p>
          <h2 className="mt-4 font-display text-4xl leading-[0.95] text-ink sm:text-5xl lg:text-6xl">
            TRAIN WITH <span className="text-gold">PURPOSE.</span>
          </h2>
          <p className="mt-5 text-sm leading-relaxed text-ink-muted sm:text-base">
            Everything you need to stay consistent, train harder and work
            toward your fitness goals.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:mt-16 sm:grid-cols-2 lg:grid-cols-3">
          {FACILITIES.map((facility) => (
            <FacilityCard key={facility.index} {...facility} />
          ))}
        </div>
      </div>
    </section>
  );
}
