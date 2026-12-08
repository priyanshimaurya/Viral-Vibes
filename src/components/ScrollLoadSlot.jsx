import { Suspense, useEffect, useRef } from 'react';

function SectionSkeleton({ sectionId, label, cards = 3, keepId = true }) {
  return (
    <div
      id={keepId ? sectionId : undefined}
      className="section scroll-slot-placeholder deferred-section"
      aria-busy="true"
      aria-label={`Loading ${label}`}
    >
      <div className="container">
        <div className="slot-loader-bar">
          <span className="slot-spinner" aria-hidden="true" />
          <span>Loading {label}...</span>
        </div>
        <div className="slot-skeleton-head">
          <span className="skel-line skel-eyebrow" />
          <span className="skel-line skel-title" />
          <span className="skel-line skel-sub" />
        </div>
        <div className="slot-skeleton-grid">
          {Array.from({ length: cards }, (_, idx) => (
            <div className="slot-skeleton-card" key={idx}>
              <span className="skel-line skel-chip" />
              <span className="skel-line skel-card-title" />
              <span className="skel-line skel-card-body" />
              <span className="skel-line skel-card-body short" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function ScrollLoadSlot({
  sectionId,
  label,
  isLoaded,
  onEnter,
  cards = 3,
  children,
}) {
  const triggerRef = useRef(null);

  useEffect(() => {
    if (isLoaded) return undefined;
    const node = triggerRef.current;
    if (!node) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          onEnter(sectionId);
          observer.disconnect();
        }
      },
      { rootMargin: '0px 0px -24px 0px', threshold: 0.01 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [isLoaded, sectionId, onEnter]);

  if (!isLoaded) {
    return (
      <div ref={triggerRef} className="scroll-slot-trigger">
        <SectionSkeleton sectionId={sectionId} label={label} cards={cards} keepId />
      </div>
    );
  }

  return (
    <div className="scroll-slot-content deferred-section">
      <Suspense
        fallback={<SectionSkeleton sectionId={sectionId} label={label} cards={cards} keepId={false} />}
      >
        {children}
      </Suspense>
    </div>
  );
}
