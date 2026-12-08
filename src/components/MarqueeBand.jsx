import { useId, useState } from 'react';
import { PAN_INDIA_CITIES } from '../data/agencyData';

export default function MarqueeBand() {
  const [paused, setPaused] = useState(false);
  const trackId = useId();

  return (
    <aside className="top-marquee-bar" aria-label="Pan-India Advertising Presence">
      <div className="top-marquee-inner">
        <div className="top-marquee-badge">
          <span className="top-marquee-pin" aria-hidden="true">
            📍
          </span>
          <span className="top-marquee-label">PAN-INDIA • 50+ CITIES</span>
        </div>
        <div className="top-marquee-viewport">
          <div className={`top-marquee-track${paused ? ' is-paused' : ''}`} id={trackId}>
            <div className="top-marquee-group">
              {PAN_INDIA_CITIES.map((city) => (
                <span className="top-marquee-item" key={city}>
                  <span>{city.toUpperCase()}</span>
                  <span className="top- marquee-dot" aria-hidden="true">
                    ◆
                  </span>
                </span>
              ))}
            </div>
            <div className="top-marquee-group" aria-hidden="true">
              {PAN_INDIA_CITIES.map((city) => (
                <span className="top-marquee-item" key={`${city}-dup`}>
                  <span>{city.toUpperCase()}</span>
                  <span className="top-marquee-dot">◆</span>
                </span>
              ))}
            </div>
          </div>
        </div>

        <button
          type="button"
          className="top-marquee-pause"
          aria-controls={trackId}
          aria-label={paused ? 'Play cities ticker' : 'Pause cities ticker'}
          title={paused ? 'Play cities ticker' : 'Pause cities ticker'}
          onClick={() => setPaused((prev) => !prev)}
        >
          <span className="top-marquee-pause-icon" aria-hidden="true">
            {paused ? '▶' : '⏸'}
          </span>
        </button>
      </div>
    </aside>
  );
}
