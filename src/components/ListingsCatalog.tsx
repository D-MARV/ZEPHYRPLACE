"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import type { Property } from "@/data/properties";
import styles from "./ListingsCatalog.module.css";

type CatalogBand = {
  index: string;
  title: string;
  meta: string;
  match: (property: Property) => boolean;
};

const BANDS: CatalogBand[] = [
  {
    index: "01",
    title: "Furnished Shortlets",
    meta: "Nightly & weekly stays",
    match: (p) => p.category.toLowerCase().includes("shortlet"),
  },
  {
    index: "02",
    title: "Family Residences",
    meta: "Annual & long-term living",
    match: (p) =>
      p.category.toLowerCase().includes("family") ||
      p.category.toLowerCase().includes("annual") ||
      p.category.toLowerCase().includes("residential"),
  },
  {
    index: "03",
    title: "Pool, Gym & Event Lounge",
    meta: "Private gatherings & access",
    match: (p) =>
      p.category.toLowerCase().includes("lounge") ||
      p.category.toLowerCase().includes("event") ||
      p.category.toLowerCase().includes("pool"),
  },
  {
    index: "04",
    title: "Commercial & Warehouse",
    meta: "Lease & sale inquiries",
    match: (p) =>
      p.category.toLowerCase().includes("commercial") ||
      p.category.toLowerCase().includes("warehouse"),
  },
];

function getAnchorNote(property: Property) {
  if (property.priceLabel) return property.priceLabel;
  const text = property.category.toLowerCase();
  if (text.includes("shortlet")) return "Indicative shortlet tariff · Confirmed on inquiry";
  if (text.includes("commercial") || text.includes("warehouse"))
    return "Lease & sale terms · Direct desk quote";
  return "Annual tenure · Confirmed on inquiry";
}

function getSpecPills(property: Property) {
  const pills: string[] = [];
  if (property.bedrooms) pills.push(`${property.bedrooms} Bedrooms`);
  if (property.bathrooms) pills.push(`${property.bathrooms} Baths`);
  if (property.location) pills.push(property.location);
  if (property.amenities?.length) {
    pills.push(...property.amenities.slice(0, 2));
  }
  return pills.slice(0, 4);
}

type PropertyImage = string | { src: string; alt?: string };

function getImageSrc(img: PropertyImage | undefined): string | null {
  if (!img) return null;
  if (typeof img === "string") return img.trim() || null;
  return img.src?.trim() || null;
}

function getImageAlt(img: PropertyImage | undefined, fallback: string): string {
  if (!img || typeof img === "string") return fallback;
  return img.alt || fallback;
}

export function ListingsCatalog({
  properties,
  initialSlug = null,
}: {
  properties: Property[];
  initialSlug?: string | null;
}) {
  const reducedMotion = Boolean(useReducedMotion());
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const querySlug = searchParams.get("space");
  const [selectedSlug, setSelectedSlug] = useState<string | null>(
    initialSlug ?? querySlug
  );
  const [photoIndex, setPhotoIndex] = useState(0);

  const selectedProperty = useMemo(
    () => properties.find((item) => item.slug === selectedSlug) ?? null,
    [properties, selectedSlug]
  );

  // Open the modal automatically when arriving via /listings?space=<slug>
  useEffect(() => {
    const targetSlug = querySlug ?? initialSlug ?? null;
    if (targetSlug && properties.some((item) => item.slug === targetSlug)) {
      setPhotoIndex(0);
      setSelectedSlug(targetSlug);
    }
  }, [querySlug, initialSlug, properties]);

  const closeModal = useCallback(() => {
    setSelectedSlug(null);
    if (searchParams.has("space")) {
      const nextParams = new URLSearchParams(searchParams.toString());
      nextParams.delete("space");
      const query = nextParams.toString();
      router.replace(query ? `${pathname}?${query}` : pathname, { scroll: false });
    }
  }, [pathname, router, searchParams]);

  const groupedBands = useMemo(() => {
    const claimed = new Set<string>();
    const bands = BANDS.map((band) => {
      const items = properties.filter((p) => {
        if (claimed.has(p.slug)) return false;
        if (band.match(p)) {
          claimed.add(p.slug);
          return true;
        }
        return false;
      });
      return { ...band, items };
    }).filter((band) => band.items.length > 0);

    const remaining = properties.filter((p) => !claimed.has(p.slug));
    if (remaining.length > 0) {
      bands.push({
        index: String(bands.length + 1).padStart(2, "0"),
        title: "More Spaces",
        meta: "Curated availability",
        match: () => true,
        items: remaining,
      });
    }
    return bands;
  }, [properties]);

  useEffect(() => {
    if (!selectedProperty) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeModal();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedProperty, closeModal]);

  const openModal = (slug: string) => {
    setPhotoIndex(0);
    setSelectedSlug(slug);
  };

  const gallery = selectedProperty?.images?.length
    ? selectedProperty.images
    : selectedProperty
      ? [selectedProperty.coverImage]
      : [];

  return (
    <main className={styles.page}>
      <div className={styles.frame}>
        <header className={styles.hero}>
          <p className={styles.eyebrow}>Directory</p>
          <h1>Curated Spaces</h1>
          <p>
            Select any residence, suite, or commercial space to inspect a focused
            overview before booking with the desk.
          </p>
        </header>

        <div className={styles.bands}>
          {groupedBands.map((band) => (
            <section aria-label={band.title} key={band.index}>
              <div className={styles.bandHeader}>
                <div className={styles.bandTitleWrap}>
                  <span className={styles.bandIndex}>{band.index}</span>
                  <h2>{band.title}</h2>
                </div>
                <p className={styles.bandMeta}>{band.meta}</p>
              </div>

              <div className={styles.grid}>
                {band.items.map((property) => (
                  <button
                    className={styles.card}
                    key={property.slug}
                    onClick={() => openModal(property.slug)}
                    type="button"
                  >
                    <span className={styles.mediaWrap}>
                      {(() => {
                        const cover = property.images?.[0] ?? property.coverImage;
                        const src = getImageSrc(cover);
                        if (!src) return null;

                        return (
                          <Image
                            alt={getImageAlt(cover, property.title)}
                            className={styles.media}
                            fill
                            sizes="(max-width: 719px) 100vw, (max-width: 1119px) 50vw, 33vw"
                            src={src}
                          />
                        );
                      })()}
                    </span>
                    <span className={styles.cardBody}>
                      <span>
                        <span className={styles.cardTitle}>{property.title}</span>
                        <span className={styles.cardSub}>
                          {property.location ?? property.category}
                        </span>
                      </span>
                      <span aria-hidden="true" className={styles.cardArrow}>
                        ↗
                      </span>
                    </span>
                  </button>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedProperty && (
          <motion.div
            animate={{ opacity: 1 }}
            className={styles.backdrop}
            exit={{ opacity: 0 }}
            initial={reducedMotion ? false : { opacity: 0 }}
            onClick={closeModal}
            transition={{ duration: reducedMotion ? 0 : 0.22 }}
          >
            <motion.div
              animate={{ opacity: 1, scale: 1, y: 0 }}
              aria-labelledby="listing-modal-title"
              aria-modal="true"
              className={styles.modal}
              exit={{ opacity: 0, scale: 0.97, y: 10 }}
              initial={reducedMotion ? false : { opacity: 0, scale: 0.96, y: 14 }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              transition={{ duration: reducedMotion ? 0 : 0.28, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className={styles.modalMedia}>
                {(() => {
                  const activeMedia = gallery[photoIndex] ?? selectedProperty.coverImage;
                  const src = getImageSrc(activeMedia);
                  if (!src) return null;

                  return (
                    <Image
                      alt={getImageAlt(activeMedia, selectedProperty.title)}
                      className={styles.modalImage}
                      fill
                      sizes="(max-width: 859px) 100vw, 520px"
                      src={src}
                    />
                  );
                })()}
                {gallery.length > 1 && (
                  <div className={styles.modalControls}>
                    <button
                      className={styles.stepBtn}
                      onClick={() =>
                        setPhotoIndex((i) => (i - 1 + gallery.length) % gallery.length)
                      }
                      type="button"
                    >
                      Prev
                    </button>
                    <button
                      className={styles.stepBtn}
                      onClick={() => setPhotoIndex((i) => (i + 1) % gallery.length)}
                      type="button"
                    >
                      Next ({photoIndex + 1}/{gallery.length})
                    </button>
                  </div>
                )}
              </div>

              <div className={styles.modalContent}>
                <div>
                  <div className={styles.modalTop}>
                    <span className={styles.eyebrow}>{selectedProperty.category}</span>
                    <button
                      aria-label="Close listing preview"
                      className={styles.closeBtn}
                      onClick={closeModal}
                      type="button"
                    >
                      ✕
                    </button>
                  </div>
                  <h2 className={styles.modalTitle} id="listing-modal-title">
                    {selectedProperty.title}
                  </h2>
                  <p className={styles.modalHook}>
                    {selectedProperty.summary ??
                      "Quiet layout, essential fixtures, and direct desk coordination."}
                  </p>
                </div>

                <p className={styles.anchorRate}>{getAnchorNote(selectedProperty)}</p>

                <div className={styles.specs}>
                  {getSpecPills(selectedProperty).map((pill) => (
                    <span className={styles.specPill} key={pill}>
                      {pill}
                    </span>
                  ))}
                </div>

                <p className={styles.termsNote}>
                  Exact dates, deposit terms, and walkthrough slots are confirmed
                  directly with the ZephyrPlace desk.
                </p>

                <div className={styles.modalFooter}>
                  <Link
                    className={styles.cta}
                    href={`/#inquiry?space=${encodeURIComponent(selectedProperty.slug)}`}
                  >
                    Inquire About This Space ↗
                  </Link>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}