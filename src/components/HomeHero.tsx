"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import styles from "./HomeHero.module.css";

const FALLBACK_HERO_PHOTO = "/images/IMG-20261124-WA0246.jpg";

// Replace these entries with verified filenames from public/images/ as you add them.
const leftSlides = [
  {
    src: "/images/IMG-20261124-WA0246.jpg",
    alt: "Exterior of a ZephyrPlace property in Bodija, Ibadan",
  },
  {
    src: "/images/IMG-20261124-WA0246.jpg",
    alt: "ZephyrPlace residence facade and entrance",
  },
];

const rightSlides = [
  {
    src: "/images/IMG-20261124-WA0246.jpg",
    alt: "Featured shortlet and residence view at ZephyrPlace",
  },
  {
    src: "/images/IMG-20261124-WA0246.jpg",
    alt: "Architectural courtyard and lounge view at ZephyrPlace",
  },
];

const heroStack = [
  {
    eyebrow: "Furnished Shortlet",
    title: "Shortlet Suite 01",
    meta: "2-Bed · Bodija",
    href: "/listings",
  },
  {
    eyebrow: "Private Gatherings",
    title: "Pool & BBQ Lounge",
    meta: "Events & Stays",
    href: "/shortlets-events",
  },
  {
    eyebrow: "Long-Term Living",
    title: "Annual Residence",
    meta: "3-Bed · Quiet Zone",
    href: "/listings",
  },
];

const LOOP_INTERVAL_MS = 4500;

export function HomeHero() {
  const [slideIndex, setSlideIndex] = useState(0);
  const [brokenSources, setBrokenSources] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const slideCount = Math.max(leftSlides.length, rightSlides.length, 1);
    const timer = window.setInterval(() => {
      setSlideIndex((current) => (current + 1) % slideCount);
    }, LOOP_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, []);

  const resolveSrc = (src: string, key: string) =>
    brokenSources[key] ? FALLBACK_HERO_PHOTO : src;

  return (
    <section
      aria-label="Welcome to ZephyrPlace"
      className={`${styles.hero} home-hero`}
    >
      <div aria-hidden="true" className={styles.backdrop}>
        <div className={styles.pane}>
          {leftSlides.map((slide, index) => {
            const key = `left-${index}-${slide.src}`;
            return (
              <div
                key={key}
                className={`${styles.slide} ${
                  index === slideIndex % leftSlides.length ? styles.slideActive : ""
                }`}
              >
                <Image
                  alt={slide.alt}
                  className={styles.photo}
                  fill
                  onError={() =>
                    setBrokenSources((prev) => ({ ...prev, [key]: true }))
                  }
                  priority={index === 0}
                  sizes="(max-width: 899px) 100vw, 50vw"
                  src={resolveSrc(slide.src, key)}
                />
              </div>
            );
          })}
        </div>

        <div className={`${styles.pane} ${styles.paneRight}`}>
          {rightSlides.map((slide, index) => {
            const key = `right-${index}-${slide.src}`;
            return (
              <div
                key={key}
                className={`${styles.slide} ${
                  index === slideIndex % rightSlides.length ? styles.slideActive : ""
                }`}
              >
                <Image
                  alt={slide.alt}
                  className={styles.photo}
                  fill
                  onError={() =>
                    setBrokenSources((prev) => ({ ...prev, [key]: true }))
                  }
                  priority={index === 0}
                  sizes="50vw"
                  src={resolveSrc(slide.src, key)}
                />
              </div>
            );
          })}
        </div>

        <div className={styles.divider} />
        <div className={styles.scrimHorizontal} />
        <div className={styles.scrimVertical} />
      </div>

      <div className={styles.content}>
        <div className={styles.copyColumn}>
          <p className={styles.eyebrow}>
            <span aria-hidden="true" className={styles.eyebrowRule} />
            Luxury Shortlet Living · Bodija, Ibadan
          </p>

          <h1 className={styles.title}>
            <span className={styles.titleLine}>Find your</span>
            <span className={styles.titleLine}>place to</span>
            <span className={styles.titleAccent}>feel at home.</span>
          </h1>

          <p className={styles.subtitle}>
            Thoughtful spaces for a restful stay, a special gathering, and the
            moments in between.
          </p>

          <div className={styles.actions}>
            <Link className={styles.primaryCta} href="/listings">
              Explore our spaces ↗
            </Link>
            <Link className={styles.secondaryCta} href="/shortlets-events">
              Plan a stay ↗
            </Link>
          </div>
        </div>

        <aside aria-label="Featured space previews" className={styles.stack}>
          {heroStack.map((item) => (
            <Link key={item.title} className={styles.stackCard} href={item.href}>
              <div>
                <div className={styles.stackEyebrow}>{item.eyebrow}</div>
                <div className={styles.stackTitle}>{item.title}</div>
                <div className={styles.stackMeta}>{item.meta}</div>
              </div>
              <span className={styles.stackArrow}>↗</span>
            </Link>
          ))}
        </aside>
      </div>
    </section>
  );
}