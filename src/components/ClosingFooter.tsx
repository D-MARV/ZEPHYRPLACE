"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { Camera, Globe, MessageCircle } from "lucide-react";
import styles from "./ClosingFooter.module.css";

const navigationLinks = [
  { label: "Listings", href: "/listings" },
  { label: "Shortlets & Events", href: "/#featured-spaces" },
  { label: "Annual & Commercial", href: "/#services" },
  { label: "Inquiry Desk", href: "/#inquiry-desk" },
  { label: "FAQ", href: "/#faq" },
];

const socialLinks = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/",
    icon: Camera,
    external: true,
  },
  {
    label: "WhatsApp",
    href: "https://wa.me/2348033247888",
    icon: MessageCircle,
    external: true,
  },
  {
    label: "ZephyrPlace home",
    href: "/",
    icon: Globe,
    external: false,
  },
];

export function ClosingFooter() {
  const prefersReducedMotion = Boolean(useReducedMotion());

  return (
    <motion.footer
      className={styles.footer}
      id="closing-footer"
      role="contentinfo"
      initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      viewport={{ once: true, amount: "some" }}
    >
      <div className={styles.inner}>
        <div className={styles.footerGrid}>
          <section className={`${styles.column} ${styles.editorial}`}>
            <p className={styles.eyebrow}>Contact Us</p>
            <p className={styles.tagline}>
              Your stay isn&apos;t built from walls. It&apos;s built around calm
              living.
            </p>
          </section>

          <nav
            className={`${styles.column} ${styles.navigation}`}
            aria-label="Footer navigation"
          >
            <h2 className={styles.columnHeading}>Navigation</h2>
            {navigationLinks.map((item) => (
              <Link className={styles.textLink} href={item.href} key={item.label}>
                {item.label}
              </Link>
            ))}
          </nav>

          <section className={`${styles.column} ${styles.visit}`}>
            <h2 className={styles.columnHeading}>Visit Us</h2>
            <p className={styles.contactText}>
              Bodija &amp; Ibadan, Oyo State, Nigeria
            </p>
            <p className={styles.contactText}>Private viewings are not offered</p>
          </section>

          <section className={`${styles.column} ${styles.contacts}`}>
            <h2 className={styles.columnHeading}>Our Contacts</h2>
            <a
              className={styles.textLink}
              href="https://wa.me/2348033247888"
              target="_blank"
              rel="noopener noreferrer"
            >
              +234 803 324 7888
            </a>
            <div className={styles.socials} aria-label="Social links">
              {socialLinks.map(({ label, href, icon: Icon, external }) => {
                const icon = <Icon size={16} strokeWidth={1.5} aria-hidden="true" />;

                return external ? (
                  <a
                    aria-label={label}
                    className={styles.socialLink}
                    href={href}
                    key={label}
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    {icon}
                  </a>
                ) : (
                  <Link
                    aria-label={label}
                    className={styles.socialLink}
                    href={href}
                    key={label}
                  >
                    {icon}
                  </Link>
                );
              })}
            </div>
          </section>
        </div>

        <div className={styles.bottomBar}>
          <p>© {new Date().getFullYear()} ZephyrPlace. All rights reserved.</p>
          <p>Ibadan • Quiet Luxury Stays &amp; Commercial Spaces</p>
        </div>
      </div>
    </motion.footer>
  );
}
