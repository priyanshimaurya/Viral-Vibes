import { useState } from 'react';
import { ATL_ITEMS, BTL_ITEMS } from '../data/agencyData';
import FlagshipAutoShowcase from './FlagshipAutoShowcase';

const CHANNEL_DETAILS = {
  Television: {
    group: 'ATL • Above The Line',
    summary:
      'High-impact regional & national TV spots for instant mass credibility and household recall.',
  },
  Radio: {
    group: 'ATL • Above The Line',
    summary:
      'Drive-time FM jingles and city RJ integrations synced with your on-road auto rickshaw fleet.',
  },
  'Print Media': {
    group: 'ATL • Above The Line',
    summary:
      'Newspaper jackets, front-page strips, and regional trade magazine placements across target states.',
  },
  'Digital / Online': {
    group: 'ATL • Above The Line',
    summary:
      'Social media campaigns, SEO, PPC, Reels & YouTube ads turning offline buzz into measurable leads.',
  },
  Cinema: {
    group: 'ATL • Above The Line',
    summary:
      'Captive multiplex & single-screen pre-movie ad slots targeting local shoppers in key pin codes.',
  },
  'Brand Activations': {
    group: 'BTL • Below The Line',
    summary:
      'Live society, mall, college & market activations paired with branded road show vans and samplers.',
  },
  Promotions: {
    group: 'BTL • Below The Line',
    summary:
      'Festive offers, scratch-card drives, and hyperlocal auto-hood promo bursts for quick sales spikes.',
  },
  'Point of Sale': {
    group: 'BTL • Below The Line',
    summary:
      'Shop-front posters, dealer boards, wall paintings, and counter standees right where purchases happen.',
  },
  'Direct Marketing': {
    group: 'BTL • Below The Line',
    summary:
      'Door-to-door leaflets, WhatsApp QR drops, and local market promoter outreach with lead capture.',
  },
  'In-Store Displays': {
    group: 'BTL • Below The Line',
    summary:
      'Eye-catching retail aisle branding, danglers, and backlit fixtures that convert walk-in buyers.',
  },
};

export default function AtlBtlSection() {
  const [selectedChannel, setSelectedChannel] = useState(null);
  const activeDetail = selectedChannel ? CHANNEL_DETAILS[selectedChannel] : null;

  const toggleChannel = (item) => {
    setSelectedChannel((prev) => (prev === item ? null : item));
  };

  return (
    <section className="section section-dark" id="formats" aria-labelledby="formats-title">
      <div className="container">
        {/* Interactive Flagship Auto Rickshaw Studio */}
        <FlagshipAutoShowcase />

        {/* ATL vs BTL Split (PDF Page 5) */}
        <div className="atl-btl-wrapper">
          <div className="atl-btl-grid">
            <div className="atl-card reveal-item reveal-left">
              <span className="split-badge">ABOVE THE LINE</span>
              <h3>ATL</h3>
              <p className="split-sub">Mass media reach for nationwide &amp; regional brand awareness.</p>
              <ul className="split-list">
                {ATL_ITEMS.map((item) => (
                  <li key={item}>
                    <button
                      type="button"
                      className={`split-item-btn${selectedChannel === item ? ' is-selected' : ''}`}
                      aria-pressed={selectedChannel === item}
                      onClick={() => toggleChannel(item)}
                    >
                      <span className="split-dot" aria-hidden="true" />
                      <span>{item}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="vs-badge reveal-item reveal-zoom" aria-hidden="true">
              VS
            </div>

            <div className="btl-card reveal-item reveal-right">
              <span className="split-badge">BELOW THE LINE</span>
              <h3>BTL</h3>
              <p className="split-sub">Direct, hyperlocal activations &amp; conversion-focused engagement.</p>
              <ul className="split-list">
                {BTL_ITEMS.map((item) => (
                  <li key={item}>
                    <button
                      type="button"
                      className={`split-item-btn${selectedChannel === item ? ' is-selected' : ''}`}
                      aria-pressed={selectedChannel === item}
                      onClick={() => toggleChannel(item)}
                    >
                      <span className="split-dot" aria-hidden="true" />
                      <span>{item}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {activeDetail && (
            <div className="atl-btl-detail" key={selectedChannel}>
              <div>
                <span className="detail-kicker">{activeDetail.group}</span>
                <h4>{selectedChannel}</h4>
                <p>{activeDetail.summary}</p>
              </div>
              <a href="#contact" className="btn btn-primary btn-sm">
                Plan {selectedChannel} →
              </a>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
