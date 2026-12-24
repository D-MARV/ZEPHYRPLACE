import type { Metadata } from "next";

export const siteUrl = new URL(
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://zephyrplace.vercel.app",
);

export const defaultDescription =
  "Explore furnished stays, event amenities, annual rentals and commercial property in Bodija, Ibadan, Nigeria. Contact ZephyrPlace to confirm availability and terms.";

export const defaultSocialImage = "/images/IMG-20261124-WA0246.jpg";

export function pageMetadata({
  path,
  title,
  description,
  image = defaultSocialImage,
  imageAlt = "ZephyrPlace property in Bodija, Ibadan",
}: {
  path: string;
  title: string;
  description: string;
  image?: string;
  imageAlt?: string;
}): Metadata {
  return {
    title,
    description,
    alternates: {
      canonical: path,
    },
    openGraph: {
      type: "website",
      locale: "en_NG",
      siteName: "ZephyrPlace",
      url: path,
      title,
      description,
      images: [{ url: image, alt: imageAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}
