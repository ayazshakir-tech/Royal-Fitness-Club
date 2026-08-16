import { Instagram } from "lucide-react";
import { BUSINESS, NAV_LINKS } from "../lib/constants";

const TIMINGS = [
  { time: "05:00 AM — 09:00 AM", label: "General Gym Hours" },
  { time: "09:00 AM — 04:00 PM", label: "Ladies" },
  { time: "04:00 PM — 01:00 AM", label: "Boys" },
] as const;

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-bg-secondary">
      <div className="container-page grid grid-cols-1 gap-10 py-16 sm:py-20 lg:grid-cols-4 lg:gap-8">
        {/* Brand */}
        <div>
          <p className="font-display text-2xl tracking-widest text-ink">
            ROYAL FITNESS <span className="text-gold">CLUB</span>
          </p>
          <p className="mt-1 text-xs font-semibold uppercase tracking-[0.2em] text-gold">
            Branch 03
          </p>
          <p className="mt-4 font-display text-sm leading-relaxed tracking-wide text-ink-muted">
            TRAIN HARD.
            <br />
            STAY STRONG.
            <br />
            STAY ROYAL.
          </p>
        </div>

        {/* Quick links */}
        <nav aria-label="Footer navigation">
          <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
            Quick Links
          </h3>
          <ul className="mt-5 space-y-2.5">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-sm text-ink-muted transition-colors hover:text-gold"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Contact + Social */}
        <div>
          <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">Contact</h3>
          <ul className="mt-5 space-y-2.5 text-sm text-ink-muted">
            <li>
              <a href={`tel:${BUSINESS.whatsapp.replace(/\s/g, "")}`} className="hover:text-gold">
                {BUSINESS.whatsapp}
              </a>
            </li>
            <li>{BUSINESS.location}</li>
          </ul>

          <h3 className="mt-8 text-xs font-semibold uppercase tracking-[0.2em] text-gold">
            Follow Us
          </h3>
          <a
            href={BUSINESS.instagramLink}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-2 text-sm text-ink-muted transition-colors hover:text-gold"
          >
            <Instagram size={16} />
            {BUSINESS.instagram}
          </a>
        </div>

        {/* Timings */}
        <div>
          <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
            Gym Timings
          </h3>
          <ul className="mt-5 space-y-4">
            {TIMINGS.map((t) => (
              <li key={t.label}>
                <p className="text-sm font-semibold text-ink">{t.time}</p>
                <p className="text-xs uppercase tracking-wider text-ink-muted">{t.label}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-page py-6">
          <p className="text-center text-xs text-ink-muted/70 sm:text-left">
            © 2026 Royal Fitness Club Branch 3. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
