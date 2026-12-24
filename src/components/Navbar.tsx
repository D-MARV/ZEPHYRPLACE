"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { site } from "@/config/site";

const drawerEase = [0.22, 1, 0.36, 1] as const;

const NAV_ITEMS = [
  { label: "Listings", href: "/listings" },
  { label: "Services", href: "/#services" },
  { label: "FAQ", href: "/#faq" },
  { label: "Direct Desk", href: "/#inquiry" },
] as const;

const navLinkBase =
  "group relative inline-flex items-center py-1.5 text-[11px] font-medium uppercase tracking-[0.16em] transition-[color,letter-spacing] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:tracking-[0.2em] focus-visible:tracking-[0.2em] focus-visible:outline-none after:pointer-events-none after:absolute after:bottom-0 after:left-1/2 after:h-px after:w-0 after:-translate-x-1/2 after:bg-[#C69B4B] after:transition-[width] after:duration-300 after:ease-[cubic-bezier(0.22,1,0.36,1)] hover:after:w-full focus-visible:after:w-full";

export function Navbar() {
  const pathname = usePathname();
  const prefersReducedMotion = useReducedMotion();
  const [menuOpen, setMenuOpen] = useState(false);
  const [currentHash, setCurrentHash] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const menuToggleRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMenuOpen(false);
    setCurrentHash(window.location.hash);
  }, [pathname]);

  useEffect(() => {
    const syncScroll = () => setScrolled(window.scrollY >= 24);
    syncScroll();
    window.addEventListener("scroll", syncScroll, { passive: true });
    return () => window.removeEventListener("scroll", syncScroll);
  }, []);

  useEffect(() => {
    const syncHash = () => setCurrentHash(window.location.hash);
    window.addEventListener("hashchange", syncHash);
    window.addEventListener("popstate", syncHash);
    return () => {
      window.removeEventListener("hashchange", syncHash);
      window.removeEventListener("popstate", syncHash);
    };
  }, []);

  useEffect(() => {
    if (menuOpen) setCurrentHash(window.location.hash);
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setMenuOpen(false);
        window.requestAnimationFrame(() => menuToggleRef.current?.focus());
        return;
      }

      if (event.key !== "Tab") return;
      const focusableElements = drawerRef.current?.querySelectorAll<HTMLElement>(
        "a[href], button:not([disabled])",
      );
      if (!focusableElements?.length) return;

      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];
      if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault();
        lastElement.focus();
      } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault();
        firstElement.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen]);

  const listVariants = {
    hidden: {},
    visible: {
      transition: {
        delayChildren: prefersReducedMotion ? 0 : 0.08,
        staggerChildren: prefersReducedMotion ? 0 : 0.04,
      },
    },
  };
  const itemVariants = {
    hidden: { opacity: 0, y: prefersReducedMotion ? 0 : 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: prefersReducedMotion ? 0 : 0.24,
        ease: drawerEase,
      },
    },
  };

  const isActive = (href: string) => {
    if (href === "/listings") {
      return pathname === "/listings" || pathname.startsWith("/listings/");
    }
    return href.startsWith("/#") && pathname === "/" && currentHash === href.slice(1);
  };

  const closeDrawer = () => setMenuOpen(false);

  return (
    <>
      <header
        className={`site-navbar sticky top-0 z-40 w-full border-t transition-all duration-300 ease-out ${
          scrolled
            ? "border-t-[#C69B4B]/45 border-b-[#C69B4B]/55 bg-[#111113]/92 shadow-[0_12px_32px_rgba(0,0,0,0.5)] backdrop-blur-xl"
            : "border-t-[#C69B4B]/25 border-b-[#C69B4B]/30 bg-[#111113]/72 backdrop-blur-md"
        }`}
      >
        <div className={`navbar-inner text-[#FAF9F6] ${scrolled ? "py-2.5" : "py-3.5"}`}>
          <Link aria-label="ZephyrPlace home" className="navbar-brand" href="/">
            <span className="navbar-logo-badge border border-[#C69B4B]/40 bg-[#111113]">
              <Image
                alt=""
                aria-hidden="true"
                height={40}
                src="/gemini-svg.svg"
                width={40}
              />
            </span>
            <span
              className="navbar-wordmark text-[#FAF9F6]"
              style={{ textShadow: "0 0 0.5px currentColor" }}
            >
              ZEPHYR PLACE
            </span>
          </Link>

          <nav aria-label="Main navigation" className="navbar-desktop-nav items-center gap-7">
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  aria-current={active ? "page" : undefined}
                  className={`${navLinkBase} ${
                    active
                      ? "text-[#C69B4B] after:w-full"
                      : "text-[#FAF9F6]/85 hover:text-[#C69B4B] focus-visible:text-[#C69B4B]"
                  }`}
                  href={item.href}
                  key={item.href}
                >
                  {item.label}
                </Link>
              );
            })}
            <a
              className="navbar-whatsapp border border-[#C69B4B]/60 bg-[#C69B4B] text-[#111113] transition-colors hover:bg-[#d4ab5e]"
              href={site.whatsappUrl}
              rel="noopener noreferrer"
              target="_blank"
            >
              WhatsApp
            </a>
          </nav>

          <button
            aria-controls="mobile-navigation"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className="navbar-menu-toggle text-[#FAF9F6]"
            onClick={() => setMenuOpen((open) => !open)}
            ref={menuToggleRef}
            type="button"
          >
            <span className="bg-[#FAF9F6]" />
            <span className="bg-[#FAF9F6]" />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            animate={{ opacity: 1, y: 0 }}
            aria-label="Mobile navigation"
            aria-modal="true"
            className="mobile-drawer fixed inset-0 z-50 flex flex-col bg-[#111113]/98 text-[#FAF9F6] backdrop-blur-xl"
            exit={{ opacity: 0, y: prefersReducedMotion ? 0 : -10 }}
            id="mobile-navigation"
            initial={{ opacity: 0, y: prefersReducedMotion ? 0 : -14 }}
            ref={drawerRef}
            role="dialog"
            transition={{
              duration: prefersReducedMotion ? 0 : 0.35,
              ease: drawerEase,
            }}
          >
            <div className="mobile-drawer-header flex items-center justify-between border-t border-b border-[#C69B4B]/35 bg-[#111113] px-5 py-4">
              <Link
                aria-label="ZephyrPlace home"
                className="mobile-drawer-brand flex items-center gap-3 text-[#FAF9F6]"
                href="/"
                onClick={closeDrawer}
              >
                <Image
                  alt=""
                  aria-hidden="true"
                  className="mobile-drawer-logo rounded-sm border border-[#C69B4B]/40"
                  height={44}
                  src="/gemini-svg.svg"
                  width={44}
                />
                <span className="font-semibold tracking-[0.14em] text-[#FAF9F6]">
                  ZEPHYR PLACE
                </span>
                <small className="text-[10px] uppercase tracking-[0.2em] text-[#C69B4B]">
                  IBADAN
                </small>
              </Link>
              <button
                aria-label="Close menu"
                className="mobile-drawer-close flex h-10 w-10 items-center justify-center border border-[#C69B4B]/40 bg-[#18181b] text-[#FAF9F6] transition-colors hover:border-[#C69B4B] hover:text-[#C69B4B]"
                onClick={() => {
                  closeDrawer();
                  window.requestAnimationFrame(() => menuToggleRef.current?.focus());
                }}
                ref={closeButtonRef}
                type="button"
              >
                <X aria-hidden="true" size={19} strokeWidth={1.5} />
              </button>
            </div>

            <motion.nav
              animate="visible"
              aria-label="Mobile menu"
              className="mobile-drawer-content flex flex-1 flex-col justify-between px-6 py-8"
              initial="hidden"
              variants={listVariants}
            >
              <div className="mobile-drawer-links flex flex-col divide-y divide-[#FAF9F6]/12 border-t border-b border-[#C69B4B]/25">
                {NAV_ITEMS.map((item) => {
                  const active = isActive(item.href);
                  return (
                    <motion.div key={item.href} variants={itemVariants}>
                      <Link
                        aria-current={active ? "page" : undefined}
                        className={`mobile-drawer-link flex items-center justify-between py-5 text-xl tracking-wide transition-colors ${
                          active
                            ? "is-active text-[#C69B4B]"
                            : "text-[#FAF9F6]/90 hover:text-[#C69B4B]"
                        }`}
                        href={item.href}
                        onClick={() => {
                          closeDrawer();
                          setCurrentHash(item.href.startsWith("/#") ? item.href.slice(1) : "");
                        }}
                      >
                        <span>{item.label}</span>
                        {active && (
                          <span
                            aria-hidden="true"
                            className="mobile-drawer-active-dot h-2 w-2 rounded-full bg-[#C69B4B]"
                          />
                        )}
                      </Link>
                    </motion.div>
                  );
                })}
              </div>

              <motion.div className="mobile-drawer-cta-wrap pt-6" variants={itemVariants}>
                <a
                  className="mobile-drawer-cta flex w-full items-center justify-between border border-[#C69B4B] bg-[#C69B4B] px-6 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#111113] transition-colors hover:bg-[#d4ab5e]"
                  href={site.whatsappUrl}
                  onClick={closeDrawer}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  <span>START AN INQUIRY</span>
                  <ArrowUpRight aria-hidden="true" className="mobile-drawer-cta-icon" size={18} />
                </a>
              </motion.div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}