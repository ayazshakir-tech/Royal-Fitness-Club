import { useState } from "react";
import { Expand } from "lucide-react";
import Lightbox from "./Lightbox";

const GALLERY_IMAGES = [
  {
    webp: "/assets/images/hero-1600.webp",
    jpg: "/assets/images/hero-1600.jpg",
    alt: "Training floor at Royal Fitness Club Branch 3",
  },
  {
    webp: "/assets/images/about-gym.webp",
    jpg: "/assets/images/about-gym.jpg",
    alt: "Training equipment and benches at Royal Fitness Club Branch 3",
  },
  {
    webp: "/assets/images/gym-photo-1.webp",
    jpg: "/assets/images/gym-photo-1.jpg",
    alt: "Gym equipment and weight training area at Royal Fitness Club Branch 3",
  },
  {
    webp: "/assets/images/gym-photo-3.webp",
    jpg: "/assets/images/gym-photo-3.jpg",
    alt: "Interior view of Royal Fitness Club Branch 3 training floor",
  },
] as const;

function GalleryTile({
  image,
  index,
  onOpen,
  eager = false,
  large = false,
}: {
  image: (typeof GALLERY_IMAGES)[number];
  index: number;
  onOpen: (i: number) => void;
  eager?: boolean;
  large?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={() => onOpen(index)}
      aria-label={`View larger image: ${image.alt}`}
      className={`group relative overflow-hidden rounded-sm border border-white/10 text-left transition-colors duration-300 hover:border-gold/50 ${
        large ? "aspect-[16/9] w-full sm:aspect-[21/9]" : "aspect-square w-full"
      }`}
    >
      <picture>
        <source srcSet={image.webp} type="image/webp" />
        <img
          src={image.jpg}
          alt={image.alt}
          loading={eager ? "eager" : "lazy"}
          decoding="async"
          width={1200}
          height={800}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </picture>

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-bg/80 via-bg/0 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
        <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold">
          Branch 03
        </span>
        <span className="flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider text-ink">
          View <Expand size={12} />
        </span>
      </div>
    </button>
  );
}

export default function Gallery() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  return (
    <section id="gallery" className="bg-bg-secondary py-14 sm:py-20 lg:py-28">
      <div className="container-page">
        <div className="max-w-xl">
          <p className="eyebrow">Inside Royal Fitness</p>
          <h2 className="mt-4 font-display text-4xl leading-[0.95] text-ink sm:text-5xl lg:text-6xl">
            SEE THE
            <br />
            <span className="text-gold">GYM.</span>
          </h2>
          <p className="mt-5 text-sm leading-relaxed text-ink-muted sm:text-base">
            Take a look inside Royal Fitness Club Branch 3.
          </p>
        </div>

        <div className="mt-8 sm:mt-16">
          <GalleryTile image={GALLERY_IMAGES[0]} index={0} onOpen={setLightboxIndex} eager large />

          <div className="mt-4 grid grid-cols-3 gap-3 sm:mt-5 sm:gap-5">
            {GALLERY_IMAGES.slice(1).map((image, i) => (
              <GalleryTile
                key={image.jpg}
                image={image}
                index={i + 1}
                onOpen={setLightboxIndex}
              />
            ))}
          </div>
        </div>
      </div>

      {lightboxIndex !== null && (
        <Lightbox
          images={GALLERY_IMAGES.map((img) => ({ src: img.jpg, alt: img.alt }))}
          index={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onNavigate={setLightboxIndex}
        />
      )}
    </section>
  );
}
