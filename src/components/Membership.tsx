import PricingCard from "./ui/PricingCard";
import { whatsappLink } from "../lib/constants";

export default function Membership() {
  return (
    <section id="membership" className="bg-bg-secondary py-14 sm:py-20 lg:py-28">
      <div className="container-page">
        <div className="max-w-xl">
          <p className="eyebrow">Membership</p>
          <h2 className="mt-4 font-display text-4xl leading-[0.95] text-ink sm:text-5xl lg:text-6xl">
            CHOOSE YOUR
            <br />
            <span className="text-gold">MEMBERSHIP.</span>
          </h2>
          <p className="mt-5 text-sm leading-relaxed text-ink-muted sm:text-base">
            Simple pricing. Focused training. No unnecessary complications.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:mt-16 md:grid-cols-2 lg:grid-cols-3">
          <PricingCard
            label="Boys"
            price="Rs. 1,500"
            priceUnit="Per Month"
            features={["Gym Access", "Regular Training", "Equipment Access"]}
            ctaLabel="Join Now"
            ctaMessage="Hi Royal Fitness Club, I want to join as a Boys member."
          />

          <PricingCard
            label="Girls"
            price="Rs. 2,500"
            priceUnit="Per Month"
            features={["Ladies Training Hours", "Equipment Access", "Regular Training"]}
            ctaLabel="Join Now"
            ctaMessage="Hi Royal Fitness Club, I want to join as a Girls member."
            highlighted
          />

          <div className="group relative flex flex-col rounded-sm border border-white/10 bg-bg-card p-7 transition-all duration-300 hover:-translate-y-1 hover:border-gold/40 sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
              Registration &amp; Treadmill
            </p>

            <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-6">
              <div>
                <p className="text-sm font-semibold uppercase tracking-wide text-ink">
                  Registration
                </p>
                <p className="text-[11px] uppercase tracking-wider text-ink-muted">One-time fee</p>
              </div>
              <span className="font-display text-2xl text-ink sm:text-3xl">Rs. 1,000</span>
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-5">
              <div>
                <p className="text-sm font-semibold uppercase tracking-wide text-ink">Treadmill</p>
                <p className="text-[11px] uppercase tracking-wider text-ink-muted">
                  For boys &amp; girls
                </p>
              </div>
              <span className="font-display text-2xl text-ink sm:text-3xl">+ Rs. 1,000</span>
            </div>

            <p className="mt-5 text-[11px] leading-relaxed text-ink-muted/80">
              Treadmill access is an additional add-on and is not included in
              the monthly membership fee.
            </p>

            <a
              href={whatsappLink("Hi Royal Fitness Club, I want to ask about registration and treadmill fees.")}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center justify-center gap-2 rounded-sm border border-gold/60 px-5 py-3 text-xs font-semibold uppercase tracking-wider text-gold transition-all duration-300 group-hover:bg-gold group-hover:text-bg"
            >
              Ask on WhatsApp →
            </a>
          </div>
        </div>

        <p className="mt-8 text-xs text-ink-muted/70">
          Prices shown are for Royal Fitness Club Branch 3.
        </p>
      </div>
    </section>
  );
}
