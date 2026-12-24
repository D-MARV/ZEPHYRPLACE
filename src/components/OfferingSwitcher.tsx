"use client";

import { useState } from "react";
import Link from "next/link";
import { properties } from "@/data/properties";
import { Photo } from "./Photo";

const offerings = [
  { property: properties[0], heading: "A stay that feels like your own.", text: "Three distinct, fully furnished two-bedroom apartments. Arrive, unpack, and settle into your own pace.", href: "/shortlets-events", number: "01" },
  { property: properties[3], heading: "Gather around something good.", text: "A downstairs pool, gym and barbecue lounge for birthdays, meetings and easy afternoons together.", href: "/shortlets-events", number: "02" },
  { property: properties[4], heading: "Make room for what’s next.", text: "A three-bedroom family residence available for annual rent, just behind the shortlet building.", href: "/rentals-commercial", number: "03" },
  { property: properties[5], heading: "Space to build a business.", text: "A three-storey Bodija property with a downstairs warehouse and room for commercial possibility.", href: "/rentals-commercial", number: "04" },
];

export function OfferingSwitcher() {
  const [active, setActive] = useState(0);
  const offer = offerings[active];
  const previous = () => setActive((current) => (current + offerings.length - 1) % offerings.length);
  const next = () => setActive((current) => (current + 1) % offerings.length);

  return (
    <div className="offering-switcher">
      <div className="offering-tabs" role="tablist" aria-label="Explore ZephyrPlace offerings">
        {offerings.map((item, index) => (
          <button
            aria-selected={active === index}
            className={active === index ? "offering-tab active" : "offering-tab"}
            key={item.number}
            onClick={() => setActive(index)}
            role="tab"
            type="button"
          >
            <span>{item.number}</span>{item.property.categoryLabel}
          </button>
        ))}
      </div>
      <div className="offering-panel" role="tabpanel">
        <div className="offering-copy">
          <span className="eyebrow">A little more about the spaces</span>
          <h3>{offer.heading}</h3>
          <p>{offer.text}</p>
          <Link className="text-button" href={offer.href}>Explore this offering <span aria-hidden="true">↗</span></Link>
          <div className="offering-arrows">
            <button aria-label="Previous offering" onClick={previous} type="button">←</button>
            <span>0{active + 1} <i>/</i> 04</span>
            <button aria-label="Next offering" onClick={next} type="button">→</button>
          </div>
        </div>
        <Link className="offering-image" href={`/listings/${offer.property.slug}`}>
          <Photo className="" image={offer.property.images[0]} />
          <span className="offering-image-label">{offer.property.title}<span aria-hidden="true">↗</span></span>
        </Link>
      </div>
    </div>
  );
}
