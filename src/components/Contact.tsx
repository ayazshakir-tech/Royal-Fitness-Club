import { MessageCircle, Instagram, MapPin } from "lucide-react";
import { BUSINESS, whatsappLink } from "../lib/constants";
import ContactCard from "./ui/ContactCard";

export default function Contact() {
  return (
    <section id="contact" className="bg-bg py-14 sm:py-20 lg:py-28">
      <div className="container-page">
        <div className="max-w-xl">
          <p className="eyebrow">Get In Touch</p>
          <h2 className="mt-4 font-display text-4xl leading-[0.95] text-ink sm:text-5xl lg:text-6xl">
            READY TO
            <br />
            <span className="text-gold">JOIN?</span>
          </h2>
          <p className="mt-5 text-sm leading-relaxed text-ink-muted sm:text-base">
            Have a question about membership, timings or personal training?
            Contact Royal Fitness Club Branch 3.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:mt-16 sm:grid-cols-2 lg:grid-cols-3">
          <ContactCard
            icon={MessageCircle}
            label="WhatsApp"
            value={BUSINESS.whatsapp}
            ctaLabel="Chat on WhatsApp"
            href={whatsappLink("Hi Royal Fitness Club, I want to know about membership.")}
          />
          <ContactCard
            icon={Instagram}
            label="Instagram"
            value={BUSINESS.instagram}
            ctaLabel="Follow Us"
            href={BUSINESS.instagramLink}
          />
          <ContactCard
            icon={MapPin}
            label="Visit Us"
            value={BUSINESS.location}
            ctaLabel="Get Directions"
            href={BUSINESS.mapsLink}
          />
        </div>
      </div>
    </section>
  );
}
