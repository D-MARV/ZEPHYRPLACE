"use client";

import { useState } from "react";
import type { PropertyImage } from "@/data/properties";

export function Photo({
  image,
  className,
}: {
  image: PropertyImage;
  className: string;
}) {
  const [failed, setFailed] = useState(false);

  if (image.placeholder || failed) {
    return (
      <span className={`photo-fallback ${className}`} role="img" aria-label={image.alt}>
        <span>ZE</span><small>PHOTO COMING SOON</small>
      </span>
    );
  }

  return <img alt={image.alt} className={className} loading="lazy" onError={() => setFailed(true)} src={image.src} />;
}
