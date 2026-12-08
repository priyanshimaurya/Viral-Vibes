import { useEffect, useRef } from 'react';
import { COMPANY_INFO, REACH_IMPACT_STATS } from '../data/agencyData';

export default function Hero({ noMotion }) {
  const wrapperRef = useRef(null);
  const backCardRef = useRef(null);
  const floatCardRef = useRef(null);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    if (
      !wrapper ||
      !noMotion ||
      CSS.supports('(animation-timeline: view()) and (animation-range: entry)')
    ) {
      return undefined;
    }

    let ticking = false;
    const updateParallax = () => {
      ticking = false;
      if (typeof window !== 'undefined' && window.innerWidth <= 1024) return;
      const rect = wrapper.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const progress = Math.min(1, Math.max(0, (vh - rect.top) / (vh + rect.height)));
      if (backCardRef.current) {
        backCardRef.current.style.translate = `0 ${((0.5 - progress) * 24).toFixed(1)}px`;
      }
      if (floatCardRef.current) {
        floatCardRef.current.style.translate = `0 ${((0.5 - progress) * 65).toFixed(1)}px`;
      }
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateParallax);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          window.addEventListener('scroll', onScroll, { passive: true });
          updateParallax();
        } else {
          window.removeEventListener('scroll', onScroll);
        }
      },
      { threshold: 0 }
    );

    observer.observe(wrapper);

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
  }, [noMotion]);

  const handleStagePointerMove = (e) => {
    if (!noMotion || !wrapperRef.current || (typeof window !== 'undefined' && window.innerWidth <= 1024)) return;
    const rect = wrapperRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    wrapperRef.current.style.setProperty('--rx', `${(-y * 10).toFixed(2)}deg`);
    wrapperRef.current.style.setProperty('--ry', `${(x * 12).toFixed(2)}deg`);
  };

  const handleStagePointerLeave = () => {
    if (!wrapperRef.current) return;
    wrapperRef.current.style.setProperty('--rx', '0deg');
    wrapperRef.current.style.setProperty('--ry', '0deg');
  };

  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="hero-backdrop" aria-hidden="true">
        <div className="orb orb-blue" />
        <div className="orb orb-blue-soft" />
        <div className="orb orb-yellow" />
        <div className="grid-mesh" />
      </div>

      <div className="container hero-grid">
        <div className="hero-copy">
          <div className="hero-pills hero-stagger" style={{ '--stagger': 0 }}>
            <span className="tag-blue">FOUNDED {COMPANY_INFO.founded}</span>
            <span className="tag-yellow">📍 {COMPANY_INFO.headquarters.toUpperCase()}</span>
          </div>

          <h1 id="hero-title" className="hero-title hero-stagger" style={{ '--stagger': 1 }}>
            <span className="gradient-text">VIRAL VIBES</span>
            <br />
            Where Ideas Go <span className="kinetic-word">Viral.</span>
          </h1>

          <p className="hero-subtitle hero-stagger" style={{ '--stagger': 2 }}>
            {COMPANY_INFO.subtitle}. From hyperlocal Auto Rickshaw Hoods &amp; Vinyl Stickers to Pan-India OOH, Wall Painting, Road Shows, and Digital Marketing.
          </p>

          <div className="hero-cta hero-stagger" style={{ '--stagger': 3 }}>
            <a href="#projects" className="btn btn-primary btn-lg">
              <span>Explore Our Live Projects</span>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M5 12h14M13 5l7 7-7 7"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
            <a href="#contact" className="btn btn-ghost btn-lg">
              <span>Start a Campaign</span>
            </a>
          </div>

          <dl className="hero-metrics hero-stagger" style={{ '--stagger': 4 }}>
            {REACH_IMPACT_STATS.map((item) => (
              <div className="metric-item" key={item.label}>
                <dd>{item.value}</dd>
                <dt>{item.label}</dt>
              </div>
            ))}
          </dl>
        </div>

        <div
          ref={wrapperRef}
          className="hero-stage parallax-wrapper"
          aria-hidden="true"
          onPointerMove={handleStagePointerMove}
          onPointerLeave={handleStagePointerLeave}
        >
          <div ref={backCardRef} className="stage-card stage-card-back parallax-layer">
            <img src="/projects/page19-img2.jpg" alt="" />
            <div className="stage-mini-cap">
              <span className="stage-chip">VINYL STICKER</span>
              <p className="stage-stat">4Wayo • Gurugram</p>
            </div>
          </div>

          <div className="stage-card stage-card-main parallax-layer">
            <div className="stage-media">
              <img src="/projects/page11-img2.jpg" alt="" />
              <span className="stage-badge">15,000+ AUTO HOOD FLEET</span>
            </div>
            <div className="stage-meta">
              <div>
                <p className="stage-kicker">PAN-INDIA EXECUTION</p>
                <p className="stage-heading">JSW &amp; Prince Pipe Auto Hoods</p>
              </div>
              <span className="stage-pill">GPS Verified</span>
            </div>
          </div>

          <div ref={floatCardRef} className="stage-card stage-card-float parallax-layer">
            <img src="/projects/page21-img1.jpg" alt="" className="float-thumb" />
            <div>
              <p className="float-label">OOH + Transit Media</p>
              <p className="float-value">Auto • Bus • Cab • Wall</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
