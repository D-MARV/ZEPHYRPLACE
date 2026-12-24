"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useEffect, useState } from "react";

type HeroSlide = {
  id: string;
  label: string;
  src: string;
  fallbackSrc: string;
  alt: string;
};

const INTERVAL_MS = 1700;
const HERO_SLIDES: HeroSlide[] = [
  {
    // TODO: Replace with the approved high-resolution architectural exterior.
    id: "exterior",
    label: "Property exterior",
    src: "/images/IMG-20261124-WA0245.jpg",
    fallbackSrc: "/images/IMG-20261124-WA0246.jpg",
    alt: "Exterior of ZephyrPlace residences in Ibadan",
  },
  {
    // TODO: Replace with the approved high-resolution furnished suite photo.
    id: "suite",
    label: "Furnished suite",
    src: "/images/IMG-20261124-WA0022.jpg",
    fallbackSrc: "/images/IMG-20261124-WA0123.jpg",
    alt: "Furnished living area in a ZephyrPlace suite",
  },
  {
    // TODO: Replace with the approved high-resolution pool and lounge photo.
    id: "amenities",
    label: "Pool and amenities",
    src: "/images/IMG-20261124-WA0066.jpg",
    fallbackSrc: "/images/IMG-20261124-WA0155.jpg",
    alt: "Shared pool and amenities at ZephyrPlace",
  },
];

export function Hero() {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [activeSlide, setActiveSlide] = useState(0);
  const [failedSlides, setFailedSlides] = useState<Set<string>>(() => new Set());
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const visibleSlideIndex = prefersReducedMotion ? 0 : activeSlide;
  const visibleSlide = HERO_SLIDES[visibleSlideIndex];

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setPrefersReducedMotion(mediaQuery.matches);

    updatePreference();
    mediaQuery.addEventListener("change", updatePreference);

    return () => mediaQuery.removeEventListener("change", updatePreference);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion || isHovered || isFocused) {
      return;
    }

    const timer = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % HERO_SLIDES.length);
    }, INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [isFocused, isHovered, prefersReducedMotion]);

  return (
    <section aria-label="Welcome to ZephyrPlace" className="zephyr-hero hero-page-wrapper">
      <div
        className="zephyr-hero-card"
        onBlurCapture={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) {
            setIsFocused(false);
          }
        }}
        onFocusCapture={() => setIsFocused(true)}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <AnimatePresence initial={false} mode="popLayout">
          <motion.div
            animate={{ x: 0 }}
            className="zephyr-hero-slide"
            exit={{ x: "-100%" }}
            initial={prefersReducedMotion ? false : { x: "100%" }}
            key={visibleSlide.id}
            style={{ position: "absolute", inset: 0, zIndex: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <Image
              alt={visibleSlide.alt}
              className="zephyr-hero-photo"
              data-slide={visibleSlide.id}
              fill
              onError={() => {
                if (!failedSlides.has(visibleSlide.id)) {
                  setFailedSlides((previous) => new Set(previous).add(visibleSlide.id));
                }
              }}
              priority={visibleSlideIndex === 0}
              sizes="(max-width: 639px) calc(100vw - 20px), (max-width: 1023px) calc(100vw - 32px), calc(100vw - 40px)"
              src={failedSlides.has(visibleSlide.id) ? visibleSlide.fallbackSrc : visibleSlide.src}
            />
          </motion.div>
        </AnimatePresence>

        <div
          aria-hidden="true"
          className="zephyr-hero-scrim"
          style={{
            background:
              "linear-gradient(to top, rgba(17,17,19,.85) 0%, rgba(17,17,19,.35) 55%, rgba(17,17,19,.25) 100%)",
          }}
        />

        <div
          aria-label={`Hero images, slide ${visibleSlideIndex + 1} of ${HERO_SLIDES.length}`}
          className="zephyr-slide-controls"
          role="group"
          style={{
            position: "absolute",
            top: 24,
            right: 24,
            zIndex: 6,
            display: "flex",
            alignItems: "center",
            gap: 2,
            padding: 0,
            background: "transparent",
          }}
        >
          {HERO_SLIDES.map((slide, index) => (
            <button
              aria-label={`Show ${slide.label} photo`}
              aria-pressed={visibleSlideIndex === index}
              disabled={prefersReducedMotion}
              key={slide.id}
              onClick={() => setActiveSlide(index)}
              style={{
                display: "grid",
                width: 24,
                height: 24,
                placeItems: "center",
                padding: 0,
                border: 0,
                background: "transparent",
                cursor: prefersReducedMotion ? "default" : "pointer",
              }}
              type="button"
            >
              <span
                aria-hidden="true"
                style={{
                  width: 13,
                  height: 1.5,
                  borderRadius: 999,
                  background:
                    visibleSlideIndex === index ? "#C69B4B" : "rgba(255,255,255,.45)",
                }}
              />
            </button>
          ))}
          <span
            aria-hidden="true"
            style={{
              marginLeft: 3,
              color: "rgba(255,255,255,.68)",
              fontSize: 9,
              fontVariantNumeric: "tabular-nums",
              letterSpacing: ".08em",
              whiteSpace: "nowrap",
            }}
          >
            {String(visibleSlideIndex + 1).padStart(2, "0")} / 03
          </span>
        </div>

        <div className="zephyr-hero-copy">
          <p className="zephyr-location-eyebrow">BODIJA • IBADAN</p>
          <p aria-hidden="true" className="zephyr-hero-wordmark">ZEPHYR PLACE</p>
          <h1>STAY. GATHER.<br />BELONG.</h1>
          <p>Thoughtful spaces for every kind of moment.</p>
          <div className="zephyr-actions">
            <Link
              className="group inline-flex items-center gap-3 rounded-full bg-[#FAF9F6] px-6 py-3.5 text-xs font-medium uppercase tracking-[0.14em] text-[#111113] transition-colors duration-300 hover:bg-[#C69B4B] sm:px-7 sm:text-sm"
              href="/listings"
            >
              <span>Explore Spaces</span>
              <ArrowUpRight
                aria-hidden="true"
                className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </Link>
            <a
              className="inline-flex items-center gap-2.5 rounded-full border border-[#C69B4B]/70 bg-[#111113]/50 px-6 py-3.5 text-xs font-medium uppercase tracking-[0.14em] text-[#FAF9F6] backdrop-blur-md transition-all duration-300 hover:border-[#C69B4B] hover:bg-[#C69B4B] hover:text-[#111113] sm:px-7 sm:text-sm"
              href="https://wa.me/2348033247888"
              rel="noopener noreferrer"
              target="_blank"
            >
              Inquire
            </a>
          </div>
        </div>

        <div className="zephyr-preview-stack" aria-label="Featured ZephyrPlace spaces">
          <Link className="zephyr-preview-card" href="/shortlets-events">
            <span className="zephyr-preview-image">
              <Image
                alt="Shortlet suite interior"
                fill
                sizes="96px"
                src="/images/IMG-20261124-WA0022.jpg"
              />
            </span>
            <span className="zephyr-preview-copy">
              <strong>Shortlet Suites 01–03</strong>
              <small>Furnished suites</small>
            </span>
            <span aria-hidden="true" className="zephyr-preview-arrow">↗</span>
          </Link>

          <Link className="zephyr-preview-card" href="/shortlets-events">
            <span className="zephyr-preview-image">
              <Image
                alt="Pool and lounge amenity"
                fill
                sizes="96px"
                src="/images/IMG-20261124-WA0066.jpg"
              />
            </span>
            <span className="zephyr-preview-copy">
              <strong>Pool, Gym &amp; BBQ Lounge</strong>
              <small>Gathering spaces</small>
            </span>
            <span aria-hidden="true" className="zephyr-preview-arrow">↗</span>
          </Link>
        </div>

        <style jsx global>{`
          @media (max-width: 767px) {
            .zephyr-hero-photo[data-slide="exterior"] {
              object-position: 50% 48%;
            }

            .zephyr-hero-photo[data-slide="suite"] {
              object-position: 50% 48%;
            }

            .zephyr-hero-photo[data-slide="amenities"] {
              object-position: 53% 52%;
            }

            .zephyr-hero-card .zephyr-display-title {
              display: none;
            }

            .zephyr-slide-controls {
              top: 16px !important;
              right: auto !important;
              left: 16px !important;
            }

            .zephyr-slide-controls button {
              width: 44px !important;
              height: 44px !important;
            }
          }
        `}</style>
      </div>
    </section>
  );
}
