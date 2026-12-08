import { useId, useRef, useState } from 'react';
import { VIBE_LAB_FORMATS } from '../data/agencyData';
import TransitArt from './TransitArt';

export default function VibeLab() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [fleetCounts, setFleetCounts] = useState(() =>
    VIBE_LAB_FORMATS.reduce((acc, fmt) => {
      acc[fmt.id] = fmt.defaultFleet;
      return acc;
    }, {})
  );

  const tabRefs = useRef([]);
  const baseId = useId();
  const sliderId = useId();

  const handleKeyDown = (e, index) => {
    const count = VIBE_LAB_FORMATS.length;
    let nextIndex = null;
    if (e.key === 'ArrowRight') nextIndex = (index + 1) % count;
    else if (e.key === 'ArrowLeft') nextIndex = (index - 1 + count) % count;
    else if (e.key === 'Home') nextIndex = 0;
    else if (e.key === 'End') nextIndex = count - 1;

    if (nextIndex !== null) {
      e.preventDefault();
      setActiveIndex(nextIndex);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  const formatNumber = (num) => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(2)}M+`;
    if (num >= 1000) return `${Math.round(num / 1000)}K+`;
    return String(num);
  };

  return (
    <section className="section section-dark" id="lab" aria-labelledby="lab-title">
      <div className="container">
        <div className="section-header reveal-item">
          <p className="eyebrow">Fleet Reach Planner</p>
          <h2 id="lab-title">Calculate your street visibility before you print.</h2>
          <p className="section-lead">
            Choose an advertising format and adjust your vehicle count to estimate daily and monthly street impressions.
          </p>
        </div>

        <div className="lab-shell reveal-item">
          <div className="lab-tabs" role="tablist" aria-label="Transit advertising formats">
            {VIBE_LAB_FORMATS.map((fmt, index) => {
              const selected = index === activeIndex;
              const tabId = `${baseId}-tab-${fmt.id}`;
              const panelId = `${baseId}-panel-${fmt.id}`;
              return (
                <button
                  key={fmt.id}
                  ref={(el) => {
                    tabRefs.current[index] = el;
                  }}
                  type="button"
                  role="tab"
                  id={tabId}
                  aria-selected={selected}
                  aria-controls={panelId}
                  tabIndex={selected ? 0 : -1}
                  className={`lab-tab${selected ? ' is-active' : ''}`}
                  onClick={() => setActiveIndex(index)}
                  onKeyDown={(e) => handleKeyDown(e, index)}
                >
                  {fmt.label}
                </button>
              );
            })}
          </div>

          <div className="lab-panels">
            {VIBE_LAB_FORMATS.map((fmt, index) => {
              const selected = index === activeIndex;
              const tabId = `${baseId}-tab-${fmt.id}`;
              const panelId = `${baseId}-panel-${fmt.id}`;
              const vehicles = fleetCounts[fmt.id] ?? fmt.defaultFleet;
              const dailyViews = vehicles * fmt.impressionsPerVehicle;
              const monthlyViews = dailyViews * 30;

              return (
                <div
                  key={fmt.id}
                  id={panelId}
                  role="tabpanel"
                  aria-labelledby={tabId}
                  className={`lab-panel${selected ? ' is-active' : ''}`}
                  hidden={!selected}
                >
                  <div className="lab-panel-copy">
                    <span className="lab-badge">{fmt.badge}</span>
                    <h3>{fmt.title}</h3>
                    <p>{fmt.description}</p>

                    <div className="fleet-slider-box">
                      <label htmlFor={`${sliderId}-${fmt.id}`}>
                        Fleet Size: <strong>{vehicles} Vehicles</strong>
                      </label>
                      <input
                        id={`${sliderId}-${fmt.id}`}
                        type="range"
                        min={fmt.minFleet}
                        max={fmt.maxFleet}
                        step={5}
                        value={vehicles}
                        onChange={(e) =>
                          setFleetCounts((prev) => ({
                            ...prev,
                            [fmt.id]: Number(e.target.value),
                          }))
                        }
                      />
                    </div>

                    <div className="lab-kpis">
                      <div>
                        <strong>{formatNumber(dailyViews)}</strong>
                        <span>Est. Daily Impressions</span>
                      </div>
                      <div>
                        <strong>{formatNumber(monthlyViews)}</strong>
                        <span>Est. Monthly Reach</span>
                      </div>
                    </div>
                    <p className="best-for">
                      <strong>Best for:</strong> {fmt.bestFor}
                    </p>
                  </div>
                  <div className="lab-visual" aria-hidden="true">
                    <TransitArt variant={fmt.visualType} label={fmt.label} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
