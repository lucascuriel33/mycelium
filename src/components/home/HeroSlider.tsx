"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import Image from "next/image";
import Link from "next/link";

// ── Types ──────────────────────────────────────────────────
export interface Slide {
  id: string;
  imageUrl: string;
  heading: string;
  subheading: string;
  ctaText?: string | null;
  ctaLink?: string | null;
}

interface HeroSliderProps {
  slides: Slide[];
  autoplayInterval?: number; // ms, default 6000
}

// ── Arrow Button ───────────────────────────────────────────
function ArrowButton({
  direction,
  onClick,
}: {
  direction: "prev" | "next";
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      aria-label={direction === "prev" ? "Previous slide" : "Next slide"}
      className="neu-icon w-12 h-12 transition-all duration-neu ease-neu
                 hover:shadow-neu-ext-sm hover:-translate-y-[1px]
                 active:shadow-neu-inset active:translate-y-[0.5px]"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="w-5 h-5"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2.5}
      >
        {direction === "prev" ? (
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
        ) : (
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
        )}
      </svg>
    </button>
  );
}

// ── Dot Indicator ──────────────────────────────────────────
function DotIndicator({
  total,
  active,
  onSelect,
}: {
  total: number;
  active: number;
  onSelect: (index: number) => void;
}) {
  return (
    <div className="flex items-center gap-3">
      {Array.from({ length: total }).map((_, i) => (
        <button
          key={i}
          onClick={() => onSelect(i)}
          aria-label={`Go to slide ${i + 1}`}
          aria-current={i === active ? "true" : undefined}
          className={`rounded-full transition-all duration-neu ease-neu
                     ${
                       i === active
                         ? "w-10 h-3 shadow-neu-inset bg-neu-accent"
                         : "w-3 h-3 shadow-neu-ext-sm bg-neu-bg hover:shadow-neu-ext hover:-translate-y-[1px]"
                     }`}
        />
      ))}
    </div>
  );
}

// ── Progress Bar ───────────────────────────────────────────
function ProgressBar({
  duration,
  running,
}: {
  duration: number;
  running: boolean;
}) {
  return (
    <div className="absolute bottom-0 left-0 right-0 h-1 rounded-full overflow-hidden shadow-neu-inset mx-8 mb-4">
      <div
        className="h-full bg-neu-accent/60 rounded-full"
        style={{
          animation: running ? `progress ${duration}ms linear` : "none",
          width: running ? undefined : "0%",
        }}
      />
      <style>{`
        @keyframes progress {
          from { width: 0%; }
          to   { width: 100%; }
        }
      `}</style>
    </div>
  );
}

// ── Hero Slider ────────────────────────────────────────────
export default function HeroSlider({
  slides,
  autoplayInterval = 6000,
}: HeroSliderProps) {
  const [current, setCurrent] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const progressKey = useRef(0); // force re-mount progress bar

  const total = slides.length;

  const goTo = useCallback(
    (index: number) => {
      if (isTransitioning) return;
      setIsTransitioning(true);
      setCurrent((index + total) % total);
      progressKey.current += 1;
      setTimeout(() => setIsTransitioning(false), 500);
    },
    [total, isTransitioning]
  );

  const next = useCallback(() => goTo(current + 1), [current, goTo]);
  const prev = useCallback(() => goTo(current - 1), [current, goTo]);

  // Autoplay
  useEffect(() => {
    if (isPaused || total <= 1) return;
    timeoutRef.current = setTimeout(next, autoplayInterval);
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [current, isPaused, next, autoplayInterval, total]);

  if (!slides.length) return null;
  const slide = slides[current];

  return (
    <section
      className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      aria-roledescription="carousel"
      aria-label="Featured content"
    >
      <div className="neu-card overflow-hidden relative">
        {/* ── Image Well (inset) ── */}
        <div className="relative aspect-[21/9] sm:aspect-[2.4/1] rounded-container overflow-hidden shadow-neu-inset-deep m-3 sm:m-4">
          {slides.map((s, i) => (
            <div
              key={s.id}
              className={`absolute inset-0 transition-all duration-700 ease-neu
                         ${i === current ? "opacity-100 scale-100" : "opacity-0 scale-105"}`}
              aria-hidden={i !== current}
            >
              <Image
                src={s.imageUrl}
                alt={s.heading || `Slide ${i + 1}`}
                fill
                className="object-cover"
                sizes="(max-width: 1280px) 100vw, 1280px"
                priority={i === 0}
              />
              {/* Gradient overlay for text legibility */}
              <div className="absolute inset-0 bg-gradient-to-r from-[#3D4852]/70 via-[#3D4852]/30 to-transparent" />
            </div>
          ))}

          {/* ── Text Content ── */}
          <div
            className={`absolute inset-0 flex flex-col justify-center px-8 sm:px-12 lg:px-16
                        max-w-2xl transition-all duration-500 ease-neu
                        ${isTransitioning ? "opacity-0 translate-y-4" : "opacity-100 translate-y-0"}`}
          >
            {slide.subheading && (
              <span className="inline-block mb-3 px-4 py-1.5 rounded-full text-xs font-body font-medium
                             bg-white/15 text-white/90 backdrop-blur-sm w-fit">
                {slide.subheading}
              </span>
            )}

            <h1 className="font-display font-extrabold text-2xl sm:text-4xl lg:text-5xl
                          tracking-tight text-white leading-tight drop-shadow-lg">
              {slide.heading}
            </h1>

            {slide.ctaText && slide.ctaLink && (
              <div className="mt-6">
                <Link
                  href={slide.ctaLink}
                  className="inline-flex items-center gap-2 px-7 py-3.5
                            rounded-base font-display font-bold text-sm
                            bg-neu-accent text-white
                            shadow-[4px_4px_10px_rgba(0,0,0,0.25),-2px_-2px_8px_rgba(255,255,255,0.1)]
                            transition-all duration-neu ease-neu
                            hover:bg-neu-accent-light hover:-translate-y-[1px]
                            hover:shadow-[6px_6px_14px_rgba(0,0,0,0.3),-3px_-3px_10px_rgba(255,255,255,0.15)]
                            active:translate-y-[0.5px] active:shadow-[inset_3px_3px_6px_rgba(0,0,0,0.2)]"
                >
                  {slide.ctaText}
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>
              </div>
            )}
          </div>
        </div>

        {/* ── Controls Bar ── */}
        {total > 1 && (
          <div className="flex items-center justify-between px-4 sm:px-6 py-4">
            {/* Arrows */}
            <div className="flex items-center gap-2">
              <ArrowButton direction="prev" onClick={prev} />
              <ArrowButton direction="next" onClick={next} />
            </div>

            {/* Dots */}
            <DotIndicator total={total} active={current} onSelect={goTo} />

            {/* Slide counter */}
            <div className="hidden sm:flex items-center gap-2 neu-badge">
              <span className="font-display font-bold text-neu-fg">
                {String(current + 1).padStart(2, "0")}
              </span>
              <span className="text-neu-muted">/</span>
              <span className="text-neu-muted">
                {String(total).padStart(2, "0")}
              </span>
            </div>
          </div>
        )}

        {/* ── Autoplay progress ── */}
        {total > 1 && (
          <ProgressBar
            key={progressKey.current}
            duration={autoplayInterval}
            running={!isPaused}
          />
        )}
      </div>
    </section>
  );
}
