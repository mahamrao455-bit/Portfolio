import { useEffect, useRef } from 'react';

export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));

// 0 to 1: how far you have scrolled through a tall (pinned) section
export const prog = (el) => {
  const r = el.getBoundingClientRect();
  return clamp(-r.top / (r.height - innerHeight));
};

// Runs the callback once per animation frame while scrolling or resizing
export function useScroll(cb) {
  const ref = useRef(cb);
  ref.current = cb;
  useEffect(() => {
    let t = 0;
    const f = () => {
      if (!t) {
        t = 1;
        requestAnimationFrame(() => { t = 0; ref.current(); });
      }
    };
    addEventListener('scroll', f, { passive: true });
    addEventListener('resize', f);
    ref.current();
    return () => {
      removeEventListener('scroll', f);
      removeEventListener('resize', f);
    };
  }, []);
}
