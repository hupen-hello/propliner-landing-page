import { EnquiryProvider } from "@/components/EnquiryProvider";
import { FaqBlock } from "@/components/FaqBlock";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { PropertyGrid } from "@/components/PropertyGrid";
import { Reveal } from "@/components/Reveal";
import { TrustStats } from "@/components/TrustStats";
import { getLandingData } from "@/lib/properties";
import {
  ADDRESS,
  EMAIL,
  FOOTER_COLUMNS,
  PHONE_DISPLAY,
  PHONE_DISPLAY_2,
  PHONE_TEL,
  PHONE_TEL_2,
  SITE,
  WHATSAPP,
} from "@/lib/site";

export default async function Home() {
  const data = await getLandingData();
  const first = data.listings.slice(0, 6);
  const second = data.listings.slice(6, 12);
  const third = data.listings.slice(12, 18);
  const hubImage = data.listings[3]?.images[0] || data.heroSlides[0];

  return (
    <EnquiryProvider>
      <Header />
      <main>
        <Hero slides={data.heroSlides} areaFrom={data.areaFrom} />

        <section className="listings" id="listings">
          <div className="container">
            <Reveal className="section-intro" as="header">
              <p className="eyebrow">Curated listings</p>
              <h2>
                Office Space Available <em>For Rent</em> in Noida
              </h2>
            </Reveal>
            {first.length > 0 ? (
              <PropertyGrid listings={first} />
            ) : (
              <p className="empty-note">
                Listings are temporarily unavailable. Call {PHONE_DISPLAY} and the desk will share the current Noida
                options.
              </p>
            )}
          </div>
        </section>

        <section className="hub-section">
          <div className="container">
            <div className="hub-card">
              <Reveal className="hub-media reveal-left">
                {hubImage ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={hubImage.src} alt={hubImage.alt} />
                ) : null}
              </Reveal>
              <Reveal className="hub-copy reveal-right" delay={120}>
                <p className="eyebrow">Why lease in Noida</p>
                <h2>
                  A Growing Hub for <em>Corporate Offices</em>
                </h2>
                <p>
                  Propliners Realty is a consultancy for commercial and industrial real estate. This page brings
                  together office space and IT/corporate parks in Noida, with the size, furnishing and location taken
                  from the live portfolio.
                </p>
                <div className="hub-points">
                  <article>
                    <h3>Prime Locations</h3>
                    <p>Noida, Greater Noida, Gurgaon and Delhi, with a deep Noida sector list.</p>
                  </article>
                  <article>
                    <h3>Proper Documentation</h3>
                    <p>Lease paperwork kept logical, precise and accurate before you commit.</p>
                  </article>
                  <article>
                    <h3>Guaranteed Best Prices</h3>
                    <p>Quotes checked against the current market, then confirmed on a call.</p>
                  </article>
                  <article>
                    <h3>Complete Legal Check</h3>
                    <p>Title and commercial terms reviewed so the occupancy stays clean.</p>
                  </article>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {second.length > 0 ? (
          <section className="listings listings-follow">
            <div className="container">
              <PropertyGrid listings={second} />
            </div>
          </section>
        ) : null}

        <section className="trust">
          <div className="container">
            <Reveal className="section-intro" as="header">
              <h2>How Propliners Works</h2>
              <p>
                The priority is the occupier&apos;s interest: no inflated inventory, and the numbers below are counted
                from the active portfolio.
              </p>
            </Reveal>
            <TrustStats stats={data.stats} />
          </div>
        </section>

        {third.length > 0 ? (
          <section className="listings listings-follow">
            <div className="container">
              <PropertyGrid listings={third} />
            </div>
          </section>
        ) : null}

        <FaqBlock stats={data.stats} />
      </main>

      <footer className="site-footer">
        <Reveal className="footer-band" style={{ background: "#111827" }}>
          <div className="container">
            <a className="check-more" href={`${SITE}/hot-links`}>
              Check more
            </a>
            <h2>Properties in Delhi NCR</h2>
            <p>
              Propliners Realty is a consultancy firm for commercial and industrial real estate across Noida, Greater
              Noida, Gurgaon and Delhi. The desk helps occupiers shortlist office space, IT parks, coworking and
              industrial property. Office: {ADDRESS}. Call{" "}
              <a href={`tel:${PHONE_TEL}`}>{PHONE_DISPLAY}</a> or{" "}
              <a href={`tel:${PHONE_TEL_2}`}>{PHONE_DISPLAY_2}</a>, or write to <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
            </p>
            <div className="footer-pills">
              <a href={`${SITE}/term-condition`}>
                Terms of Service <span aria-hidden="true">→</span>
              </a>
              <a href={`${SITE}/policy`}>
                Privacy Policy <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </Reveal>
        <Reveal className="footer-cities" delay={80}>
          <div className="container city-grid">
            {FOOTER_COLUMNS.map((column) => (
              <div key={column.title}>
                <h3>{column.title}</h3>
                <ul>
                  {column.links.map((link) => (
                    <li key={link.href}>
                      <a href={link.href}>{link.label}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Reveal>
        <div className="footer-bottom">
          <div className="container">
            <p>© 2026 Propliners Realty. All Rights Reserved.</p>
          </div>
        </div>
      </footer>

      <a className="whatsapp" href={WHATSAPP} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path
            fill="currentColor"
            d="M12.04 2C6.58 2 2.15 6.4 2.15 11.83c0 1.74.46 3.44 1.34 4.94L2 22l5.39-1.41a10 10 0 0 0 4.65 1.18h.01c5.46 0 9.89-4.4 9.89-9.83C21.94 6.4 17.5 2 12.04 2Zm5.76 14.04c-.24.68-1.4 1.3-1.94 1.38-.5.08-1.12.11-1.81-.11-.41-.14-.95-.31-1.64-.61-2.88-1.24-4.76-4.14-4.9-4.33-.14-.19-1.16-1.54-1.16-2.94 0-1.4.73-2.09 1-2.37.26-.28.57-.35.76-.35h.55c.17 0 .41-.07.64.49.24.58.81 2 .88 2.15.07.14.12.31.02.5-.1.19-.14.31-.28.48-.14.17-.3.37-.42.5-.14.14-.28.29-.12.56.16.27.72 1.18 1.54 1.91 1.06.94 1.95 1.23 2.23 1.37.28.14.44.12.6-.07.16-.19.7-.81.88-1.09.19-.28.37-.23.62-.14.26.1 1.63.77 1.91.91.28.14.46.21.53.33.07.12.07.68-.17 1.36Z"
          />
        </svg>
      </a>
    </EnquiryProvider>
  );
}
