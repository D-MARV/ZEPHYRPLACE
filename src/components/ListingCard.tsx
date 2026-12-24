"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Bookmark } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import type { ListingItem } from "@/data/listings";
import styles from "./ListingCard.module.css";

type ListingCardProps = {
  listing: ListingItem;
  isSaved: boolean;
  onToggleSaved: (id: string) => void;
};

export function ListingCard({
  listing,
  isSaved,
  onToggleSaved,
}: ListingCardProps) {
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "error">(
    "idle",
  );
  const copyTimer = useRef<number | null>(null);
  const prefersReducedMotion = Boolean(useReducedMotion());

  useEffect(
    () => () => {
      if (copyTimer.current !== null) {
        window.clearTimeout(copyTimer.current);
      }
    },
    [],
  );

  const announceCopyStatus = (status: "copied" | "error") => {
    if (copyTimer.current !== null) {
      window.clearTimeout(copyTimer.current);
    }

    setCopyStatus(status);
    copyTimer.current = window.setTimeout(() => {
      setCopyStatus("idle");
      copyTimer.current = null;
    }, 2000);
  };

  const handleCopyReferral = async () => {
    const listingUrl = new URL(
      `/listings/${listing.id}`,
      window.location.origin,
    ).toString();
    const referral = `${listing.title} — ${listing.referralNote}\n${listingUrl}`;

    try {
      await navigator.clipboard.writeText(referral);
      announceCopyStatus("copied");
    } catch {
      announceCopyStatus("error");
    }
  };

  const whatsappHref = `https://wa.me/2348033247888?text=${encodeURIComponent(
    listing.whatsappMessage,
  )}`;

  return (
    <motion.article
      className={styles.card}
      initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      viewport={{ once: true, amount: "some" }}
    >
      <Link
        className={`${styles.photoFrame} ${styles[listing.aspectClass]}`}
        href={`/listings/${listing.id}`}
        aria-label={`View details for ${listing.title}`}
      >
        <img
          className={styles.photo}
          src={listing.imageSrc}
          alt={listing.imageAlt}
          loading="lazy"
        />
      </Link>

      <div className={styles.cardContent}>
        <div className={styles.metaRow}>
          <span className={styles.category}>{listing.category}</span>
          <button
            className={`${styles.saveButton} ${isSaved ? styles.isSaved : ""}`}
            type="button"
            aria-pressed={isSaved}
            aria-label={`${isSaved ? "Remove" : "Save"} ${listing.title} ${
              isSaved ? "from" : "to"
            } saved spaces`}
            onClick={() => onToggleSaved(listing.id)}
          >
            <Bookmark
              size={15}
              strokeWidth={1.6}
              fill={isSaved ? "currentColor" : "none"}
              aria-hidden="true"
            />
            <span>{isSaved ? "Saved" : "Save"}</span>
          </button>
        </div>

        <h2 className={styles.title}>
          <Link href={`/listings/${listing.id}`}>{listing.title}</Link>
        </h2>
        <p className={styles.specLine}>
          {listing.location} <span aria-hidden="true">•</span> {listing.specLine}
        </p>
        {(listing.capacityLabel || listing.tenureLabel) && (
          <p className={styles.tenure}>
            {listing.capacityLabel && (
              <>
                <strong>{listing.capacityLabel}</strong>
                {listing.tenureLabel && <span aria-hidden="true"> • </span>}
              </>
            )}
            {listing.tenureLabel}
          </p>
        )}

        <div className={styles.actions}>
          <a
            className={styles.inquire}
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
          >
            Inquire
            <ArrowUpRight size={15} strokeWidth={1.7} aria-hidden="true" />
          </a>
          <button
            className={styles.copyReferral}
            type="button"
            onClick={handleCopyReferral}
            aria-label={`Copy referral for ${listing.title}`}
          >
            {copyStatus === "copied"
              ? "Copied ✓"
              : copyStatus === "error"
                ? "Copy failed"
                : "Copy Referral"}
          </button>
          <span className={styles.visuallyHidden} role="status" aria-live="polite">
            {copyStatus === "copied"
              ? `Referral for ${listing.title} copied.`
              : copyStatus === "error"
                ? `Could not copy the referral for ${listing.title}.`
                : ""}
          </span>
        </div>
      </div>
    </motion.article>
  );
}
