import { useEffect, useId, useRef, useState } from 'react';
import { COMPANY_INFO } from '../data/agencyData';

const FOCUS_OPTIONS = [
  { value: 'auto-hood', label: 'Auto Rickshaw Hood' },
  { value: 'vinyl-stickers', label: 'Auto Vinyl Stickers' },
  { value: 'ooh-wall', label: 'OOH / Wall Painting / Bus' },
  { value: 'atl-btl-digital', label: 'ATL • BTL • Digital 360°' },
];

export default function CampaignForm() {
  const baseId = useId();
  const titleId = `${baseId}-contact-title`;
  const nameId = `${baseId}-name`;
  const nameErrId = `${baseId}-name-err`;
  const phoneId = `${baseId}-phone`;
  const phoneHintId = `${baseId}-phone-hint`;
  const phoneErrId = `${baseId}-phone-err`;
  const emailId = `${baseId}-email`;
  const emailErrId = `${baseId}-email-err`;
  const cityId = `${baseId}-city`;
  const cityErrId = `${baseId}-city-err`;
  const fleetId = `${baseId}-fleet`;
  const briefId = `${baseId}-brief`;
  const briefErrId = `${baseId}-brief-err`;

  const formRef = useRef(null);
  const dirtyStateRef = useRef(new WeakMap());
  const flaggedRef = useRef(new WeakSet());
  const announcedRef = useRef(new WeakSet());
  const announceTimerRef = useRef(null);
  const announcedFieldRef = useRef(null);

  const [announceText, setAnnounceText] = useState('');
  const [statusMessage, setStatusMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [copiedKey, setCopiedKey] = useState('');

  const handleCopy = async (key, text) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(''), 1800);
    } catch {
      // Clipboard unavailable in restricted contexts
    }
  };

  const supportsUserInvalid =
    typeof CSS !== 'undefined' && CSS.supports('selector(:user-invalid)');

  const linkError = (el, shown) => {
    const errorId = el.dataset.error;
    if (!errorId) return;
    const ids = (el.getAttribute('aria-describedby') || '')
      .split(/\s+/)
      .filter((id) => id && id !== errorId);
    if (shown) ids.push(errorId);
    if (ids.length) el.setAttribute('aria-describedby', ids.join(' '));
    else el.removeAttribute('aria-describedby');
  };

  const spokenText = (node) => {
    const copy = node.cloneNode(true);
    copy.querySelectorAll('[aria-hidden="true"]').forEach((n) => n.remove());
    copy
      .querySelectorAll('[role="img"][aria-label]')
      .forEach((n) => n.replaceWith(`${n.getAttribute('aria-label')}: `));
    return copy.textContent.replace(/\s+/g, ' ').trim();
  };

  const announceError = (el) => {
    const errorEl = document.getElementById(el.dataset.error);
    if (!errorEl) return;
    const label = el.labels?.[0] ? `${spokenText(el.labels[0])}: ` : '';
    clearTimeout(announceTimerRef.current);
    setAnnounceText('');
    announcedFieldRef.current = el;
    announceTimerRef.current = setTimeout(() => {
      setAnnounceText(label + spokenText(errorEl));
    }, 500);
  };

  const isFieldUserInvalid = (el) =>
    (supportsUserInvalid && el.matches(':user-invalid')) ||
    el.classList.contains('user-invalid-fallback');

  const syncAria = (el, announce = false) => {
    if (!el?.matches?.('input, select, textarea')) return;
    const invalid = isFieldUserInvalid(el);
    if (invalid) {
      if (announce && !announcedRef.current.has(el)) {
        announceError(el);
        announcedRef.current.add(el);
      }
      el.setAttribute('aria-invalid', 'true');
      linkError(el, true);
      flaggedRef.current.add(el);
    } else if (flaggedRef.current.has(el) || el.getAttribute('aria-invalid') !== 'true') {
      el.setAttribute('aria-invalid', 'false');
      linkError(el, false);
      flaggedRef.current.delete(el);
      announcedRef.current.delete(el);
      if (announcedFieldRef.current === el) {
        clearTimeout(announceTimerRef.current);
        setAnnounceText('');
      }
    }
  };

  useEffect(() => {
    const form = formRef.current;
    if (!form) return undefined;
    form.querySelectorAll('input, select, textarea').forEach((el) => syncAria(el));
    return () => clearTimeout(announceTimerRef.current);
  });

  const handleFieldBlur = (e) => {
    const input = e.target;
    if (!supportsUserInvalid && input.checkValidity) {
      const state = dirtyStateRef.current.get(input) || {
        hasInteracted: false,
        hasBlurred: false,
      };
      state.hasBlurred = true;
      dirtyStateRef.current.set(input, state);
      if (state.hasInteracted) {
        const isValid = input.validity.valid;
        input.classList.toggle('user-invalid-fallback', !isValid);
        input.classList.toggle('user-valid-fallback', isValid);
      }
    }
    syncAria(input, true);
  };

  const handleFieldInput = (e) => {
    const input = e.target;
    if (input.classList?.contains('user-invalid-fallback') && input.validity?.valid) {
      input.classList.remove('user-invalid-fallback');
    }
    if (!supportsUserInvalid && input.checkValidity) {
      const state = dirtyStateRef.current.get(input) || {
        hasInteracted: false,
        hasBlurred: false,
      };
      state.hasInteracted = true;
      dirtyStateRef.current.set(input, state);
      if (state.hasBlurred) {
        const isValid = input.validity.valid;
        input.classList.toggle('user-invalid-fallback', !isValid);
        input.classList.toggle('user-valid-fallback', isValid);
      }
    }
    if (input.hasAttribute('aria-invalid')) syncAria(input);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const form = formRef.current;
    if (!form) return;

    setStatusMessage('');
    const fields = [...form.querySelectorAll('input, select, textarea')];
    let firstInvalid = null;

    fields.forEach((field) => {
      if (!field.checkValidity()) {
        if (!firstInvalid) firstInvalid = field;
        field.classList.add('user-invalid-fallback');
        field.classList.remove('user-valid-fallback');
        announcedRef.current.add(field);
        syncAria(field);
      }
    });

    if (firstInvalid) {
      firstInvalid.focus();
      return;
    }

    const cityVal = document.getElementById(cityId)?.value?.trim() || 'your city';

    setSubmitting(true);
    setStatusMessage(
      `Thank you! Viral Vibes (${COMPANY_INFO.email}) has received your inquiry for ${cityVal} and will connect with you on ${COMPANY_INFO.phone}.`
    );

    form.reset();
    fields.forEach((field) => {
      dirtyStateRef.current.delete(field);
      field.classList.remove('user-invalid-fallback', 'user-valid-fallback');
      syncAria(field);
    });

    setTimeout(() => {
      setSubmitting(false);
    }, 3500);
  };

  return (
    <section className="section section-dark contact-section" id="contact" aria-labelledby={titleId}>
      <div className="container">
        <div className="contact-grid">
          <div className="contact-hub reveal-item reveal-left">
            <div className="contact-intro-clean">
              <p className="eyebrow">Mumbai, India • Pan-India Presence</p>
              <h2 id={titleId}>
                Let&apos;s Make Your <span className="brand-accent">Brand Go Viral</span>
              </h2>
              <p className="section-lead">
                Partner with Viral Vibes for end-to-end advertising solutions that drive real results — from Mumbai streets to national screens.
              </p>
            </div>

            <div className="contact-tiles">
              <div className="contact-tile">
                <span className="tile-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="22" height="22" fill="none">
                    <rect x="3" y="5" width="18" height="14" rx="2.5" stroke="currentColor" strokeWidth="2" />
                    <path d="M4 7l8 6 8-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <div className="tile-info">
                  <span className="direct-label">Email Us</span>
                  <a href={`mailto:${COMPANY_INFO.email}`}>{COMPANY_INFO.email}</a>
                </div>
                <button
                  type="button"
                  className="copy-chip"
                  onClick={() => handleCopy('email', COMPANY_INFO.email)}
                >
                  {copiedKey === 'email' ? 'Copied ✓' : 'Copy'}
                </button>
              </div>

              <div className="contact-tile">
                <span className="tile-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="22" height="22" fill="none">
                    <path
                      d="M6.5 4h3l1.5 4-2 1.5a11 11 0 0 0 5.5 5.5L16 13l4 1.5v3a2 2 0 0 1-2.2 2A15.5 15.5 0 0 1 4.5 6.2 2 2 0 0 1 6.5 4Z"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                <div className="tile-info">
                  <span className="direct-label">Call / WhatsApp</span>
                  <a href={COMPANY_INFO.phoneHref}>{COMPANY_INFO.phone}</a>
                </div>
                <button
                  type="button"
                  className="copy-chip"
                  onClick={() => handleCopy('phone', COMPANY_INFO.phone)}
                >
                  {copiedKey === 'phone' ? 'Copied ✓' : 'Copy'}
                </button>
              </div>

              <div className="contact-tile">
                <span className="tile-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="22" height="22" fill="none">
                    <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2" />
                    <path d="M3.5 12h17M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" stroke="currentColor" strokeWidth="1.8" />
                  </svg>
                </span>
                <div className="tile-info">
                  <span className="direct-label">Office &amp; Web</span>
                  <span>{COMPANY_INFO.headquarters} • {COMPANY_INFO.website}</span>
                </div>
              </div>
            </div>

            <div className="contact-guarantees">
              <div className="guarantee-item">
                <strong>Free Auto Mockup</strong>
                <span>See your brand on an auto hood before printing</span>
              </div>
              <div className="guarantee-item">
                <strong>24-Hr Quote</strong>
                <span>City-wise fleet pricing &amp; route plan</span>
              </div>
              <div className="guarantee-item">
                <strong>100% Photo Proof</strong>
                <span>GPS &amp; number-plate verified execution</span>
              </div>
            </div>

            <div className="contact-quick-actions">
              <a
                href={COMPANY_INFO.whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="btn btn-primary btn-lg"
              >
                Chat on WhatsApp →
              </a>
              <a href={COMPANY_INFO.phoneHref} className="btn btn-ghost btn-lg">
                Call {COMPANY_INFO.phone}
              </a>
            </div>
          </div>

          <form
            ref={formRef}
            className="campaign-form reveal-item reveal-right"
            action="#contact"
            method="POST"
            aria-labelledby={titleId}
            noValidate
            onSubmit={handleSubmit}
            onBlurCapture={handleFieldBlur}
            onInput={handleFieldInput}
            onChangeCapture={(e) => syncAria(e.target, true)}
          >
            <div className="form-card-header">
              <span className="form-kicker">INSTANT CAMPAIGN BRIEF</span>
              <h3>Get Your Custom Plan &amp; Rate Card</h3>
            </div>
          <div className="form-row">
            <div className="field">
              <label htmlFor={nameId}>
                Full name <span className="req" aria-hidden="true">*</span>
              </label>
              <input
                type="text"
                id={nameId}
                name="fullName"
                autoComplete="name"
                required
                minLength={2}
                data-error={nameErrId}
              />
              <div id={nameErrId} className="error-msg">
                <span role="img" aria-label="Error">
                  !
                </span>{' '}
                Please enter your full name (at least 2 characters).
              </div>
            </div>

            <div className="field">
              <label htmlFor={phoneId}>
                Phone / WhatsApp number <span className="req" aria-hidden="true">*</span>
              </label>
              <span id={phoneHintId} className="hint">
                10-digit mobile number
              </span>
              <input
                type="tel"
                id={phoneId}
                name="phone"
                autoComplete="tel"
                inputMode="tel"
                required
                pattern="[\d\s+\-()]{10,16}"
                aria-describedby={phoneHintId}
                data-error={phoneErrId}
              />
              <div id={phoneErrId} className="error-msg">
                <span role="img" aria-label="Error">
                  !
                </span>{' '}
                Please enter a valid 10-digit phone or WhatsApp number.
              </div>
            </div>
          </div>

          <div className="form-row">
            <div className="field">
              <label htmlFor={emailId}>
                Email address <span className="req" aria-hidden="true">*</span>
              </label>
              <input
                type="email"
                id={emailId}
                name="email"
                autoComplete="email"
                autoCorrect="off"
                autoCapitalize="none"
                spellCheck={false}
                required
                data-error={emailErrId}
              />
              <div id={emailErrId} className="error-msg">
                <span role="img" aria-label="Error">
                  !
                </span>{' '}
                Enter a valid email address such as you@company.com.
              </div>
            </div>

            <div className="field">
              <label htmlFor={cityId}>
                Target city / state <span className="req" aria-hidden="true">*</span>
              </label>
              <input
                type="text"
                id={cityId}
                name="city"
                placeholder="e.g., Mumbai, Delhi, Pan India"
                required
                data-error={cityErrId}
              />
              <div id={cityErrId} className="error-msg">
                <span role="img" aria-label="Error">
                  !
                </span>{' '}
                Please enter your target city or state.
              </div>
            </div>
          </div>

          <div className="field">
            <label htmlFor={fleetId}>Estimated campaign scale</label>
            <select id={fleetId} name="fleet" defaultValue="100-500">
              <option value="50-100">50 – 100 Rickshaws / Local Launch</option>
              <option value="100-500">100 – 500 Rickshaws / City Dominance</option>
              <option value="500-2000">500 – 2,000+ Rickshaws / Multi-State</option>
              <option value="360-campaign">360° ATL + BTL + OOH + Digital</option>
            </select>
          </div>

          <fieldset className="field-group">
            <legend>Select service required</legend>
            <div className="radio-pills">
              {FOCUS_OPTIONS.map((opt, idx) => (
                <label className="pill-choice" key={opt.value}>
                  <input
                    type="radio"
                    name="focus"
                    value={opt.value}
                    defaultChecked={idx === 0}
                  />
                  <span>{opt.label}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <div className="field">
            <label htmlFor={briefId}>
              Brand &amp; campaign requirements <span className="req" aria-hidden="true">*</span>
            </label>
            <textarea
              id={briefId}
              name="brief"
              rows={2}
              required
              minLength={10}
              data-error={briefErrId}
              placeholder="Share your brand name, target areas, and campaign goals..."
            />
            <div id={briefErrId} className="error-msg">
              <span role="img" aria-label="Error">
                !
              </span>{' '}
              Tell us briefly about your brand and campaign goal (10+ characters).
            </div>
          </div>

          <button
            type="submit"
            className="btn btn-primary btn-lg btn-submit"
            disabled={submitting}
          >
            {submitting ? 'Inquiry Sent — Talk Soon!' : 'Send Campaign Inquiry'}
          </button>

          <div className="form-status" role="status" aria-live="polite">
            {statusMessage}
          </div>
          <div className="visually-hidden" aria-live="polite">
            {announceText}
          </div>
        </form>
        </div>
      </div>
    </section>
  );
}
