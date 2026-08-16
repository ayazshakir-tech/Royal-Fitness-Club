import { MessageCircle } from "lucide-react";
import { whatsappLink } from "../lib/constants";

export default function FloatingWhatsApp() {
  return (
    <a
      href={whatsappLink("Hi Royal Fitness Club, I want to know more.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Royal Fitness Club on WhatsApp"
      className="fixed right-5 z-40 grid h-[52px] w-[52px] place-items-center rounded-full bg-gold text-bg shadow-lg shadow-black/40 transition-transform duration-300 hover:scale-105 active:scale-95 sm:right-6"
      style={{ bottom: "max(20px, env(safe-area-inset-bottom, 20px))" }}
    >
      <MessageCircle size={24} strokeWidth={2} />
    </a>
  );
}
