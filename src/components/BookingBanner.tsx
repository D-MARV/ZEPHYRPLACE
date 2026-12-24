"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import fallbackPoolPhoto from "../../public/images/IMG-20261124-WA0066.jpg";
import { getHomepageProperty } from "./homepagePropertyPhotos";
import styles from "./BookingBanner.module.css";

export function BookingBanner() {
  const property = getHomepageProperty("pool-gym-bbq-lounge");
  const photo = property.images.find((image) => image.src && !image.placeholder) ?? {
    src: fallbackPoolPhoto.src,
    alt: "Swimming pool at the shared amenity area",
  };

  return (
    <section aria-label="Booking and property inquiries" className={styles.frame}>
      <motion.div
        className={styles.banner}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      >
        <Image
          alt={photo.alt}
          className={styles.background}
          fill
          sizes="(max-width: 639px) calc(100vw - 24px), (max-width: 1023px) calc(100vw - 40px), 1376px"
          src={photo.src}
        />
        <div aria-hidden="true" className={styles.scrim} />
        <div className={styles.content}>
          <p className={styles.eyebrow}>Stays &amp; Private Events</p>
          <h2 className={styles.headline}>
            Contact us about a furnished suite, private hangout, or property details.
          </h2>
          <div className={styles.actions}>
            <a
              className={styles.primary}
              href="https://wa.me/2348033247888"
              rel="noopener noreferrer"
              target="_blank"
            >
              Chat on WhatsApp
            </a>
            <Link className={styles.secondary} href="/listings">
              Explore Listings
            </Link>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
