"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { getHomepagePhoto, getHomepageProperty } from "./homepagePropertyPhotos";
import styles from "./ServicesScrollShowcase.module.css";

type ServiceDefinition = {
  title: string;
  description: string;
  propertySlug: string;
  imageIndex?: number;
  linkLabel: string;
};

const serviceDefinitions: ServiceDefinition[] = [
  {
    title: "Furnished Shortlets",
    description:
      "Separate 2-bedroom suites with parlor, kitchen, AC, TV, and microwave for guest stays.",
    propertySlug: "shortlet-suite-01",
    linkLabel: "Explore the suites",
  },
  {
    title: "Pool, Gym & BBQ Lounge",
    description:
      "A downstairs hangout and event space for birthdays, private gatherings, and resident access.",
    propertySlug: "pool-gym-bbq-lounge",
    linkLabel: "Explore the lounge",
  },
  {
    title: "Annual Family Residence",
    description:
      "A spacious 3-bedroom home in a quiet setting, thoughtfully suited to long-term living.",
    propertySlug: "family-residence",
    imageIndex: 1,
    linkLabel: "View the residence",
  },
  {
    title: "Bodija Commercial Building",
    description:
      "A 3-storey commercial and warehouse property suited for business operations or lease.",
    propertySlug: "bodija-warehouse-building",
    linkLabel: "View commercial property",
  },
];

const services = serviceDefinitions.map((service) => {
  const property = getHomepageProperty(service.propertySlug);

  return {
    ...service,
    href: `/listings?space=${property.slug}`,
    photo: getHomepagePhoto(property, service.imageIndex),
  };
});

function ServiceDetails({
  service,
  reducedMotion,
}: {
  service: (typeof services)[number];
  reducedMotion: boolean;
}) {
  return (
    <motion.div
      animate={{ opacity: 1, x: 0 }}
      aria-atomic="true"
      aria-live="polite"
      className={styles.details}
      initial={reducedMotion ? false : { opacity: 0, x: 14 }}
      key={service.title}
      transition={reducedMotion ? { duration: 0 } : { duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className={styles.photoFrame}>
        <Image
          alt={service.photo.alt}
          className={styles.photo}
          fill
          sizes="(max-width: 1023px) calc(100vw - 32px), 48vw"
          src={service.photo.src}
        />
      </div>
      <div className={styles.copy}>
        <h3>{service.title}</h3>
        <p className={styles.description}>{service.description}</p>
        <Link className={styles.action} href={service.href}>
          {service.linkLabel}
          <span aria-hidden="true">↗</span>
        </Link>
      </div>
    </motion.div>
  );
}

export function ServicesScrollShowcase() {
  const trackRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const reducedMotion = Boolean(useReducedMotion());
  const activeService = services[activeIndex];

  useEffect(() => {
    let frame = 0;
    const updateActiveIndex = () => {
      frame = 0;
      const section = trackRef.current;
      if (!section) return;

      const scrollRange = section.offsetHeight - window.innerHeight;
      const progress =
        scrollRange > 0
          ? Math.max(0, Math.min(1, -section.getBoundingClientRect().top / scrollRange))
          : 0;
      const index = Math.min(services.length - 1, Math.floor(progress * services.length));
      setActiveIndex((current) => (current === index ? current : index));
    };
    const scheduleUpdate = () => {
      if (!frame) frame = window.requestAnimationFrame(updateActiveIndex);
    };

    updateActiveIndex();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);

    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, []);

  if (!activeService) return null;

  return (
    <section
      aria-labelledby="services-scroll-heading"
      className={styles.section}
      id="services"
      ref={trackRef}
    >
      <div className={styles.stickyStage}>
        <div className={styles.frame}>
          <header className={styles.header}>
            <p className={styles.eyebrow}>Services</p>
            <h2 id="services-scroll-heading">How ZephyrPlace Works</h2>
          </header>

          <div className={styles.desktopAccordion}>
            {services.map((service, index) => {
              const isActive = index === activeIndex;

              return (
                <motion.article
                  className={`${styles.serviceCard} ${isActive ? styles.activeCard : styles.inactiveCard}`}
                  aria-current={isActive ? "step" : undefined}
                  key={service.title}
                  layout
                  transition={{
                    layout: reducedMotion
                      ? { duration: 0 }
                      : { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
                  }}
                >
                  {isActive ? (
                    <ServiceDetails reducedMotion={reducedMotion} service={service} />
                  ) : (
                    <button
                      aria-label={`Show ${service.title}`}
                      aria-pressed={false}
                      className={styles.rail}
                      onClick={() => setActiveIndex(index)}
                      type="button"
                    >
                      <span className={styles.railTitle}>{service.title}</span>
                    </button>
                  )}
                </motion.article>
              );
            })}
          </div>

          <div className={styles.mobileShowcase}>
            <article className={styles.mobileCard}>
              <ServiceDetails reducedMotion={reducedMotion} service={activeService} />
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}