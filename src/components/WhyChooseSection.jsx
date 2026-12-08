import { WHY_CHOOSE_US } from '../data/agencyData';

const ABILITIES = WHY_CHOOSE_US.filter((item) => item.pillar === 'ability');
const TRUSTS = WHY_CHOOSE_US.filter((item) => item.pillar === 'trust');

export default function WhyChooseSection() {
  return (
    <section className="section section-dark why-section" id="why-us" aria-labelledby="why-title">
      <div className="container">
        {/* Section Header */}
        <div className="section-header reveal-item">
          <p className="eyebrow">Why Choose Viral Vibes</p>
          <h2 id="why-title">
            Our Ability. <span className="brand-accent">Your Trust.</span>
          </h2>
          <p className="section-lead">
            The capability to deploy 10,000+ vehicles across 50+ cities—backed by 100% verified photo audits,
            transparent direct pricing, and a 24-hour maintenance guarantee.
          </p>
        </div>

        {/* 2-Pillar Grid: Ability & Trust */}
        <div className="why-pillars-grid">
          {/* Pillar 1: OUR ABILITY */}
          <div className="why-pillar-col reveal-item">
            <div className="pillar-header">
              <div className="pillar-badge ability-badge">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                </svg>
                <span>Our Ability</span>
              </div>
              <h3 className="pillar-title">Scale, Speed &amp; In-House Execution</h3>
              <p className="pillar-desc">
                From high-speed printing to massive on-ground fleet saturation across India.
              </p>
            </div>

            <div className="pillar-cards">
              {ABILITIES.map((item, idx) => (
                <article
                  className="why-pillar-card ability-card"
                  key={item.num}
                  data-stagger={idx}
                  style={{ '--stagger': idx }}
                >
                  <div className="pillar-card-top">
                    <span className="pillar-card-num">{item.num}</span>
                    <span className="pillar-card-chip">{item.stat}</span>
                  </div>
                  <h4>{item.title}</h4>
                  <p>{item.description}</p>
                  <span className="pillar-card-runner" aria-hidden="true" />
                </article>
              ))}
            </div>
          </div>

          {/* Pillar 2: OUR TRUST */}
          <div className="why-pillar-col reveal-item">
            <div className="pillar-header">
              <div className="pillar-badge trust-badge">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  <path d="m9 12 2 2 4-4" />
                </svg>
                <span>Our Trust</span>
              </div>
              <h3 className="pillar-title">Proof, Transparency &amp; Warranty</h3>
              <p className="pillar-desc">
                Zero guesswork. Real-time geo-tagged audits, direct pricing, and field support.
              </p>
            </div>

            <div className="pillar-cards">
              {TRUSTS.map((item, idx) => (
                <article
                  className="why-pillar-card trust-card"
                  key={item.num}
                  data-stagger={idx}
                  style={{ '--stagger': idx }}
                >
                  <div className="pillar-card-top">
                    <span className="pillar-card-num">{item.num}</span>
                    <span className="pillar-card-chip">{item.stat}</span>
                  </div>
                  <h4>{item.title}</h4>
                  <p>{item.description}</p>
                  <span className="pillar-card-runner" aria-hidden="true" />
                </article>
              ))}
            </div>
          </div>
        </div>

        {/* Clean Bottom Trust Banner */}
        <div className="why-action-strip reveal-item">
          <div className="strip-text">
            <strong>Ready to put your brand on India&apos;s busiest commercial streets?</strong>
            <span>Direct fleet availability and transparent rates for 50+ cities.</span>
          </div>
          <div className="strip-buttons">
            <a href="#contact" className="btn btn-primary btn-lg">
              <span>Partner With Us</span>
              <svg viewBox="0 0 20 20" fill="currentColor" width="18" height="18" aria-hidden="true">
                <path
                  fillRule="evenodd"
                  d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z"
                  clipRule="evenodd"
                />
              </svg>
            </a>
            <a href="#projects" className="btn btn-ghost btn-lg">
              <span>View Case Studies</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
