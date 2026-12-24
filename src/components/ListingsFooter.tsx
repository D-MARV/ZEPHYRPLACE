import Link from "next/link";
import styles from "./ListingsFooter.module.css";

export function ListingsFooter() {
  return (
    <footer className={styles.footer}>
      <div className={styles.frame}>
        <div className={styles.brandBlock}>
          <span className={styles.brand}>ZephyrPlace</span>
          <p className={styles.meta}>
            Ibadan · Rates &amp; availability confirmed directly with the desk
          </p>
        </div>

        <nav aria-label="Listings footer navigation" className={styles.nav}>
          <Link className={styles.link} href="/">
            Home
          </Link>
          <Link className={styles.link} href="/#services">
            Services
          </Link>
          <Link className={`${styles.link} ${styles.ctaLink}`} href="/#inquiry">
            Inquiry Desk ↗
          </Link>
        </nav>
      </div>
    </footer>
  );
}