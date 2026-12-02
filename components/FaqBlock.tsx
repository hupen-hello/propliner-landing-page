"use client";

import { useEffect, useRef, useState } from "react";
import type { LandingStats } from "@/lib/properties";
import { LeadForm } from "./EnquiryProvider";

const QUESTIONS = [
  "What types of office spaces are available for rent in Noida?",
  "How is the rent shown on these offices?",
  "Are the offices furnished and ready to move in?",
  "Can I get a larger or customised office space?",
  "Which cities does Propliners cover?",
];

export function FaqBlock({ stats }: { stats: LandingStats }) {
  const answers = [
    "Propliners lists IT and corporate parks plus office space across Noida, including Sector 16A, 62, 125, 129, 132, 136 and 142. Furnishing runs from unfurnished to fully furnished, and each card shows the size on file.",
    "Where a unit carries a per sq.ft quote, the card shows that rate. Otherwise rent is shown monthly, or marked On Request when the commercial terms are confirmed on a call.",
    "Furnishing is listed on every card. Furnished and semi-furnished offices can be occupied sooner. Unfurnished and warmshell options are also part of the Noida inventory.",
    "Yes. Share the team size, preferred sector and budget in the callback form. The desk shortlists office space, IT parks, coworking or a larger floor plate from the live portfolio.",
    `The active portfolio has ${stats.listed || "multiple"} properties across ${stats.cities || "several"} cities: Noida, Greater Noida, Gurgaon and Delhi. This page shows a Noida office and IT-park shortlist. The city menu opens the rest.`,
  ];
  const [open, setOpen] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setShown(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        setShown(true);
        observer.disconnect();
      },
      { threshold: 0.2 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="faq-section" ref={sectionRef}>
      <div className="container faq-layout">
        <div>
          <h2>FAQ</h2>
          <div className="faq-list">
            {QUESTIONS.map((question, index) => {
              const isOpen = open === index;
              return (
                <article
                  className={`faq-item reveal${shown ? " is-in" : ""}`}
                  key={question}
                  style={{ transitionDelay: `${index * 70}ms` }}
                >
                  <button
                    className="faq-q"
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpen(isOpen ? -1 : index)}
                  >
                    {question}
                    <span aria-hidden="true">{isOpen ? "▴" : "▾"}</span>
                  </button>
                  {isOpen ? <p className="faq-a">{answers[index]}</p> : null}
                </article>
              );
            })}
          </div>
        </div>
        <aside className={`callback-panel reveal reveal-right${shown ? " is-in" : ""}`} style={{ transitionDelay: "160ms" }}>
          <p className="eyebrow eyebrow-light">Let us help you</p>
          <h3>
            Get a <em>Callback</em>
          </h3>
          <p>Share your details and our team will get in touch with the best options for your requirement.</p>
          <LeadForm
            id="sidebar"
            submitLabel="Request Callback →"
            tone="dark"
            showMessage
          />
        </aside>
      </div>
    </section>
  );
}
