import { useEffect, useRef, useState } from 'react';
import { GALLERY_CATEGORIES, INITIAL_PROJECTS } from '../data/agencyData';
import TransitArt from './TransitArt';

function getCardSpanClass(index, total) {
  const classes = [];

  // Desktop (4 columns: >= 1400px)
  const rem4 = total % 4;
  if (rem4 === 1) {
    if (index === total - 1) classes.push('fill-span-4');
  } else if (rem4 === 2) {
    if (index >= total - 2) classes.push('fill-span-2');
  } else if (rem4 === 3) {
    if (index === total - 1) classes.push('fill-span-2');
  }

  // Mid screens (3 columns: 1040px - 1399px)
  const rem3 = total % 3;
  if (rem3 === 1) {
    if (index === total - 1) classes.push('fill-span-3-mid');
  } else if (rem3 === 2) {
    if (index === total - 1) classes.push('fill-span-2-mid');
  }

  // Tablet screens (2 columns: 680px - 1039px)
  const rem2 = total % 2;
  if (rem2 === 1) {
    if (index === total - 1) classes.push('fill-span-2-tab');
  }

  return classes.join(' ');
}

export default function ProjectGallery({ onSelectProject }) {
  const [activeCategory, setActiveCategory] = useState('All Work');
  const [hasFiltered, setHasFiltered] = useState(false);
  const [visibleCount, setVisibleCount] = useState(16);
  const [loadingMore, setLoadingMore] = useState(false);
  const loadMoreRef = useRef(null);

  const visibleProjects =
    activeCategory === 'All Work'
      ? INITIAL_PROJECTS
      : INITIAL_PROJECTS.filter((p) => p.category === activeCategory);

  const isPaged = activeCategory === 'All Work' && visibleCount < visibleProjects.length;
  const displayedProjects = isPaged
    ? visibleProjects.slice(0, visibleCount)
    : visibleProjects;

  useEffect(() => {
    if (!isPaged) return undefined;
    const sentinel = loadMoreRef.current;
    if (!sentinel) return undefined;

    let timerId;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setLoadingMore(true);
          observer.disconnect();
          timerId = setTimeout(() => {
            setVisibleCount((prev) => Math.min(prev + 4, visibleProjects.length));
            setLoadingMore(false);
          }, 260);
        }
      },
      { rootMargin: '0px 0px 40px 0px', threshold: 0.01 }
    );

    observer.observe(sentinel);
    return () => {
      observer.disconnect();
      if (timerId) clearTimeout(timerId);
    };
  }, [isPaged, visibleCount, visibleProjects.length]);

  return (
    <section className="section" id="projects" aria-labelledby="projects-title">
      <div className="container">
        <div className="gallery-top reveal-item">
          <div className="section-header" style={{ marginBottom: 0 }}>
            <p className="eyebrow">Executed Campaigns &amp; Live Photos</p>
            <h2 id="projects-title">Our Hood, Sticker &amp; OOH Projects Across India.</h2>
            <p className="section-lead">
              Click any campaign card to view all real street photos, vehicle counts, and locations across India.
            </p>
          </div>
        </div>

        <div className="gallery-filters reveal-item" role="group" aria-label="Filter projects by work type">
          {GALLERY_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              className={`filter-chip${activeCategory === cat ? ' is-active' : ''}`}
              aria-pressed={activeCategory === cat}
              onClick={() => {
                setHasFiltered(true);
                setActiveCategory(cat);
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="work-grid">
          {displayedProjects.map((project, index) => {
            const spanClass = getCardSpanClass(index, displayedProjects.length);
            return (
              <article
                className={`case-card ${spanClass} ${hasFiltered ? 'card-anim-enter' : 'reveal-item'}`}
                data-stagger={index % 4}
                key={`${activeCategory}-${project.id}`}
                style={{ '--stagger': index % 4 }}
              >
                <div className="case-thumb">
                  <button
                    type="button"
                    className="thumb-trigger"
                    aria-label={`Inspect photos for ${project.title}`}
                    onClick={() => onSelectProject(project)}
                  >
                    {project.image ? (
                      <img src={project.image} alt={project.title} loading="lazy" />
                    ) : (
                      <TransitArt variant="hood" label={project.category} />
                    )}
                    <div className="thumb-hover-overlay" aria-hidden="true">
                      <span>Inspect Photos →</span>
                    </div>
                  </button>
                  <span className="case-badge">{project.fleet}</span>
                  {project.photos?.length > 1 && (
                    <span className="photo-count-badge">{project.photos.length} Photos</span>
                  )}
                </div>
                <div className="case-body">
                  <p className="case-meta">
                    {project.category} • {project.city}
                  </p>
                  <h3>{project.title}</h3>
                  <p>{project.summary}</p>
                  <button
                    type="button"
                    className="btn-link"
                    onClick={() => onSelectProject(project)}
                  >
                    View All Photos &amp; Details →
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {isPaged && (
          <div ref={loadMoreRef} className="gallery-scroll-loader" aria-live="polite">
            <span className="slot-spinner" aria-hidden="true" />
            <span>
              {loadingMore
                ? 'Loading more executed campaigns...'
                : `Showing ${displayedProjects.length} of ${visibleProjects.length} campaigns — scroll for more`}
            </span>
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={() => setVisibleCount(visibleProjects.length)}
            >
              Show All ({visibleProjects.length})
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
