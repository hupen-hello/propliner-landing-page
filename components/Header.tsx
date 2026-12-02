"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { NAV, PHONE_DISPLAY, PHONE_TEL } from "@/lib/site";

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openDrop, setOpenDrop] = useState<string | null>(null);

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link href="/" className="brand" aria-label="Propliners Realty home">
          <Image src="/logo.webp" alt="Propliners Realty" width={180} height={52} priority />
        </Link>
        <button
          className="menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          onClick={() => setMenuOpen((value) => !value)}
        >
          <span />
          <span />
          <span />
        </button>
        <nav className={menuOpen ? "site-nav is-open" : "site-nav"} aria-label="Primary">
          {NAV.map((item) => (
            <div
              className="nav-item"
              key={item.label}
              onMouseEnter={() => setOpenDrop(item.label)}
              onMouseLeave={() => setOpenDrop(null)}
            >
              <div className="nav-link-row">
                <Link className="nav-link" href={item.href} onClick={() => setMenuOpen(false)}>
                  {item.label}
                </Link>
                {item.children ? (
                  <button
                    className="nav-button caret-only"
                    type="button"
                    aria-expanded={openDrop === item.label}
                    aria-label={`${item.label} menu`}
                    onClick={() => setOpenDrop((current) => (current === item.label ? null : item.label))}
                  >
                    <Caret />
                  </button>
                ) : null}
              </div>
              {item.children ? (
                <div className={openDrop === item.label ? "dropdown is-open" : "dropdown"}>
                  {item.children.map((child) => (
                    <a key={child.label} href={child.href}>
                      {child.label}
                    </a>
                  ))}
                </div>
              ) : null}
            </div>
          ))}
        </nav>
        <a className="phone-pill" href={`tel:${PHONE_TEL}`} aria-label={`Call ${PHONE_DISPLAY}`}>
          <PhoneIcon />
          {PHONE_DISPLAY}
        </a>
      </div>
    </header>
  );
}

function Caret() {
  return (
    <svg viewBox="0 0 12 8" aria-hidden="true" className="caret">
      <path d="M1 1.5 6 6.5 11 1.5" fill="none" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="phone-icon">
      <path
        fill="currentColor"
        d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 7a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1 11.4 11.4 0 0 0 .57 3.6 1 1 0 0 1-.25 1L6.6 10.8Z"
      />
    </svg>
  );
}
