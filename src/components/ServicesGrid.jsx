import { OUR_SERVICES } from '../data/agencyData';

export default function ServicesGrid({ noMotion }) {
  const handlePointerMove = (e) => {
    if (!noMotion) return;
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    card.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  return (
    <section className="section" id="services" aria-labelledby="services-title">
      <div className="container">
        <div className="section-header reveal-item">
          <p className="eyebrow">Our Services</p>
          <h2 id="services-title">360° Advertising Solutions — Offline &amp; Online.</h2>
          <p className="section-lead">
            From hyperlocal Auto Rickshaw Hoods &amp; Stickers to National ATL, BTL, Digital Marketing, and Brand Consultancy.
          </p>
        </div>

        <div className="services-grid">
          {OUR_SERVICES.map((service, idx) => (
            <article
              key={service.id}
              className="bento-card spotlight-card reveal-item"
              data-stagger={idx % 3}
              style={{ '--stagger': idx % 3 }}
              onPointerMove={handlePointerMove}
            >
              <div className="card-tag">0{idx + 1} / SERVICE</div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <ul className="pill-list">
                {service.pills.map((pill) => (
                  <li key={pill}>{pill}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
