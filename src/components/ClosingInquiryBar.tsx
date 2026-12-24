"use client";

import { useState } from "react";
import Link from "next/link";
import styles from "./ClosingInquiryBar.module.css";

const PHONE_DISPLAY = "+234 803 324 7888";
const WHATSAPP_URL = "https://wa.me/2348033247888";

export function ClosingInquiryBar() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PHONE_DISPLAY);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <section
      aria-label="Direct inquiry desk"
      className={styles.bar}
      id="inquiry"
    >
      <div className={styles.frame}>
        <div className={styles.copy}>
          <p className={styles.eyebrow}>Direct Desk</p>
          <h2 className={styles.headline}>
            Ready to check dates or arrange a viewing?
          </h2>
        </div>

        <div className={styles.actions}>
          <button
            className={styles.copyBtn}
            onClick={handleCopy}
            type="button"
          >
            {copied ? "Copied!" : `Copy ${PHONE_DISPLAY}`}
          </button>
          <Link
            className={styles.cta}
            href={WHATSAPP_URL}
            rel="noopener noreferrer"
            target="_blank"
          >
            WhatsApp Desk ↗
          </Link>
        </div>
      </div>
    </section>
  );
}