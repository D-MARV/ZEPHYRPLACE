"use client";

import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Search } from "lucide-react";
import { listings, type ListingCategory } from "@/data/listings";
import { ListingCard } from "./ListingCard";
import styles from "./ListingExplorer.module.css";

const filters: Array<{ value: "all" | ListingCategory; label: string }> = [
  { value: "all", label: "All Spaces" },
  { value: "Suites", label: "Suites" },
  { value: "Pool & Lounge", label: "Pool & Lounge" },
  { value: "Family Living", label: "Family Living" },
  { value: "Commercial", label: "Commercial" },
];

const savedListingsKey = "zephyrplace:saved-listings";

const focusAliases: Record<string, string> = {
  "shortlet-suite-01": "shortlet-suite-01",
  "suite-01": "shortlet-suite-01",
  "suite-1": "shortlet-suite-01",
  "shortlet-suite-02": "shortlet-suite-02",
  "suite-02": "shortlet-suite-02",
  "suite-2": "shortlet-suite-02",
  "shortlet-suite-03": "shortlet-suite-03",
  "suite-03": "shortlet-suite-03",
  "suite-3": "shortlet-suite-03",
  "family-residence": "family-residence",
  "family-living": "family-residence",
  annual: "family-residence",
  "pool-gym-bbq-lounge": "pool-gym-bbq-lounge",
  "pool-lounge": "pool-gym-bbq-lounge",
  lounge: "pool-gym-bbq-lounge",
  "bodija-warehouse-building": "bodija-warehouse-building",
  commercial: "bodija-warehouse-building",
  warehouse: "bodija-warehouse-building",
};

function matchesFocus(listing: (typeof listings)[number], focus: string): boolean {
  const normalized = focus.trim().toLowerCase();
  if (!normalized) return false;

  const canonical = focusAliases[normalized] ?? normalized;
  const id = listing.id.toLowerCase();
  const slug =
    "slug" in listing && typeof listing.slug === "string"
      ? listing.slug.toLowerCase()
      : "";

  return (
    id === canonical ||
    slug === canonical ||
    id === normalized ||
    slug === normalized
  );
}

function ListingExplorerContent() {
  const searchParams = useSearchParams();
  const focusParam = searchParams.get("focus");

  const [category, setCategory] = useState<"all" | ListingCategory>("all");
  const [query, setQuery] = useState("");
  const [savedIds, setSavedIds] = useState<string[]>([]);
  const [showSavedOnly, setShowSavedOnly] = useState(false);
  const [storageNotice, setStorageNotice] = useState("");
  const [focusedId, setFocusedId] = useState<string | null>(null);
  const cardRefs = useRef<Record<string, HTMLDivElement | null>>({});

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(savedListingsKey);
      if (!stored) {
        return;
      }

      const parsed: unknown = JSON.parse(stored);
      if (!Array.isArray(parsed) || !parsed.every((id) => typeof id === "string")) {
        setStorageNotice("Saved spaces could not be loaded from this browser.");
        return;
      }

      const validIds = parsed.filter((id: string) =>
        listings.some((listing) => listing.id === id),
      );
      setSavedIds(validIds);
    } catch {
      setStorageNotice("Saved spaces could not be loaded from this browser.");
    }
  }, []);

  useEffect(() => {
    const applyFocus = (rawFocus: string | null) => {
      if (!rawFocus) return;

      const target = listings.find((listing) => matchesFocus(listing, rawFocus));
      if (!target) return;

      setCategory("all");
      setShowSavedOnly(false);
      setQuery("");
      setFocusedId(target.id);
    };

    applyFocus(focusParam);

    const handlePopState = () => {
      const params = new URLSearchParams(window.location.search);
      applyFocus(params.get("focus"));
    };

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, [focusParam]);

  const filtered = useMemo(() => {
    const search = query.trim().toLowerCase();
    return listings.filter((listing) => {
      const matchesCategory = category === "all" || listing.category === category;
      const matchesSaved = !showSavedOnly || savedIds.includes(listing.id);
      const searchable = [
        listing.title,
        listing.location,
        listing.category,
        listing.specLine,
        listing.tenureLabel ?? "",
        listing.capacityLabel ?? "",
        ...listing.features,
      ]
        .join(" ")
        .toLowerCase();
      const matchesSearch = !search || searchable.includes(search);

      return matchesCategory && matchesSaved && matchesSearch;
    });
  }, [category, query, savedIds, showSavedOnly]);

  useEffect(() => {
    if (!focusedId) return;
    const el = cardRefs.current[focusedId];
    if (!el) return;

    const timer = window.setTimeout(() => {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 80);

    return () => window.clearTimeout(timer);
  }, [focusedId, filtered]);

  const toggleSaved = (id: string) => {
    const nextSavedIds = savedIds.includes(id)
      ? savedIds.filter((savedId) => savedId !== id)
      : [...savedIds, id];

    setSavedIds(nextSavedIds);

    try {
      window.localStorage.setItem(savedListingsKey, JSON.stringify(nextSavedIds));
      setStorageNotice("");
    } catch {
      setStorageNotice("Saved spaces are temporary because browser storage is unavailable.");
    }
  };

  const clearFilters = () => {
    setCategory("all");
    setQuery("");
    setShowSavedOnly(false);
    setFocusedId(null);
  };

  return (
    <section className={styles.section} aria-label="Browse ZephyrPlace spaces">
      <div className={styles.controls}>
        <div className={styles.filters} aria-label="Filter spaces by category">
          {filters.map((filter) => (
            <button
              aria-pressed={category === filter.value}
              className={`${styles.filter} ${
                category === filter.value ? styles.filterActive : ""
              }`}
              key={filter.value}
              onClick={() => {
                setCategory(filter.value);
                setFocusedId(null);
              }}
              type="button"
            >
              {filter.label}
            </button>
          ))}
          <button
            aria-pressed={showSavedOnly}
            className={`${styles.filter} ${showSavedOnly ? styles.filterActive : ""}`}
            onClick={() => {
              setShowSavedOnly((current) => !current);
              setFocusedId(null);
            }}
            type="button"
          >
            Saved
          </button>
        </div>
        <label className={styles.search}>
          <span className="sr-only">Search by title, location, or feature</span>
          <Search className={styles.searchIcon} size={17} aria-hidden="true" />
          <input
            className={styles.searchInput}
            onChange={(event) => {
              setQuery(event.target.value);
              setFocusedId(null);
            }}
            placeholder="Search spaces"
            type="search"
            value={query}
          />
          {query && (
            <button
              aria-label="Clear search"
              className={styles.clearSearch}
              onClick={() => setQuery("")}
              type="button"
            >
              ×
            </button>
          )}
        </label>
      </div>

      <div className={styles.resultsRow}>
        <p className={styles.count} aria-live="polite">
          Showing {filtered.length} {filtered.length === 1 ? "space" : "spaces"}
        </p>
        {storageNotice && (
          <p className={styles.storageNotice} role="status">
            {storageNotice}
          </p>
        )}
      </div>

      {filtered.length ? (
        <div className={styles.masonry}>
          {filtered.map((listing) => {
            const isFocused = focusedId === listing.id;
            return (
              <div
                data-focused={isFocused ? "true" : undefined}
                id={`listing-${listing.id}`}
                key={listing.id}
                ref={(el) => {
                  cardRefs.current[listing.id] = el;
                }}
                style={
                  isFocused
                    ? {
                        outline: "1.5px solid #C69B4B",
                        borderRadius: "18px",
                        outlineOffset: "4px",
                      }
                    : undefined
                }
              >
                <ListingCard
                  isSaved={savedIds.includes(listing.id)}
                  listing={listing}
                  onToggleSaved={toggleSaved}
                />
              </div>
            );
          })}
        </div>
      ) : (
        <div className={styles.emptyState}>
          <p className={styles.emptyEyebrow}>
            {showSavedOnly && savedIds.length === 0
              ? "Nothing saved yet"
              : "No exact matches"}
          </p>
          <h2 className={styles.emptyTitle}>
            {showSavedOnly && savedIds.length === 0
              ? "Save spaces to revisit them."
              : "Try a different search."}
          </h2>
          <p className={styles.emptyCopy}>
            Search by space, location, amenity, or category.
          </p>
          <button
            className={styles.emptyAction}
            onClick={clearFilters}
            type="button"
          >
            Clear filters
          </button>
        </div>
      )}
    </section>
  );
}

export function ListingExplorer() {
  return (
    <Suspense fallback={null}>
      <ListingExplorerContent />
    </Suspense>
  );
}