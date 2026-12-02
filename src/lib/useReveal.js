// Adds the "is-visible" class to [data-reveal] elements as they scroll into view.
import { useEffect } from 'react';

export function useReveal(key) {
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return undefined;
    document.documentElement.classList.add('js-reveal');
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('is-visible');
            io.unobserve(e.target);
          }
        }),
      { rootMargin: '0px 0px -8% 0px' },
    );
    // Pages load lazily, so look again shortly after the route changes
    const scan = () => document.querySelectorAll('[data-reveal]:not(.is-visible)').forEach((el) => io.observe(el));
    scan();
    const t1 = setTimeout(scan, 300);
    const t2 = setTimeout(scan, 1200);
    const mo = new MutationObserver(scan);
    mo.observe(document.getElementById('main') || document.body, { childList: true, subtree: true });
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      mo.disconnect();
      io.disconnect();
    };
  }, [key]);
}
