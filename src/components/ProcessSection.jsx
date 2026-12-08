import { useEffect, useState } from 'react';
import { PROCESS_STEPS } from '../data/agencyData';

const STEP_EXTRAS = [
  {
    timeline: 'DAY 1',
    deliverables: ['Brand & Goal Audit', 'Target Cities & Pin Codes', 'Budget & Fleet Estimate'],
  },
  {
    timeline: 'DAYS 2',
    deliverables: ['ATL + BTL + OOH Mix', 'High-Footfall Route Plan', 'Transparent Rate Card'],
  },
  {
    timeline: 'DAYS 3-4',
    deliverables: ['Regional & English Copy', 'Mockup on Auto / OOH', 'Print-Ready Artwork'],
  },
  {
    timeline: 'DAYS 4-10',
    deliverables: ['Weatherproof Flex & Vinyl', 'Pan-India Fleet Pasting', 'GPS & Plate Photo Proof'],
  },
  {
    timeline: 'LIVE 24/7',
    deliverables: ['Active Fleet Monitoring', 'Reach & Impact Report', 'Next-Phase Scaling'],
  },
];

function StepIcon({ num }) {
  if (num === '1') {
    return (
      <svg viewBox="0 0 28 28" width="22" height="22" fill="none" aria-hidden="true">
        <path
          d="M5 7.5A3.5 3.5 0 0 1 8.5 4h11A3.5 3.5 0 0 1 23 7.5v8A3.5 3.5 0 0 1 19.5 19H11l-5 4.5V19H8.5A3.5 3.5 0 0 1 5 15.5v-8Z"
          stroke="currentColor"
          strokeWidth="2.1"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  if (num === '2') {
    return (
      <svg viewBox="0 0 28 28" width="22" height="22" fill="none" aria-hidden="true">
        <rect x="5" y="13" width="4" height="10" rx="1" fill="currentColor" />
        <rect x="12" y="8" width="4" height="15" rx="1" fill="currentColor" />
        <rect x="19" y="4" width="4" height="19" rx="1" fill="currentColor" />
      </svg>
    );
  }
  if (num === '3') {
    return (
      <svg viewBox="0 0 28 28" width="22" height="22" fill="none" aria-hidden="true">
        <path
          d="M14 4a10 10 0 1 0 0 20h1.5a2.5 2.5 0 0 0 2.5-2.5c0-.6-.2-1.2-.6-1.6-.4-.4-.6-1-.6-1.6A2.3 2.3 0 0 1 19.1 16H21a3 3 0 0 0 3-3A9.5 9.5 0 0 0 14 4Z"
          stroke="currentColor"
          strokeWidth="2.1"
        />
        <circle cx="9.5" cy="11.5" r="1.4" fill="currentColor" />
        <circle cx="14" cy="9" r="1.4" fill="currentColor" />
        <circle cx="18.5" cy="11.5" r="1.4" fill="currentColor" />
      </svg>
    );
  }
  if (num === '4') {
    return (
      <svg viewBox="0 0 28 28" width="22" height="22" fill="none" aria-hidden="true">
        <path
          d="M16.5 4.5c3.5 0 6.5 3 6.5 6.5-2.2 4.5-6.5 8.5-11 10.5L6.5 16c2-4.5 6-8.8 10-11.5Z"
          stroke="currentColor"
          strokeWidth="2.1"
          strokeLinejoin="round"
        />
        <circle cx="16" cy="11.5" r="1.8" fill="currentColor" />
        <path d="M7 20l-2 3.5L8.5 21" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 28 28" width="22" height="22" fill="none" aria-hidden="true">
      <path d="M4 21l6.5-6.5 4.5 4 8.5-10" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M18.5 8.5h5v5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function ProcessSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [autoTour, setAutoTour] = useState(false);

  useEffect(() => {
    if (!autoTour) return undefined;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % PROCESS_STEPS.length);
    }, 2800);
    return () => clearInterval(timer);
  }, [autoTour]);

  const activeStep = PROCESS_STEPS[activeIndex];
  const activeExtra = STEP_EXTRAS[activeIndex];
  const progressPercent = (activeIndex / (PROCESS_STEPS.length - 1)) * 100;

  return (
    <section className="section" id="process" aria-labelledby="process-title">
      <div className="container">
        <div className="process-header-row reveal-item">
          <div className="section-header" style={{ marginBottom: 0 }}>
            <p className="eyebrow">Our Process</p>
            <h2 id="process-title">A seamless journey from strategy to execution.</h2>
            <p className="section-lead">
              Delivering offline &amp; online campaigns that cut through the noise — explore each stage of your launch.
            </p>
          </div>

          <div className="process-controls">
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={() => {
                setAutoTour(false);
                setActiveIndex((prev) => (prev - 1 + PROCESS_STEPS.length) % PROCESS_STEPS.length);
              }}
            >
              ‹ Prev
            </button>
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={() => {
                setAutoTour(false);
                setActiveIndex((prev) => (prev + 1) % PROCESS_STEPS.length);
              }}
            >
              Next ›
            </button>
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={() => setAutoTour((prev) => !prev)}
            >
              {autoTour ? 'Pause Tour' : 'Auto-Play Steps'}
            </button>
          </div>
        </div>

        {/* Connected 5-Stage Pipeline Track */}
        <div className="process-pipeline">
          <div className="pipeline-track" aria-hidden="true">
            <div className="pipeline-fill" style={{ width: `${progressPercent}%` }} />
          </div>

          <ol className="process-grid process-five">
            {PROCESS_STEPS.map((step, index) => {
              const isActive = index === activeIndex;
              const isDone = index <= activeIndex;
              return (
                <li
                  key={step.num}
                  className="process-item-wrap reveal-item"
                  data-stagger={index}
                  style={{ '--stagger': index }}
                >
                  <button
                    type="button"
                    className={`process-step${isActive ? ' is-active' : ''}${isDone ? ' is-done' : ''}`}
                    aria-pressed={isActive}
                    onMouseEnter={() => {
                      setAutoTour(false);
                      setActiveIndex(index);
                    }}
                    onClick={() => {
                      setAutoTour(false);
                      setActiveIndex(index);
                    }}
                  >
                    <div className="step-head">
                      <span className="step-num">{step.num}</span>
                      <span className="step-icon-pill">
                        <StepIcon num={step.num} />
                      </span>
                    </div>
                    <span className="step-time">{STEP_EXTRAS[index].timeline}</span>
                    <h3>{step.title}</h3>
                    <p>{step.description}</p>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>

        {/* Animated Stage Deliverable Drawer */}
        <div className="process-detail-panel reveal-item" key={activeStep.num}>
          <div className="process-detail-left">
            <span className="detail-kicker">
              STAGE 0{activeStep.num} • {activeExtra.timeline}
            </span>
            <h3>{activeStep.title}</h3>
            <p>{activeStep.description}</p>
          </div>

          <div className="process-deliverables">
            <span className="deliverable-label">What We Deliver</span>
            <ul>
              {activeExtra.deliverables.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <a href="#contact" className="btn btn-primary">
            Start Stage 01: Send Brief →
          </a>
        </div>
      </div>
    </section>
  );
}
