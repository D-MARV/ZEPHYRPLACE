"use client";

import { usePathname } from "next/navigation";
import { Footer } from "./Footer";

export function RouteFooter() {
  const pathname = usePathname();
  const normalizedPath = pathname?.replace(/\/+$/, "") || "/";

  return normalizedPath === "/" || normalizedPath === "/listings" ? null : (
    <Footer />
  );
}
