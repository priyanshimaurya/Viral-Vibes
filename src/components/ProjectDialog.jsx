import { useCallback, useEffect, useId, useRef, useState } from 'react';

let supportsDisplayTransition;
function canTransitionDisplay() {
  if (supportsDisplayTransition !== undefined) return supportsDisplayTransition;
  if (!window.CSS?.supports?.('transition-behavior', 'allow-discrete') || !document.body) {
    return false;
  }
  const probe = document.createElement('div');
  probe.style.cssText = 'transition: display 1s allow-discrete !important; display: block;';
  document.body.appendChild(probe);
  getComputedStyle(probe).display;
  probe.style.display = 'none';
  supportsDisplayTransition = getComputedStyle(probe).display === 'block';
  probe.remove();
  return supportsDisplayTransition;
}

function supportsTopLayerExit() {
  return Boolean(window.CSS?.supports?.('overlay', 'auto') && canTransitionDisplay());
}

export default function ProjectDialog({ activeProject, onClose }) {
  const dialogRef = useRef(null);
  const titleId = useId();
  const pressedOutsideRef = useRef(false);
  const [activePhotoIndex, setActivePhotoIndex] = useState(0);

  useEffect(() => {
    setActivePhotoIndex(0);
  }, [activeProject]);

  const closeTopLayer = useCallback(async () => {
    const dialog = dialogRef.current;
    if (!dialog || !dialog.open) return;

    if (!supportsTopLayerExit()) {
      dialog.setAttribute('data-closing', '');
      const animations = dialog.getAnimations({ subtree: true });
      if (animations.length > 0) {
        await Promise.race([
          Promise.allSettled(animations.map((a) => a.finished)),
          new Promise((r) => setTimeout(r, 1200)),
        ]);
      }
      if (!dialog.hasAttribute('data-closing')) return;
      dialog.removeAttribute('data-closing');
    }

    dialog.close();
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (activeProject && !dialog.open) {
      dialog.removeAttribute('data-closing');
      dialog.showModal();
    } else if (!activeProject && dialog.open) {
      closeTopLayer();
    }
  }, [activeProject, closeTopLayer]);

  const handleCloseEvent = () => {
    const dialog = dialogRef.current;
    if (dialog) dialog.returnValue = '';
    onClose();
  };

  const handleCancelEvent = (e) => {
    e.preventDefault();
    closeTopLayer();
  };

  const isOutsideDialog = (e) => {
    const dialog = dialogRef.current;
    if (!dialog) return false;
    const r = dialog.getBoundingClientRect();
    return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
  };

  const handlePointerDown = (e) => {
    if ('closedBy' in HTMLDialogElement.prototype) return;
    pressedOutsideRef.current = isOutsideDialog(e);
  };

  const handlePointerUp = (e) => {
    if ('closedBy' in HTMLDialogElement.prototype) return;
    if (pressedOutsideRef.current && isOutsideDialog(e)) {
      closeTopLayer();
    }
  };

  const photoList = activeProject
    ? activeProject.photos?.length
      ? activeProject.photos
      : activeProject.image
      ? [activeProject.image]
      : []
    : [];
  const currentPhoto = photoList[activePhotoIndex] || activeProject?.image || '';

  const showPrevPhoto = useCallback(() => {
    if (photoList.length <= 1) return;
    setActivePhotoIndex((prev) => (prev - 1 + photoList.length) % photoList.length);
  }, [photoList.length]);

  const showNextPhoto = useCallback(() => {
    if (photoList.length <= 1) return;
    setActivePhotoIndex((prev) => (prev + 1) % photoList.length);
  }, [photoList.length]);

  const handleDialogKeyDown = (e) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      showPrevPhoto();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      showNextPhoto();
    }
  };

  return (
    <dialog
      ref={dialogRef}
      className="case-dialog"
      aria-labelledby={titleId}
      onClose={handleCloseEvent}
      onCancel={handleCancelEvent}
      onKeyDown={handleDialogKeyDown}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      {...{ closedby: 'any' }}
    >
      {activeProject && (
        <div className="dialog-shell">
          <div className="dialog-header">
            <div>
              <p className="dialog-kicker">
                {activeProject.mediaType || activeProject.category} • {activeProject.brand}
              </p>
              <h2 id={titleId}>{activeProject.title}</h2>
            </div>
            <button
              type="button"
              className="dialog-close"
              aria-label="Close project preview"
              onClick={closeTopLayer}
            >
              ✕
            </button>
          </div>

          {currentPhoto && (
            <div className="dialog-photo-frame">
              <img
                src={currentPhoto}
                alt={`${activeProject.title} photo ${activePhotoIndex + 1}`}
              />
              {photoList.length > 1 && (
                <>
                  <span className="dialog-photo-counter">
                    {activePhotoIndex + 1} / {photoList.length}
                  </span>
                  <button
                    type="button"
                    className="dialog-nav-btn dialog-nav-prev"
                    aria-label="Previous photo"
                    onClick={showPrevPhoto}
                  >
                    ‹
                  </button>
                  <button
                    type="button"
                    className="dialog-nav-btn dialog-nav-next"
                    aria-label="Next photo"
                    onClick={showNextPhoto}
                  >
                    ›
                  </button>
                </>
              )}
            </div>
          )}

          {photoList.length > 1 && (
            <div className="dialog-thumbs" role="group" aria-label="Campaign photos">
              {photoList.map((src, idx) => (
                <button
                  key={`${src}-${idx}`}
                  type="button"
                  className={`thumb-btn${idx === activePhotoIndex ? ' is-active' : ''}`}
                  aria-label={`View photo ${idx + 1}`}
                  aria-pressed={idx === activePhotoIndex}
                  onClick={() => setActivePhotoIndex(idx)}
                >
                  <img src={src} alt="" />
                </button>
              ))}
            </div>
          )}

          <div className="dialog-body">
            <p className="dialog-summary">{activeProject.summary}</p>
            <div className="dialog-metrics">
              <div className="dialog-metric">
                <strong>{activeProject.brand || activeProject.category}</strong>
                <span>Brand / Client</span>
              </div>
              <div className="dialog-metric">
                <strong>{activeProject.fleet}</strong>
                <span>No. of Media</span>
              </div>
              <div className="dialog-metric">
                <strong>{activeProject.city}</strong>
                <span>Areas Covered</span>
              </div>
            </div>
          </div>

          <div className="dialog-footer">
            <a href="#contact" className="btn btn-primary" onClick={closeTopLayer}>
              Book Similar Campaign
            </a>
            <button type="button" className="btn btn-ghost" onClick={closeTopLayer}>
              Close
            </button>
          </div>
        </div>
      )}
    </dialog>
  );
}
