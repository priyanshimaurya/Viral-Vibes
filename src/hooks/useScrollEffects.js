import { useEffect, useState } from 'react';

export function usePrefersNoMotion() {
  const [noMotion, setNoMotion] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: no-preference)').matches
      : true
  );

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: no-preference)');
    const onChange = () => setNoMotion(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return noMotion;
}

export function useScrollProgressFallback(progressRef, noMotion) {
  useEffect(() => {
    const el = progressRef.current;
    if (!el || !noMotion || CSS.supports('animation-timeline', 'scroll()')) {
      return undefined;
    }

    const updateProgress = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
      el.style.transform = `scaleX(${ratio})`;
    };

    window.addEventListener('scroll', updateProgress, { passive: true });
    updateProgress();
    return () => window.removeEventListener('scroll', updateProgress);
  }, [progressRef, noMotion]);
}

export function useHeaderCompactFallback() {
  const [isCompact, setIsCompact] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsCompact(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return isCompact;
}

export function useScrollRevealFallback(noMotion) {
  useEffect(() => {
    const supportsView = CSS.supports('(animation-timeline: view()) and (animation-range: entry)');
    if (supportsView || !noMotion) {
      document.documentElement.classList.remove('js-reveal-ready');
      return undefined;
    }

    document.documentElement.classList.add('js-reveal-ready');

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.06, rootMargin: '0px 0px -24px 0px' }
    );

    const observeItems = () => {
      document.querySelectorAll('.reveal-item:not(.is-revealed)').forEach((item) => {
        observer.observe(item);
      });
    };

    observeItems();

    const mutation = new MutationObserver(() => observeItems());
    mutation.observe(document.body, { childList: true, subtree: true });

    return () => {
      mutation.disconnect();
      observer.disconnect();
      document.documentElement.classList.remove('js-reveal-ready');
    };
  }, [noMotion]);
}
