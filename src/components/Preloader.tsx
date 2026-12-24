"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import styles from "./Preloader.module.css";

const STORAGE_KEY = "zephyrplace_preloader_seen";
const TAGLINE = "Stay. Gather. Settle.";
const HERO_IMAGE = "/images/IMG-20261124-WA0245.jpg";
const HERO_IMAGE_FALLBACK = "/images/IMG-20261124-WA0246.jpg";
const LOGO_IMAGE = "/images/zephyrplace-brand-logo-transparent.png";
const OPENING_START_MS = 2200;
const COMPLETE_AT_MS = 3050;
const PHOTO_FADE_DELAY_S = 0.1;
const PHOTO_FADE_DURATION_S = 0.7;
const SWEEP_EASE = [0.22, 1, 0.36, 1] as const;
const APERTURE_EASE = [0.76, 0, 0.24, 1] as const;

export function Preloader() {
  const [isVisible, setIsVisible] = useState(true);
  const [isOpening, setIsOpening] = useState(false);
  const [useFallbackImage, setUseFallbackImage] = useState(false);

  useEffect(() => {
    let hasBeenSeen = false;

    try {
      hasBeenSeen = window.sessionStorage.getItem(STORAGE_KEY) !== null;
    } catch {
      hasBeenSeen = false;
    }

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (hasBeenSeen || prefersReducedMotion) {
      try {
        window.sessionStorage.setItem(STORAGE_KEY, "1");
      } catch {
        // Storage can be unavailable in restricted browser contexts.
      }

      document.documentElement.dataset.preloaderSeen = "true";
      setIsVisible(false);
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const openingTimer = window.setTimeout(() => {
      setIsOpening(true);
    }, OPENING_START_MS);
    const completionTimer = window.setTimeout(() => {
      try {
        window.sessionStorage.setItem(STORAGE_KEY, "1");
      } catch {
        // Storage can be unavailable in restricted browser contexts.
      }

      document.documentElement.dataset.preloaderSeen = "true";
      document.body.style.overflow = previousOverflow;
      setIsVisible(false);
    }, COMPLETE_AT_MS);

    return () => {
      window.clearTimeout(openingTimer);
      window.clearTimeout(completionTimer);
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  if (!isVisible) {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      className={`${styles.overlay}${isOpening ? ` ${styles.opening}` : ""}`}
      id="zp-preloader"
    >
      <motion.div
        animate={isOpening ? { opacity: 0, scale: 1 } : { opacity: 1, scale: 1 }}
        className={styles.photo}
        initial={{ opacity: 1, scale: 1.05 }}
        transition={{
          opacity: isOpening
            ? {
                delay: PHOTO_FADE_DELAY_S,
                duration: PHOTO_FADE_DURATION_S,
                ease: SWEEP_EASE,
              }
            : { duration: 0 },
          scale: { duration: COMPLETE_AT_MS / 1000, ease: "linear" },
        }}
      >
        <Image
          alt=""
          aria-hidden="true"
          fill
          priority
          sizes="100vw"
          src={useFallbackImage ? HERO_IMAGE_FALLBACK : HERO_IMAGE}
          onError={() => setUseFallbackImage(true)}
        />
        <div aria-hidden="true" className={styles.vignette} />
      </motion.div>

      <motion.div
        animate={isOpening ? { x: "-105%", y: "-105%", scale: 1.12 } : { x: "0%", y: "0%", scale: 1 }}
        className={`${styles.arc} ${styles.topArc}`}
        initial={{ x: "0%", y: "0%", scale: 1 }}
        transition={
          isOpening
            ? { duration: 0.75, ease: APERTURE_EASE }
            : { duration: 0 }
        }
      />
      <motion.div
        animate={isOpening ? { x: "105%", y: "105%", scale: 1.12 } : { x: "0%", y: "0%", scale: 1 }}
        className={`${styles.arc} ${styles.bottomArc}`}
        initial={{ x: "0%", y: "0%", scale: 1 }}
        transition={
          isOpening
            ? { duration: 0.75, ease: APERTURE_EASE }
            : { duration: 0 }
        }
      />

      <div className={styles.centerStage}>
        <motion.div
          animate={{ opacity: [0, 1, 1, 0], scale: [0.96, 1, 1, 0.86] }}
          className={styles.logoStage}
          initial={{ opacity: 0, scale: 0.96 }}
          transition={{
            duration: 1.35,
            ease: SWEEP_EASE,
            times: [0, 0.35 / 1.35, 1 / 1.35, 1],
          }}
        >
          <Image
            alt=""
            className={styles.logo}
            height={217}
            priority
            src={LOGO_IMAGE}
            width={668}
          />
          <span aria-hidden="true" className={styles.logoAccent} />
        </motion.div>

        <motion.div
          animate={isOpening ? { opacity: 0, scale: 1.02 } : { opacity: 1, scale: 1 }}
          className={styles.wordmarkStage}
          initial={{ opacity: 1, scale: 1 }}
          transition={isOpening ? { duration: 0.35, ease: SWEEP_EASE } : { duration: 0 }}
        >
          <motion.p
            animate={{ clipPath: "inset(0 0 0 0%)" }}
            className={styles.wordmark}
            initial={{ clipPath: "inset(0 0 0 100%)" }}
            transition={{ delay: 1.15, duration: 0.75, ease: SWEEP_EASE }}
          >
            ZEPHYR PLACE
          </motion.p>
          <motion.span
            animate={{ scaleX: 1 }}
            className={styles.goldStroke}
            initial={{ scaleX: 0 }}
            style={{ transformOrigin: "right center" }}
            transition={{ delay: 1.1, duration: 0.75, ease: SWEEP_EASE }}
          />
          <motion.p
            animate={{ clipPath: "inset(0 0 0 0%)" }}
            className={styles.tagline}
            initial={{ clipPath: "inset(0 0 0 100%)" }}
            transition={{ delay: 1.15, duration: 0.75, ease: SWEEP_EASE }}
          >
            {TAGLINE}
          </motion.p>
        </motion.div>
      </div>
    </div>
  );
}
