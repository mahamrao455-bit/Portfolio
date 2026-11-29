import { useEffect, useRef } from 'react';
import { REDUCE } from '../data.js';
import { useScroll } from '../hooks.js';

// Where the orb sits for each section: x, y (fractions of the screen), scale, opacity
const ST = [
  { x: 0.5, y: 0.5, s: 1, o: 0.55 },   // hero
  { x: 0.2, y: 0.5, s: 0.8, o: 0.5 },  // about
  { x: 0.86, y: 0.2, s: 0.45, o: 0.35 }, // what I do
  { x: 0.93, y: 0.5, s: 0.5, o: 0.3 }, // experience
  { x: 0.5, y: 0.5, s: 1.1, o: 0 },    // work
  { x: 0.5, y: 0.5, s: 1, o: 0 },      // techstack
  { x: 0.5, y: 0.4, s: 1.3, o: 0.22 }, // contact
];
const STN = ST.slice(); // phone positions
STN[1] = { x: 0.5, y: 0.78, s: 0.6, o: 0.28 };
STN[2] = { x: 0.82, y: 0.1, s: 0.35, o: 0.3 };
STN[3] = { x: 0.9, y: 0.5, s: 0.35, o: 0.25 };
const IDS = ['hero', 'about', 'doit', 'exp', 'work', 'tech', 'contact'];

export default function Orb() {
  const el = useRef();
  const tg = useRef(ST[0]);
  const cur = useRef({ ...ST[0] });

  useScroll(() => {
    const mid = innerHeight / 2;
    let k = 0;
    IDS.forEach((id, i) => {
      const e = document.getElementById(id);
      if (!e) return;
      const r = e.getBoundingClientRect();
      if (r.top <= mid && r.bottom > mid) k = i;
    });
    tg.current = (innerWidth < 760 ? STN : ST)[k];
  });

  useEffect(() => {
    let id;
    const f = () => {
      const c = cur.current, t = tg.current, o = el.current;
      for (const k in c) c[k] += (t[k] - c[k]) * (REDUCE ? 1 : 0.07);
      const ow = o.offsetWidth;
      o.style.opacity = c.o;
      o.style.transform = `translate(${c.x * innerWidth - ow / 2}px,${c.y * innerHeight - ow / 2}px) scale(${c.s})`;
      id = requestAnimationFrame(f);
    };
    f();
    return () => cancelAnimationFrame(id);
  }, []);

  return <div className="orb" ref={el} aria-hidden="true"><i /></div>;
}
