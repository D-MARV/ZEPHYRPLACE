"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import styles from "./ConnectedFolioRail.module.css";

export interface FolioItem {
  id: string;
  slug?: string;
  code: string;
  eyebrow: string;
  title: string;
  meta: string;
  src: string;
  alt: string;
  href: string;
}

const RETURN_STORAGE_KEY = "zephyr:folio-return:v1";

interface FolioReturnSnapshot {
  slug: string;
  index: number;
  scrollLeft: number;
  scrollY: number;
  savedAt: number;
}

interface ConnectedFolioRailProps {
  items: FolioItem[];
  className?: string;
}

export function ConnectedFolioRail({
  items,
  className = "",
}: ConnectedFolioRailProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const restoringRef = useRef(false);

  const restoreFromSnapshot = () => {
    const track = trackRef.current;
    if (!track || typeof window === "undefined") return;

    try {
      const raw = window.sessionStorage.getItem(RETURN_STORAGE_KEY);
      if (!raw) return;

      const snap = JSON.parse(raw) as FolioReturnSnapshot;
      if (Date.now() - snap.savedAt > 1000 * 60 * 30) return;

      const matchedIndex = items.findIndex(
        (item) => (item.slug ?? item.id) === snap.slug,
      );
      const targetIndex =
        matchedIndex >= 0
          ? matchedIndex
          : Math.min(Math.max(snap.index, 0), Math.max(items.length - 1, 0));

      restoringRef.current = true;
      setActiveIndex(targetIndex);

      window.requestAnimationFrame(() => {
        const targetCard = cardRefs.current[targetIndex];
        const prevBehavior = track.style.scrollBehavior;
        track.style.scrollBehavior = "auto";

        if (typeof snap.scrollLeft === "number" && snap.scrollLeft > 0) {
          track.scrollLeft = snap.scrollLeft;
        } else if (targetCard) {
          track.scrollLeft = Math.max(0, targetCard.offsetLeft - 20);
        }

        track.style.scrollBehavior = prevBehavior;

        window.setTimeout(() => {
          restoringRef.current = false;
        }, 180);
      });
    } catch {
      restoringRef.current = false;
    }
  };

  useEffect(() => {
    restoreFromSnapshot();

    const handlePageShow = (event: PageTransitionEvent) => {
      if (event.persisted) {
        restoreFromSnapshot();
      }
    };

    window.addEventListener("pageshow", handlePageShow);
    return () => window.removeEventListener("pageshow", handlePageShow);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [items]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (restoringRef.current) return;

        let bestEntry: IntersectionObserverEntry | null = null;
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          if (!bestEntry || entry.intersectionRatio > bestEntry.intersectionRatio) {
            bestEntry = entry;
          }
        }
        if (bestEntry) {
          const idx = Number(bestEntry.target.getAttribute("data-index"));
          if (!Number.isNaN(idx)) setActiveIndex(idx);
        }
      },
      {
        root: track,
        threshold: [0.6, 0.85],
      },
    );

    cardRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [items.length]);

  const handleCardClick = (
    _event: MouseEvent<HTMLAnchorElement>,
    item: FolioItem,
    idx: number,
  ) => {
    if (typeof window === "undefined") return;
    const track = trackRef.current;
    const snapshot: FolioReturnSnapshot = {
      slug: item.slug ?? item.id,
      index: idx,
      scrollLeft: track ? track.scrollLeft : 0,
      scrollY: window.scrollY,
      savedAt: Date.now(),
    };

    try {
      window.sessionStorage.setItem(RETURN_STORAGE_KEY, JSON.stringify(snapshot));
    } catch {
      // Ignore storage quota / private-mode errors
    }
  };

  if (!items.length) return null;

  const activeItem = items[activeIndex] ?? items[0];
  const totalLabel = String(items.length).padStart(2, "0");
  const activeLabel = String(activeIndex + 1).padStart(2, "0");

  return (
    <div className={`${styles.folio} ${className}`}>
      <div aria-hidden="true" className={styles.stem} />

      <div className={styles.header}>
        <span className={styles.index}>
          {activeLabel} / {totalLabel} · {activeItem.code}
        </span>
        <span className={styles.hint}>Swipe →</span>
      </div>

      <div
        aria-label="Featured spaces folio"
        className={styles.track}
        ref={trackRef}
        role="region"
      >
        {items.map((item, idx) => (
          <Link
            className={styles.card}
            data-index={idx}
            href={item.href}
            key={item.id}
            onClick={(e) => handleCardClick(e, item, idx)}
            ref={(el) => {
              cardRefs.current[idx] = el;
            }}
          >
            <div className={styles.media}>
              <Image
                alt={item.alt}
                className={styles.photo}
                fill
                sizes="86vw"
                src={item.src}
              />
            </div>

            <div className={styles.body}>
              <div className={styles.eyebrow}>{item.eyebrow}</div>
              <div className={styles.titleRow}>
                <span className={styles.title}>{item.title}</span>
                <span aria-hidden="true" className={styles.arrow}>
                  ↗
                </span>
              </div>
              <div className={styles.meta}>{item.meta}</div>
            </div>
          </Link>
        ))}
      </div>

      <div className={styles.footer}>
        <div className={styles.caption}>
          <strong>{activeItem.code}</strong> — {activeItem.meta}
        </div>
        <div aria-hidden="true" className={styles.progressTrack}>
          <div
            className={styles.progressFill}
            style={{
              width: `${((activeIndex + 1) / items.length) * 100}%`,
            }}
          />
        </div>
      </div>
    </div>
  );
}