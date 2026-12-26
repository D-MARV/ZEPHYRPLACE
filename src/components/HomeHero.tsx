"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import styles from "./HomeHero.module.css";

const MOBILE_SLIDES = [
  {
    src: "/images/IMG-20261124-WA0022.jpg",
  },
  {
    src: "/images/IMG-20261124-WA0090.jpg",
  },
  {
    src: "/images/IMG-20261124-WA0066.jpg",
  },
] as const;

const LEFT_SLIDES = [
  {
    src: "/images/IMG-20261124-WA0022.jpg",
  },
  {
    src: "/images/IMG-20261124-WA0090.jpg",
  },
  {
    src: "/images/IMG-20261124-WA0066.jpg",
  },
] as const;

const RIGHT_SLIDES = [
  {
    src: "/images/IMG-20261124-WA0090.jpg",
  },
  {
    src: "/images/IMG-20261124-WA0155.jpg",
  },
  {
    src: "/images/IMG-20261124-WA0248.jpg",
  },
] as const;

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

const INTERVAL_MS = 3500;

export function HomeHero() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [failedSrcs, setFailedSrcs] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const id = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % 3);
    }, INTERVAL_MS);

    return () => window.clearInterval(id);
  }, []);

  const currentIndex = activeIndex % 3;

  const handleImageError = (src: string) => {
    setFailedSrcs((prev) => (prev[src] ? prev : { ...prev, [src]: true }));
  };

  return (
    <section
      aria-label="Welcome to ZephyrPlace"
      className={`${styles.hero} home-hero`}
    >
      <div aria-hidden="true" className={styles.backdrop}>
        {/* Mobile single-pane 3-image loop */}
        <div className={`${styles.pane} ${styles.mobileOnly}`}>
          {MOBILE_SLIDES.map((slide, idx) => (
            <div
              key={`mobile-${idx}-${slide.src}`}
              className={`${styles.slide} ${
                idx === currentIndex ? styles.slideActive : ""
              }`}
            >
              {!failedSrcs[slide.src] && (
                <Image
                  alt=""
                  className={styles.photo}
                  fill
                  onError={() => handleImageError(slide.src)}
                  priority={idx === 0}
                  sizes="100vw"
                  src={slide.src}
                />
              )}
            </div>
          ))}
        </div>

        {/* Desktop left pane 3-image loop */}
        <div className={`${styles.pane} ${styles.desktopOnly}`}>
          {LEFT_SLIDES.map((slide, idx) => (
            <div
              key={`left-${idx}-${slide.src}`}
              className={`${styles.slide} ${
                idx === currentIndex ? styles.slideActive : ""
              }`}
            >
              {!failedSrcs[slide.src] && (
                <Image
                  alt=""
                  className={styles.photo}
                  fill
                  onError={() => handleImageError(slide.src)}
                  priority={idx === 0}
                  sizes="50vw"
                  src={slide.src}
                />
              )}
            </div>
          ))}
        </div>

        {/* Desktop right pane 3-image loop */}
        <div className={`${styles.pane} ${styles.desktopOnly}`}>
          {RIGHT_SLIDES.map((slide, idx) => (
            <div
              key={`right-${idx}-${slide.src}`}
              className={`${styles.slide} ${
                idx === currentIndex ? styles.slideActive : ""
              }`}
            >
              {!failedSrcs[slide.src] && (
                <Image
                  alt=""
                  className={styles.photo}
                  fill
                  onError={() => handleImageError(slide.src)}
                  priority={idx === 0}
                  sizes="50vw"
                  src={slide.src}
                />
              )}
            </div>
          ))}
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