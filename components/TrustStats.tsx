"use client";

import { useEffect, useRef, useState } from "react";
import type { LandingStats } from "@/lib/properties";

const ITEMS: { key: keyof LandingStats; suffix: string; label: string }[] = [
  { key: "listed", suffix: "+", label: "Active properties listed" },
  { key: "noida", suffix: "", label: "Properties in Noida" },
  { key: "cities", suffix: "", label: "Cities across Delhi NCR" },
  { key: "offices", suffix: "", label: "Noida offices and IT parks" },
];

export function TrustStats({ stats }: { stats: LandingStats }) {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        setActive(true);
        observer.disconnect();
      },
      { threshold: 0.35 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="trust-grid" ref={ref}>
      {ITEMS.map((item, index) => (
        <article key={item.label} className={`reveal${active ? " is-in" : ""}`} style={{ transitionDelay: `${index * 90}ms` }}>
          <strong>
            <Count value={stats[item.key] || 0} run={active} />
            {stats[item.key] ? item.suffix : ""}
          </strong>
          <span>{item.label}</span>
        </article>
      ))}
    </div>
  );
}

function Count({ value, run }: { value: number; run: boolean }) {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!run || value <= 0) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setCurrent(value);
      return;
    }
    const start = performance.now();
    const duration = 1100;
    let frame = 0;
    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCurrent(Math.round(value * eased));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [run, value]);

  if (!value) return <>—</>;
  return <>{current.toLocaleString("en-IN")}</>;
}
