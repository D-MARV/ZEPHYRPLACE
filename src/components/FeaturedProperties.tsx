"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import type { Property } from "@/data/properties";
import { getHomepagePhoto, getHomepageProperty } from "./homepagePropertyPhotos";
import styles from "./FeaturedProperties.module.css";

type FeaturedCardProps = {
  property: Property;
  title: string;
  badge?: string;
  variant: "family" | "warehouse" | "suiteOne" | "suiteTwo" | "pool";
};

function FeaturedCard({ property, title, badge, variant }: FeaturedCardProps) {
  const photo = getHomepagePhoto(property);

  return (
    <Link
      aria-label={`View ${title}`}
      className={`${styles.card} ${styles[variant]}`}
      href={`/listings?space=${property.slug}`}
    >
      <Image
        alt={photo.alt}
        className={styles.cardImage}
        fill
        sizes="(max-width: 767px) calc(100vw - 24px), 31vw"
        src={photo.src}
      />
      {badge && <span className={styles.badge}>{badge}</span>}
      <span className={styles.cardTitle}>{title}</span>
    </Link>
  );
}

function RevealColumn({
  children,
  delay = 0,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  className: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function FeaturedProperties() {
  const familyResidence = getHomepageProperty("family-residence");
  const suiteOne = getHomepageProperty("shortlet-suite-01");
  const suiteTwo = getHomepageProperty("shortlet-suite-02");
  const eventLounge = getHomepageProperty("pool-gym-bbq-lounge");
  const commercialProperty = getHomepageProperty("bodija-warehouse-building");

  return (
    <section
      aria-labelledby="featured-spaces-heading"
      className={styles.section}
      id="featured-spaces"
    >
      <div className={styles.frame}>
        <div className={styles.grid}>
          {/* Column 1: Heading + Family Residence + Bodija Warehouse */}
          <RevealColumn className={styles.column} delay={0}>
            <header className={styles.heading}>
              <h2 id="featured-spaces-heading">Featured Spaces</h2>
              <p>
                Curated stays, event spaces, and commercial properties under one
                roof.
              </p>
            </header>

            <div className={styles.stack}>
              <FeaturedCard
                badge="Annual Rent"
                property={familyResidence}
                title="3-Bedroom Family Residence"
                variant="family"
              />
              <FeaturedCard
                badge="Commercial / Sale"
                property={commercialProperty}
                title="Bodija 3-Storey Building & Warehouse"
                variant="warehouse"
              />
            </div>
          </RevealColumn>

          {/* Column 2: Shortlet Suite 01 & 02 */}
          <RevealColumn className={styles.column} delay={0.08}>
            <div className={styles.stack}>
              <FeaturedCard
                badge="Furnished Shortlet"
                property={suiteOne}
                title="Shortlet Suite 01 • 2-Bed Furnished"
                variant="suiteOne"
              />
              <FeaturedCard
                badge="Suite 02"
                property={suiteTwo}
                title="Shortlet Suite 02 • 2-Bed Furnished"
                variant="suiteTwo"
              />
            </div>
          </RevealColumn>

          {/* Column 3: Pool card + View All button aligned right underneath */}
          <RevealColumn className={styles.column} delay={0.16}>
            <div className={styles.stack}>
              <FeaturedCard
                badge="Event & Pool"
                property={eventLounge}
                title="Pool, Gym & BBQ Lounge"
                variant="pool"
              />
              <Link className={styles.viewAll} href="/listings">
                VIEW ALL PROPERTIES ↗
              </Link>
            </div>
          </RevealColumn>
        </div>
      </div>
    </section>
  );
}