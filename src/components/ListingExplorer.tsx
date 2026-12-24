"use client";

import { useMemo, useState } from "react";
import { useEffect } from "react";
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

export function ListingExplorer() {
  const [category, setCategory] = useState<"all" | ListingCategory>("all");
  const [query, setQuery] = useState("");
  const [savedIds, setSavedIds] = useState<string[]>([]);
  const [showSavedOnly, setShowSavedOnly] = useState(false);
  const [storageNotice, setStorageNotice] = useState("");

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
              onClick={() => setCategory(filter.value)}
              type="button"
            >
              {filter.label}
            </button>
          ))}
          <button
            aria-pressed={showSavedOnly}
            className={`${styles.filter} ${showSavedOnly ? styles.filterActive : ""}`}
            onClick={() => setShowSavedOnly((current) => !current)}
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
            onChange={(event) => setQuery(event.target.value)}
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
          {filtered.map((listing) => (
            <ListingCard
              isSaved={savedIds.includes(listing.id)}
              key={listing.id}
              listing={listing}
              onToggleSaved={toggleSaved}
            />
          ))}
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
