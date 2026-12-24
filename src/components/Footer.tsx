import Link from "next/link";
import { properties } from "@/data/properties";
import { site } from "@/config/site";
import { Brand } from "./Brand";

const companyLinks = [
  { label: "About ZephyrPlace", href: "/about" },
  { label: "Contact", href: "/contact" },
  { label: "Make an inquiry", href: "/contact" },
];

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-intro">
          <Brand />
          <p>Room to arrive, space to gather, and a place that feels like yours.</p>
          <a className="footer-contact" href={`${site.whatsappUrl}?text=Hello%20ZephyrPlace%2C%20I%27d%20like%20to%20make%20an%20inquiry.`} target="_blank" rel="noreferrer">
            <span>Speak with our team</span><span>↗</span>
          </a>
          <a className="footer-phone" href={`tel:${site.displayPhone.replace(/\s/g, "")}`}>{site.displayPhone}</a>
        </div>
        <div className="footer-column">
          <h2>Explore</h2>
          <Link href="/">Home</Link>
          <Link href="/listings">All listings</Link>
          <Link href="/shortlets-events">Shortlets & events</Link>
          <Link href="/rentals-commercial">Annual & commercial</Link>
        </div>
        <div className="footer-column">
          <h2>Company</h2>
          {companyLinks.map((item) => <Link href={item.href} key={item.label}>{item.label}</Link>)}
        </div>
        <div className="footer-column footer-spaces">
          <h2>Spaces</h2>
          {properties.map((property) => (
            <Link href={`/listings/${property.slug}`} key={property.slug}>
              {property.title.replace("Shortlet Suite ", "Suite ")}
            </Link>
          ))}
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} ZEPHYRPLACE. All rights reserved.</span>
        <span>Made for living well.</span>
        <Link href="/contact">Inquiries <span aria-hidden="true">↗</span></Link>
      </div>
    </footer>
  );
}
