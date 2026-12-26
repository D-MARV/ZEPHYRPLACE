"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Building2 } from "lucide-react";
import type { Property } from "@/data/properties";
import { getHomepagePhoto, getHomepageProperty } from "./homepagePropertyPhotos";
import styles from "./SuitesShowcase.module.css";
import { ConnectedFolioRail, type FolioItem } from "./ConnectedFolioRail";

type SuiteCardData = {
  property: Property;
  description: string;
  label: string;
  imageIndex?: number;
};

function SuiteCard({ property, description, label, imageIndex = 0 }: SuiteCardData) {
  const photo = getHomepagePhoto(property, imageIndex);

  return (
    <motion.article
      className={styles.card}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
    >
      <Link
        aria-label={`View ${property.title}`}
        className={styles.cardLink}
        href={`/listings?focus=${encodeURIComponent(property.slug)}`}
      >
        <span className={styles.photo}>
          <Image
            alt={photo.alt}
            className={styles.photoImage}
            fill
            sizes="(max-width: 639px) 78vw, (max-width: 1023px) 44vw, 23vw"
            src={photo.src}
          />
        </span>
        <span className={styles.caption}>
          <span className={styles.description}>{description}</span>
          <span className={styles.label}>{label}</span>
        </span>
      </Link>
    </motion.article>
  );
}

export function SuitesShowcase() {
  const leftCards: SuiteCardData[] = [
    {
      property: getHomepageProperty("shortlet-suite-01"),
      description: "2-Bed Parlor & Kitchen • AC & TV",
      label: "Suite 01",
    },
    {
      property: getHomepageProperty("family-residence"),
      description: "Spacious Family Living • Quiet Neighborhood",
      label: "Annual",
      imageIndex: 1,
    },
    {
      property: getHomepageProperty("shortlet-suite-02"),
      description: "Furnished 2-Bed • Microwave & Parlor",
      label: "Suite 02",
    },
  ];

  const rightCards: SuiteCardData[] = [
    {
      property: getHomepageProperty("shortlet-suite-03"),
      description: "Furnished 2-Bed Suite • Parlor & Kitchen",
      label: "Suite 03",
    },
    {
      property: getHomepageProperty("pool-gym-bbq-lounge"),
      description: "Private Events, Birthdays & Hangouts",
      label: "Lounge",
    },
    {
      property: getHomepageProperty("bodija-warehouse-building"),
      description: "Commercial Space • Prime Location",
      label: "Commercial",
    },
  ];

  const folioItems: FolioItem[] = [...leftCards, ...rightCards].map((card) => {
    const photo = getHomepagePhoto(card.property, card.imageIndex ?? 0);
    return {
      id: `${card.property.slug}-${card.label}`,
      code: card.label.toUpperCase(),
      eyebrow: card.label,
      title: card.property.title,
      meta: card.description,
      src: photo.src,
      alt: photo.alt,
      href: `/listings?focus=${encodeURIComponent(card.property.slug)}`,
    };
  });

  return (
    <section aria-labelledby="suites-showcase-heading" className={styles.section}>
      <div className={styles.frame}>
        <div className={styles.layout}>
          <div className={styles.centerColumn}>
            <motion.div
              className={styles.centerContent}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            >
              <Building2 aria-hidden="true" className={styles.icon} strokeWidth={1.5} />
              <h2 id="suites-showcase-heading">Private Suites &amp; Event Living</h2>
              <p className={styles.subtitle}>
                Three separate furnished 2-bedroom apartments with parlor, kitchen, AC, TV, and
                microwave—plus full access to our downstairs swimming pool, gym, and barbecue lounge.
              </p>
              <div className={styles.actions}>
                <Link className={styles.inquiry} href="/contact">
                  Schedule Inquiry
                </Link>
              </div>
            </motion.div>

            <ConnectedFolioRail items={folioItems} />
          </div>

          <div className={styles.cardRail}>
            <div className={`${styles.track} ${styles.leftTrack}`}>
              {leftCards.map((card) => (
                <SuiteCard
                  description={card.description}
                  imageIndex={card.imageIndex}
                  key={`${card.property.slug}-${card.label}`}
                  label={card.label}
                  property={card.property}
                />
              ))}
            </div>
            <div className={`${styles.track} ${styles.rightTrack}`}>
              {rightCards.map((card) => (
                <SuiteCard
                  description={card.description}
                  imageIndex={card.imageIndex}
                  key={`${card.property.slug}-${card.label}`}
                  label={card.label}
                  property={card.property}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}