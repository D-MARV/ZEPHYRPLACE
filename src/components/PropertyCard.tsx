import Link from "next/link";
import type { Property } from "@/data/properties";
import { Photo } from "./Photo";

export function PropertyCard({ property, index = 0 }: { property: Property; index?: number }) {
  return (
    <article className={`property-card ${index % 2 ? "property-card-offset" : ""}`}>
      <Link aria-label={`View ${property.title}`} className="property-image-link" href={`/listings/${property.slug}`}>
        <div className="property-image-frame">
          <Photo className="property-image" image={property.images[0]} />
          <span className="image-arrow" aria-hidden="true">↗</span>
        </div>
      </Link>
      <div className="property-card-meta">
        <span className="eyebrow">{property.categoryLabel}</span>
        <span className="property-location">{property.location}</span>
      </div>
      <h3><Link href={`/listings/${property.slug}`}>{property.title}</Link></h3>
      <p className="property-summary">{property.summary}</p>
      <div className="property-card-bottom">
        <span>{property.specs[0]} <i aria-hidden="true">·</i> {property.specs[1]}</span>
      </div>
    </article>
  );
}
