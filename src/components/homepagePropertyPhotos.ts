import { findProperty, type Property, type PropertyImage } from "@/data/properties";

export function getHomepageProperty(slug: string): Property {
  const property = findProperty(slug);
  if (!property) {
    throw new Error(`Homepage property "${slug}" was not found.`);
  }
  return property;
}

export function getHomepagePhoto(property: Property, preferredIndex = 0): PropertyImage {
  const preferred = property.images[preferredIndex];
  if (preferred?.src && !preferred.placeholder) {
    return preferred;
  }

  const fallback = property.images.find((image) => image.src && !image.placeholder);
  if (!fallback) {
    throw new Error(`Property "${property.slug}" does not have a usable homepage photo.`);
  }
  return fallback;
}
