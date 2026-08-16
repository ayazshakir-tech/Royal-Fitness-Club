import { useEffect, useRef } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

interface LightboxImage {
  src: string;
  alt: string;
}

interface LightboxProps {
  images: LightboxImage[];
  index: number;
  onClose: () => void;
  onNavigate: (index: number) => void;
}

export default function Lightbox({ images, index, onClose, onNavigate }: LightboxProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const hasMultiple = images.length > 1;

  const goPrev = () => onNavigate((index - 1 + images.length) % images.length);
  const goNext = () => onNavigate((index + 1) % images.length);

  useEffect(() => {
    closeButtonRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft" && hasMultiple) goPrev();
      if (e.key === "ArrowRight" && hasMultiple) goNext();
    };

    document.addEventListener("keydown", onKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index]);

  const image = images[index];
  if (!image) return null;

  return (
    <div
      className="fixed inset-0 z-[10000] flex items-center justify-center bg-bg/95 backdrop-blur-sm animate-fade"
      onMouseDown={(e) => {
        if (e.target === dialogRef.current) onClose();
      }}
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label="Gallery image viewer"
    >
      <button
        ref={closeButtonRef}
        type="button"
        onClick={onClose}
        aria-label="Close image viewer"
        className="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-full border border-white/15 text-ink transition-colors hover:border-gold hover:text-gold sm:right-6 sm:top-6"
      >
        <X size={22} />
      </button>

      {hasMultiple && (
        <button
          type="button"
          onClick={goPrev}
          aria-label="Previous image"
          className="absolute left-2 grid h-11 w-11 place-items-center rounded-full border border-white/15 text-ink transition-colors hover:border-gold hover:text-gold sm:left-6"
        >
          <ChevronLeft size={22} />
        </button>
      )}

      <img
        src={image.src}
        alt={image.alt}
        className="max-h-[85vh] max-w-[90vw] rounded-sm object-contain"
      />

      {hasMultiple && (
        <button
          type="button"
          onClick={goNext}
          aria-label="Next image"
          className="absolute right-2 grid h-11 w-11 place-items-center rounded-full border border-white/15 text-ink transition-colors hover:border-gold hover:text-gold sm:right-6"
        >
          <ChevronRight size={22} />
        </button>
      )}

      {hasMultiple && (
        <p className="absolute bottom-6 text-xs font-medium uppercase tracking-wider text-ink-muted">
          {index + 1} / {images.length}
        </p>
      )}
    </div>
  );
}
