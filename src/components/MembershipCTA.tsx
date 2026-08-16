import { Instagram, MessageCircle, ArrowRight } from "lucide-react";
import { BUSINESS, whatsappLink } from "../lib/constants";

export default function MembershipCTA() {
  return (
    <section className="relative overflow-hidden bg-bg py-14 sm:py-20 lg:py-28">
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/10 blur-[100px] sm:h-96 sm:w-96"
      />

      <div className="container-page relative flex flex-col gap-10 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-lg">
          <h2 className="font-display text-4xl leading-[0.95] text-ink sm:text-5xl lg:text-6xl">
            READY TO <span className="text-gold">START?</span>
          </h2>
          <p className="mt-5 text-sm leading-relaxed text-ink-muted sm:text-base">
            Your fitness journey starts with one decision.
          </p>

          <a
            href={BUSINESS.instagramLink}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-ink-muted transition-colors hover:text-gold"
          >
            <Instagram size={16} />
            Follow Royal Fitness — {BUSINESS.instagram}
          </a>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <a
            href={whatsappLink("Hi Royal Fitness Club, I want to join.")}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary group"
          >
            Join Royal Fitness
            <ArrowRight
              size={16}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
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
