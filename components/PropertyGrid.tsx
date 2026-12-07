"use client";

import { useEffect, useRef, useState } from "react";
import type { FactIcon, Listing } from "@/lib/properties";
import { PHONE_DISPLAY, PHONE_TEL } from "@/lib/site";
import { useEnquiry } from "./EnquiryProvider";

export function PropertyGrid({ listings }: { listings: Listing[] }) {
  if (listings.length === 0) return null;
  return (
    <div className="card-grid">
      {listings.map((listing, index) => (
        <PropertyCard key={listing.id} listing={listing} delay={index * 80} />
      ))}
    </div>
  );
}

function PropertyCard({ listing, delay }: { listing: Listing; delay: number }) {
  const { openEnquiry } = useEnquiry();
  const cardRef = useRef<HTMLElement>(null);
  const [shown, setShown] = useState(false);
  const [open, setOpen] = useState(false);
  const [shot, setShot] = useState(0);

  useEffect(() => {
    const node = cardRef.current;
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
      { threshold: 0.15, rootMargin: "0px 0px -6% 0px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  const images = listing.images;
  const active = images[shot] || images[0];
  const primary = listing.facts.slice(0, 3);
  const extra = listing.facts.slice(3);

  return (
    <article
      ref={cardRef}
      className={`property-card reveal${shown ? " is-in" : ""}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div className="card-frame">
        <span className="card-tag">{listing.tag}</span>
        {active ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={active.src} alt={active.alt} />
        ) : null}
        {images.length > 1 ? (
          <>
            <button
              className="card-nav card-nav-prev"
              type="button"
              aria-label="Previous photo"
              onClick={() => setShot((current) => (current - 1 + images.length) % images.length)}
            >
              ‹
            </button>
            <button
              className="card-nav card-nav-next"
              type="button"
              aria-label="Next photo"
              onClick={() => setShot((current) => (current + 1) % images.length)}
            >
              ›
            </button>
            <div className="card-dots">
              {images.map((image, index) => (
                <button
                  key={image.src}
                  type="button"
                  className={index === shot ? "is-active" : ""}
                  aria-label={`Go to photo ${index + 1}`}
                  onClick={() => setShot(index)}
                />
              ))}
            </div>
          </>
        ) : null}
      </div>
      <div className="card-body">
        <div className="card-top">
          <h3>{listing.typeLabel}</h3>
          <p className="card-location">
            <Pin />
            <a href={listing.href}>{listing.location}</a>
          </p>
        </div>
        <div className="card-price">
          <strong>{listing.price}</strong>
          <span>{listing.priceNote}</span>
          <em className="price-option">Negotiable</em>
        </div>
        <ul className="fact-row">
          {primary.map((fact) => (
            <li key={fact.label}>
              <FactGlyph name={fact.icon} />
              <span>{fact.label}</span>
            </li>
          ))}
        </ul>
        {open && extra.length > 0 ? (
          <ul className="fact-row fact-row-extra">
            {extra.map((fact) => (
              <li key={fact.label}>
                <FactGlyph name={fact.icon} />
                <span>{fact.label}</span>
              </li>
            ))}
          </ul>
        ) : null}
        {extra.length > 0 ? (
          <button className="btn btn-outline" type="button" onClick={() => setOpen((value) => !value)}>
            {open ? "Hide Details" : "View More Details"} <span aria-hidden="true">→</span>
          </button>
        ) : null}
        <div className="card-actions">
          <a className="contact-btn contact-call" href={`tel:${PHONE_TEL}`}>
            <Phone /> {PHONE_DISPLAY}
          </a>
          <button className="contact-btn contact-enquire" type="button" onClick={() => openEnquiry(listing.name)}>
            Enquire Now
          </button>
        </div>
      </div>
    </article>
  );
}

function FactGlyph({ name }: { name: FactIcon }) {
  return (
    <svg className="fact-icon" viewBox="0 0 24 24" aria-hidden="true">
      <path fill="currentColor" d={FACT_PATHS[name]} />
    </svg>
  );
}

const FACT_PATHS: Record<FactIcon, string> = {
  area: "M4 4h7v7H4V4Zm9 0h7v7h-7V4ZM4 13h7v7H4v-7Zm9 0h7v7h-7v-7Z",
  furnish: "M4 10V7a2 2 0 0 1 2-2h5v5H4Zm9-5h5a2 2 0 0 1 2 2v3h-7V5ZM3 12h18v3a2 2 0 0 1-2 2v2h-2v-2H7v2H5v-2a2 2 0 0 1-2-2v-3Z",
  cert: "m12 2 2.4 4.8L20 8l-4 3.9.9 5.6L12 15.8 7.1 17.5 8 11.9 4 8l5.6-1.2L12 2Z",
  floors: "M4 21V3h10v18H4Zm2-2h6V5H6v14Zm8 2V8h6v11h-6Zm2-2h2v-7h-2v7Z",
  plate: "M3 5h18v14H3V5Zm2 2v4h6V7H5Zm8 0v4h6V7h-6ZM5 13v4h6v-4H5Zm8 0v4h6v-4h-6Z",
  parking: "M6 3h8a5 5 0 0 1 0 10H9v8H6V3Zm3 3v4h5a2 2 0 0 0 0-4H9Z",
  metro: "M6 3h12a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2l2 3h-2.2L16 18H8l-1.8 2H4l2-3a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Zm1 4v4h4V7H7Zm6 0v4h4V7h-4ZM8 16a1.2 1.2 0 1 0 0-2.4A1.2 1.2 0 0 0 8 16Zm8 0a1.2 1.2 0 1 0 0-2.4A1.2 1.2 0 0 0 16 16Z",
  tenants: "M8 11a3 3 0 1 1 0-6 3 3 0 0 1 0 6Zm8 1a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5ZM3 19v-1.2A3.8 3.8 0 0 1 6.8 14h2.4A3.8 3.8 0 0 1 13 17.8V19H3Zm12 0v-1.1a4.4 4.4 0 0 0-1.2-3 3.2 3.2 0 0 1 2.2-.9h1.2A3.8 3.8 0 0 1 21 17.8V19h-6Z",
  address: "M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6a2.5 2.5 0 0 1 0 5.5Z",
  meeting: "M4 6h10a2 2 0 0 1 2 2v5H4V6Zm0 9h12v2H4v-2Zm14-6h2v8h-2V9ZM7 9h4v2H7V9Z",
  conference: "M4 5h16v10H4V5Zm2 2v6h12V7H6Zm-1 10h14v2H5v-2Zm4-4h2v2H9v-2Zm4 0h2v2h-2v-2Z",
  cabin: "M6 3h8l4 4v14H6V3Zm7 1.5V8h3.5L13 4.5ZM9 12h6v2H9v-2Zm0 4h6v2H9v-2Z",
  workstations: "M3 5h8v6H3V5Zm10 0h8v6h-8V5ZM3 13h8v6H3v-6Zm10 0h8v6h-8v-6Z",
  washroom: "M12 3a4 4 0 0 1 4 4c0 3-4 8-4 8s-4-5-4-8a4 4 0 0 1 4-4Zm0 5.2A1.2 1.2 0 1 0 12 6a1.2 1.2 0 0 0 0 2.2ZM8 16h8v2H8v-2Zm1 3h6v2H9v-2Z",
  reception: "M4 11V8a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v3H4Zm-1 2h18v2a2 2 0 0 1-2 2v2h-2v-2H7v2H5v-2a2 2 0 0 1-2-2v-2Z",
  maintenance: "M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.2 2.2-2-2 2.2-2.2Z",
};

function Pin() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6a2.5 2.5 0 0 1 0 5.5Z"
      />
    </svg>
  );
}

function Phone() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 7a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1 11.4 11.4 0 0 0 .57 3.6 1 1 0 0 1-.25 1L6.6 10.8Z"
      />
    </svg>
  );
}
