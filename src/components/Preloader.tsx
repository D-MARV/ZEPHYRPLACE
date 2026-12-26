"use client";

import { useEffect, useState } from "react";
import styles from "./Preloader.module.css";

interface PreloaderProps {
  logoSrc?: string;
}

export function Preloader({ logoSrc = "/gemini-svg.svg" }: PreloaderProps) {
  // Always start mounted/visible on initial paint so refresh never flashes the hero first
  const [phase, setPhase] = useState<"enter" | "lift" | "done">("enter");

  useEffect(() => {
    setPhase("enter");

    // Hold through the ~3s lockup + center-outward gold stroke, then lift curtain
    const liftTimer = window.setTimeout(() => {
      setPhase("lift");
    }, 2450);

    // Unmount only after the curtain lift finishes (~3.25s total)
    const doneTimer = window.setTimeout(() => {
      setPhase("done");
    }, 3250);

    return () => {
      window.clearTimeout(liftTimer);
      window.clearTimeout(doneTimer);
    };
  }, []);

  if (phase === "done") return null;

  return (
    <div
      aria-label="Loading Zephyr Place"
      className={`${styles.curtain} ${phase === "lift" ? styles.curtainLift : ""}`}
      data-phase={phase}
      role="status"
    >
      <div className={styles.inner}>
        <div className={styles.lockup}>
          <div className={styles.badge}>
            <div className={styles.badgeInner}>
              <img
                alt="Zephyr Place"
                className={styles.logo}
                decoding="sync"
                loading="eager"
                src={logoSrc}
              />
            </div>
          </div>

          <div className={styles.wordmarkBlock}>
            <span className={styles.wordmark}>ZEPHYR PLACE</span>
            <span className={styles.subline}>PRIVATE SUITES &amp; LIVING</span>
          </div>
        </div>

        <div aria-hidden="true" className={styles.ruleTrack}>
          <div className={styles.ruleFill} />
        </div>
      </div>
    </div>
  );
}