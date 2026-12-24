"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { site } from "@/config/site";
import { Brand } from "./Brand";

export function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [headerVisible, setHeaderVisible] = useState(true);
  const isActive = (href: string) =>
    href === "/listings" ? pathname === "/listings" || pathname.startsWith("/listings/") : pathname === href;

  useEffect(() => {
    let previousY = window.scrollY;
    const handleScroll = () => {
      const currentY = window.scrollY;
      if (currentY <= 10 || currentY < previousY - 2 || menuOpen) {
        setHeaderVisible(true);
      } else if (currentY > previousY + 2) {
        setHeaderVisible(false);
      }
      previousY = currentY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [menuOpen]);

  return (
    <header className={`site-header ${pathname === "/" ? "is-homepage" : ""} ${headerVisible || menuOpen ? "is-visible" : "is-hidden"}`}>
      <div className="header-inner">
        <Brand />
        <nav className="desktop-nav" aria-label="Main navigation">
          {site.navigation.map((item) => (
            <Link
              aria-current={isActive(item.href) ? "page" : undefined}
              className={isActive(item.href) ? "nav-link active" : "nav-link"}
              href={item.href}
              key={item.href}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <a
          aria-label={`WhatsApp ZephyrPlace at ${site.displayPhone}`}
          className="button button-dark header-cta"
          href={site.whatsappUrl}
          rel="noreferrer"
          target="_blank"
        >
          <span>WhatsApp</span><span aria-hidden="true">↗</span>
        </a>
        <button
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-controls="mobile-navigation"
          className="menu-toggle"
          onClick={() => setMenuOpen((open) => !open)}
          type="button"
        >
          <span /><span />
        </button>
      </div>
      <nav
        aria-hidden={!menuOpen}
        aria-label="Mobile navigation"
        className={`mobile-nav ${menuOpen ? "open" : ""}`}
        id="mobile-navigation"
      >
        {site.navigation.map((item) => (
          <Link href={item.href} key={item.href} onClick={() => setMenuOpen(false)}>
            {item.label}<span aria-hidden="true">↗</span>
          </Link>
        ))}
      </nav>
    </header>
  );
}
