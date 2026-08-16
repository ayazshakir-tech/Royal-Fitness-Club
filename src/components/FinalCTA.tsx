import { ArrowRight, MessageCircle } from "lucide-react";
import { whatsappLink } from "../lib/constants";

export default function FinalCTA() {
  return (
    <section className="relative overflow-hidden bg-bg py-14 sm:py-20 lg:py-28">
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/10 blur-[110px] sm:h-[28rem] sm:w-[28rem]"
      />

      <div className="container-page relative flex flex-col items-center text-center motion-safe:animate-fade-up">
        <h2 className="max-w-2xl font-display text-4xl leading-[0.95] text-ink sm:text-5xl lg:text-6xl">
          YOUR STRONGEST
          <br />
          VERSION <span className="text-gold">STARTS HERE.</span>
        </h2>
        <p className="mt-5 max-w-md text-sm leading-relaxed text-ink-muted sm:text-base">
          Start your fitness journey at Royal Fitness Club Branch 3.
        </p>

        <div className="mt-8 flex w-full max-w-xs flex-col gap-3 sm:w-auto sm:max-w-none sm:flex-row">
          <a
            href={whatsappLink("Hi Royal Fitness Club, I want to join.")}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary group"
          >
            Join Now
            <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
          </a>
          <a
            href={whatsappLink("Hi Royal Fitness Club, I have a question.")}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary group"
          >
            <MessageCircle size={16} />
            WhatsApp Us
          </a>
        </div>
      </div>
    </section>
  );
}
