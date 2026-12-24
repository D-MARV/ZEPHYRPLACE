import type { Metadata } from "next";
import Script from "next/script";
import { Navbar } from "@/components/Navbar";
import { RouteFooter } from "@/components/RouteFooter";
import { defaultDescription, defaultSocialImage, siteUrl } from "@/config/metadata";
import { site } from "@/config/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: siteUrl,
  alternates: {
    canonical: "/",
  },
  title: {
    default: "ZephyrPlace — A place to settle in",
    template: "%s | ZephyrPlace",
  },
  description: defaultDescription,
  openGraph: {
    type: "website",
    locale: "en_NG",
    siteName: "ZephyrPlace",
    url: "/",
    title: "ZephyrPlace — A place to settle in",
    description: defaultDescription,
    images: [{ url: defaultSocialImage, alt: "ZephyrPlace property in Bodija, Ibadan" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "ZephyrPlace — A place to settle in",
    description: defaultDescription,
    images: [defaultSocialImage],
  },
};

const businessStructuredData = {
  "@context": "https://schema.org",
  "@type": "RealEstateAgent",
  "@id": new URL("#business", siteUrl).toString(),
  name: "ZephyrPlace",
  url: siteUrl.toString(),
  telephone: site.displayPhone,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Ibadan",
    addressRegion: "Oyo",
    addressCountry: "NG",
  },
  areaServed: {
    "@type": "City",
    name: "Ibadan",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
      <body className="bg-[#111113] text-[#FAF9F6]">
        <Script
          id="preloader-session-guard"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html: `(()=>{const root=document.documentElement;const reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;if(reduced)root.dataset.preloaderSeen="true";try{if(sessionStorage.getItem("zephyrplace_preloader_seen")!==null||reduced){root.dataset.preloaderSeen="true";if(reduced)sessionStorage.setItem("zephyrplace_preloader_seen","1")}}catch{}})();`,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(businessStructuredData).replace(/</g, "\\u003c"),
          }}
        />
        <Navbar />
        <main>{children}</main>
        <RouteFooter />
      </body>
    </html>
  );
}
