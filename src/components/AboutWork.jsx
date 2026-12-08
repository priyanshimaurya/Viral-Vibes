import { ABOUT_STATS } from '../data/agencyData';

export default function AboutWork() {
  return (
    <section className="section section-dark" id="about" aria-labelledby="about-title">
      <div className="container about-grid">
        <div className="about-copy reveal-item reveal-left">
          <p className={`eyebrow`}>About Us</p>
          <h2 id="about-title">
            &ldquo;Where Ideas Go <span className="brand-accent">Viral</span>&rdquo;
          </h2>
          <p className="section-lead">
            Viral Vibes was founded in 2025 with a bold vision: to redefine advertising by blending the power of traditional media with digital innovation.
          </p>
          <p className="about-body">
            We bring brands to life on the streets of India and across digital channels—delivering end-to-end execution across Auto Rickshaw Hoods, Vinyl Stickers, Cabs, Buses, Road Shows, Wall Painting, ATL mass media, and Digital Marketing.
          </p>
          <div className="about-actions">
            <a href="#projects" className="btn btn-primary btn-lg">
              <span>View Executed Campaigns</span>
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M5 12h14M13 5l7 7-7 7" />
              </svg>
            </a>
            <a href="#contact" className="btn btn-ghost btn-lg">
              <span>Partner With Us</span>
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M7 17L17 7M17 7H7M17 7V17" />
              </svg>
            </a>
          </div>
        </div>

        <div className="about-stat-grid">
          {ABOUT_STATS.map((item, idx) => (
            <article
              className={`about-stat-card accent-${item.accent} reveal-item`}
              data-stagger={idx % 2}
              style={{ '--stagger': idx % 2 }}
              key={item.value}
            >
              <strong>{item.value}</strong>
              <span>{item.label}</span>
              <div className="stat-bottom-track" aria-hidden="true">
                <span className="stat-line-indicator" />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
