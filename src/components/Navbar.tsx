import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { BUSINESS, NAV_LINKS } from "../lib/constants";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeHref, setActiveHref] = useState("#home");
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  // Toggle solid nav background after leaving the hero region.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lightweight scroll-spy: highlight the nav link for the section in view.
  useEffect(() => {
    const sections = NAV_LINKS.map((link) =>
      document.querySelector<HTMLElement>(link.href)
    ).filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length > 0) {
          const topMost = visible.reduce((a, b) =>
            a.boundingClientRect.top < b.boundingClientRect.top ? a : b
          );
          setActiveHref(`#${topMost.target.id}`);
        }
      },
      { rootMargin: "-45% 0px -45% 0px" }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  // Escape closes the mobile menu; lock background scroll while it's open.
  useEffect(() => {
    if (!menuOpen) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
          scrolled || menuOpen
            ? "border-b border-gold/25 bg-bg/90 backdrop-blur-md"
            : "border-b border-transparent bg-gradient-to-b from-black/50 to-transparent"
        }`}
      >
        <nav className="container-page flex h-16 items-center justify-between sm:h-20" aria-label="Primary">
          <a href="#home" className="flex items-center gap-3 shrink-0" onClick={closeMenu}>
            <img
              src="/assets/images/logo.webp"
              alt="Royal Fitness Club logo"
              width={44}
              height={44}
              className="h-9 w-9 rounded-full object-cover sm:h-11 sm:w-11"
            />
            <span className="font-display text-lg leading-none tracking-widest text-ink sm:text-xl">
              ROYAL FITNESS <span className="text-gold">CLUB</span>
            </span>
          </a>

          {/* Desktop links */}
          <ul className="hidden items-center gap-8 lg:flex">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  aria-current={activeHref === link.href ? "page" : undefined}
                  className={`text-xs font-semibold uppercase tracking-[0.15em] transition-colors hover:text-gold ${
                    activeHref === link.href ? "text-gold" : "text-ink/80"
                  }`}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="hidden lg:block">
            <a href={BUSINESS.whatsappLink} className="btn-primary" target="_blank" rel="noopener noreferrer">
              Join Now
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            ref={menuButtonRef}
            type="button"
            className="relative z-[9999] grid h-10 w-10 place-items-center rounded-sm text-ink lg:hidden"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((v) => !v)}
          >
            {menuOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </nav>
      </header>

      {/* Mobile menu — deliberately a sibling of <header>, not a descendant.
          Header can pick up backdrop-blur when scrolled/open, and on several
          mobile browsers an ancestor with backdrop-filter creates a new
          containing block for position:fixed children, which broke this
          panel's sizing before. Keeping it outside header removes that risk
          entirely regardless of what header's styling does. */}
      <div
        id="mobile-menu"
        className={`fixed left-0 right-0 top-16 z-[9999] max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-gold/25 bg-[#080808] transition-[opacity,transform,visibility] duration-200 sm:top-20 sm:max-h-[calc(100dvh-5rem)] lg:hidden ${
          menuOpen
            ? "visible translate-y-0 opacity-100 pointer-events-auto"
            : "invisible -translate-y-2 opacity-0 pointer-events-none"
        }`}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
      >
        <ul className="container-page flex flex-col py-4">
          {NAV_LINKS.map((link) => (
            <li key={link.href} className="border-b border-white/10">
              <a
                href={link.href}
                onClick={closeMenu}
                className="block py-4 font-display text-2xl tracking-wide text-ink transition-colors hover:text-gold"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="container-page py-6">
          <a
            href={BUSINESS.whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            onClick={closeMenu}
            className="btn-primary w-full"
          >
            Join Now
          </a>
        </div>
      </div>
    </>
  );
}
