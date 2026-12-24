"use client";

import { useEffect, useState } from "react";
import type { Property } from "@/data/properties";

export function DetailGallery({ property }: { property: Property }) {
  const [active, setActive] = useState(0);
  const [lightbox, setLightbox] = useState(false);
  const [failedImages, setFailedImages] = useState<string[]>([]);
  const image = property.images[active];
  const fallback = (src: string) => !src || failedImages.includes(src);

  useEffect(() => {
    if (!lightbox) return;

    const previousOverflow = document.body.style.overflow;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setLightbox(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", closeOnEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [lightbox]);

  return (
    <div className="detail-gallery">
      <button className="gallery-main" onClick={() => setLightbox(true)} type="button" aria-label="Open photo viewer">
        {image.placeholder || fallback(image.src) ? (
          <span className="photo-fallback"><span>ZE</span><small>PHOTO COMING SOON</small></span>
        ) : (
          <img alt={image.alt} onError={() => setFailedImages((current) => [...current, image.src])} src={image.src} />
        )}
        <span className="gallery-open">View photos <span aria-hidden="true">⤢</span></span>
        <span className="gallery-counter">0{active + 1} <i>/</i> 0{property.images.length}</span>
      </button>
      <div className="gallery-thumbnails" aria-label="Choose a photo">
        {property.images.map((item, index) => (
          <button
            aria-label={`View photo ${index + 1}`}
            aria-pressed={active === index}
            className={active === index ? "gallery-thumb active" : "gallery-thumb"}
            key={item.src}
            onClick={() => setActive(index)}
            type="button"
          >
            {item.placeholder || fallback(item.src) ? <span className="thumb-fallback">ZE</span> : <img alt="" onError={() => setFailedImages((current) => [...current, item.src])} src={item.src} />}
          </button>
        ))}
      </div>
      {lightbox && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={`${property.title} photos`} onClick={() => setLightbox(false)}>
          <button aria-label="Close photo viewer" className="lightbox-close" onClick={() => setLightbox(false)} type="button">×</button>
          <button aria-label="Previous photo" className="lightbox-arrow prev" onClick={(event) => { event.stopPropagation(); setActive((active + property.images.length - 1) % property.images.length); }} type="button">←</button>
          {image.placeholder || fallback(image.src) ? <span className="photo-fallback"><span>ZE</span><small>PHOTO COMING SOON</small></span> : <img alt={image.alt} className="lightbox-image" src={image.src} />}
          <button aria-label="Next photo" className="lightbox-arrow next" onClick={(event) => { event.stopPropagation(); setActive((active + 1) % property.images.length); }} type="button">→</button>
          <span className="lightbox-count">0{active + 1} / 0{property.images.length}</span>
        </div>
      )}
    </div>
  );
}
