import { ClipboardList, Sparkles, Apple, UserCheck2, Dumbbell } from "lucide-react";
import { BUSINESS, whatsappLink } from "../lib/constants";
import TrainingFeature from "./ui/TrainingFeature";
import BrandVideo from "./ui/BrandVideo";

const FEATURES = [
  { index: "01", icon: ClipboardList, title: "Customized Workout Plans" },
  { index: "02", icon: Sparkles, title: "Expert Guidance" },
  { index: "03", icon: Apple, title: "Nutrition Support" },
  { index: "04", icon: UserCheck2, title: "One-on-One Attention" },
  { index: "05", icon: Dumbbell, title: "Strength & Weight Loss Training" },
] as const;

const CTA_MESSAGE =
  "Hi Royal Fitness Club, I want to know more about Personal Training.";

export default function PersonalTraining() {
  return (
    <section className="bg-bg py-14 sm:py-20 lg:py-28">
      <div className="container-page grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-16">
        {/* Content */}
        <div className="order-2 lg:order-1">
          <p className="eyebrow">Personal Training</p>
          <h2 className="mt-4 font-display text-4xl leading-[0.95] text-ink sm:text-5xl lg:text-6xl">
            TRAIN WITH
            <br />A <span className="text-gold">PLAN.</span>
          </h2>
          <p className="mt-2 font-display text-lg tracking-wide text-ink-muted sm:text-xl">
            Train With Purpose.
          </p>

          <p className="mt-6 max-w-md text-sm leading-relaxed text-ink-muted sm:text-base">
            Get focused guidance, structured workouts and practical support
            designed around your fitness goals.
          </p>

          <div className="mt-6 max-w-md sm:mt-8">
            {FEATURES.map((feature) => (
              <TrainingFeature key={feature.index} {...feature} />
            ))}
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href={whatsappLink(CTA_MESSAGE)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              Book Personal Training →
            </a>
            <a
              href={whatsappLink(CTA_MESSAGE)}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-medium text-ink-muted transition-colors hover:text-gold"
            >
              WhatsApp: {BUSINESS.whatsapp}
            </a>
          </div>
        </div>

        {/* Visual */}
        <div className="order-1 lg:order-2">
          <BrandVideo />
        </div>
      </div>
    </section>
  );
}
