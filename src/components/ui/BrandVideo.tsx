import { useEffect, useRef, useState } from "react";

export default function BrandVideo() {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [shouldLoadVideo, setShouldLoadVideo] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    // Respect reduced-motion: keep the static poster image, never load video.
    if (prefersReducedMotion) return;

    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setShouldLoadVideo(true);
          observer.disconnect();
        }
      },
      { rootMargin: "200px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (shouldLoadVideo) {
      videoRef.current?.play().catch(() => {
        // Autoplay can be blocked by the browser; the poster image remains visible.
      });
    }
  }, [shouldLoadVideo]);

  return (
    <div
      ref={containerRef}
      className="relative aspect-[4/5] w-full overflow-hidden rounded-sm border border-white/10 sm:aspect-[3/4] lg:aspect-[4/5]"
    >
      {shouldLoadVideo ? (
        <video
          ref={videoRef}
          muted
          loop
          playsInline
          preload="none"
          poster="/assets/images/ashmal-video-poster.jpg"
          className="h-full w-full object-cover"
          aria-label="Royal Fitness Club brand workout video featuring Co-Founder Ashmal Butt"
        >
          <source src="/assets/video/ashmal-workout.mp4" type="video/mp4" />
        </video>
      ) : (
        <picture>
          <source srcSet="/assets/images/ashmal-video-poster.webp" type="image/webp" />
          <img
            src="/assets/images/ashmal-video-poster.jpg"
            alt="Royal Fitness Club Co-Founder Ashmal Butt training"
            width={800}
            height={1000}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover"
          />
        </picture>
      )}

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-bg via-bg/25 to-transparent" />

      <div className="pointer-events-none absolute inset-x-0 bottom-0 p-5 sm:p-7">
        <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-gold">
          Royal Fitness Club
        </p>
        <p className="mt-2 font-display text-2xl leading-[0.95] text-ink sm:text-3xl">
          DISCIPLINE
          <br />
          BUILDS RESULTS.
        </p>
        <p className="mt-2 text-[11px] uppercase tracking-wider text-ink-muted">
          Co-Founder — Ashmal Butt
        </p>
      </div>
    </div>
  );
}
