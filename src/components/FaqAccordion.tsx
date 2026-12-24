"use client";

import { useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "framer-motion";
import { ArrowDownRight } from "lucide-react";
import styles from "./FaqAccordion.module.css";

const questions = [
  {
    question: "HOW DO I BOOK A SHORTLET SUITE OR EVENT LOUNGE?",
    answer:
      "Reach out directly via our WhatsApp desk or Direct Desk with your preferred dates, guest count, and suite or lounge choice. Availability and terms are confirmed directly.",
  },
  {
    question: "WHAT IS INCLUDED IN EACH FURNISHED 2-BEDROOM SUITE?",
    answer:
      "Each suite features a furnished parlor, kitchen, air conditioning, TV, and microwave, paired with access to our downstairs swimming pool, gym, and barbecue lounge.",
  },
  {
    question:
      "CAN I HOST BIRTHDAYS OR PRIVATE HANGOUTS AT THE POOL AND BBQ LOUNGE?",
    answer:
      "Yes. Private gatherings and intimate celebrations can be arranged by inquiry; share your headcount and timing so our team can confirm guidelines and slot availability.",
  },
  {
    question: "ARE LONG-TERM RENTALS AND COMMERCIAL SPACES AVAILABLE?",
    answer:
      "Yes. Our portfolio includes a 3-bedroom family residence for annual tenancy as well as a 3-storey Bodija commercial building and warehouse for lease or acquisition.",
  },
  {
    question: "HOW ARE BOOKING TERMS AND PROPERTY DETAILS ARRANGED?",
    answer:
      "Availability and terms are confirmed by inquiry. Private viewings are not offered; contact us on WhatsApp for the property information available before you decide.",
  },
] as const;

export function FaqAccordion() {
  const [openQuestion, setOpenQuestion] = useState<number | null>(1);
  const prefersReducedMotion = Boolean(useReducedMotion());

  return (
    <motion.section
      className={styles.section}
      id="faq"
      aria-labelledby="faq-heading"
      initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: "easeOut" }}
      viewport={{ once: true, amount: "some" }}
    >
      <div className={styles.frame}>
        <header className={styles.header}>
          <p className={styles.eyebrow}>FAQ</p>
          <h2 className={styles.heading} id="faq-heading">
            Everything You Need to Know
          </h2>
        </header>

        <div className={styles.accordion}>
          {questions.map((item, index) => {
            const number = index + 1;
            const isOpen = openQuestion === number;
            const triggerId = `faq-trigger-${number}`;
            const panelId = `faq-panel-${number}`;

            return (
              <div
                className={`${styles.row} ${isOpen ? styles.rowOpen : ""}`}
                key={item.question}
              >
                <button
                  className={styles.trigger}
                  id={triggerId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={isOpen ? panelId : undefined}
                  onClick={() =>
                    setOpenQuestion((current) =>
                      current === number ? null : number,
                    )
                  }
                >
                  <span className={styles.index}>[{number}]</span>
                  <span className={styles.question}>{item.question}</span>
                  <ArrowDownRight
                    className={`${styles.arrow} ${isOpen ? styles.arrowOpen : ""}`}
                    size={20}
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      className={styles.panel}
                      id={panelId}
                      role="region"
                      aria-labelledby={triggerId}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={
                        prefersReducedMotion
                          ? { duration: 0 }
                          : {
                              height: { duration: 0.34, ease: "easeInOut" },
                              opacity: { duration: 0.2 },
                            }
                      }
                    >
                      <p className={styles.answer}>{item.answer}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </motion.section>
  );
}