"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import type { ListingImage } from "@/lib/properties";
import { LeadForm } from "./EnquiryProvider";

export function Hero({
  slides,
  areaFrom,
}: {
  slides: ListingImage[];
  areaFrom: string | null;
}) {
  const [index, setIndex] = useState(0);
  const cardRef = useRef<HTMLDivElement>(null);
  const [half, setHalf] = useState(108);
  const safeSlides = slides.length > 0 ? slides : [];

  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;
    const measure = () => setHalf(Math.round(card.offsetHeight / 2));
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(card);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (safeSlides.length < 2) return;
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % safeSlides.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [safeSlides.length]);

  const active = safeSlides[index];

  return (
    <div className="hero-block" style={{ "--form-half": `${half}px` } as CSSProperties}>
    <section className="hero" style={{ background: "#111827", color: "#ffffff" }}>
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">Propliners Realty</p>
          <h1 style={{ color: "#ffffff" }}>
            Lease <em style={{ color: "#ef4444" }}>Commercial</em> Office Space in Noida
          </h1>
        </div>
        <div className="hero-media">
          {active ? (
            // Remote listing photos are served from the Propliners bucket.
            // eslint-disable-next-line @next/next/no-img-element
            <img key={active.src} src={active.src} alt={active.alt} />
          ) : (
            <div className="hero-fallback">Commercial office space in Noida</div>
          )}
          {safeSlides.length > 1 ? (
            <div className="hero-dots">
              {safeSlides.map((slide, slideIndex) => (
                <button
                  key={slide.src}
                  type="button"
                  className={slideIndex === index ? "is-active" : ""}
                  aria-label={`Go to slide ${slideIndex + 1}`}
                  onClick={() => setIndex(slideIndex)}
                />
              ))}
            </div>
          ) : null}
          <div className="hero-tag">
            <span className="hero-tag-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path
                  fill="currentColor"
                  d="M3 21V9l9-6 9 6v12h-6v-6H9v6H3Zm2-2h2v-6h10v6h2v-9l-7-4.7L5 10v9Z"
                />
              </svg>
            </span>
            <span>
              <strong>Commercial Office</strong>
              <small>{areaFrom ? `Area starts from ${areaFrom} Sq.Ft` : "Noida office inventory"}</small>
            </span>
          </div>
        </div>
      </div>
    </section>
    <div className="callback-wrap">
      <div className="container">
        <div className="callback-card" ref={cardRef}>
          <h2>Request for a call back</h2>
          <p>
            Fill Up the form and get an <strong>Expert Call</strong>
          </p>
          <LeadForm
            id="hero"
            emailRequired
            submitLabel="Send Query"
            tone="light"
            layout="inline"
          />
        </div>
      </div>
    </div>
    </div>
  );
}
