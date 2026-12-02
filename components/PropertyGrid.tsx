"use client";

import { useEffect, useRef, useState } from "react";
import type { Listing } from "@/lib/properties";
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
        </div>
        <ul className="fact-row">
          {primary.map((fact) => (
            <li key={fact}>{fact}</li>
          ))}
        </ul>
        {open && extra.length > 0 ? (
          <ul className="fact-row fact-row-extra">
            {extra.map((fact) => (
              <li key={fact}>{fact}</li>
            ))}
          </ul>
        ) : null}
        <p className="card-name">{listing.name}</p>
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
