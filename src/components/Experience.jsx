import { useRef } from 'react';
import { EXP, REDUCE } from '../data.js';
import { clamp, useScroll } from '../hooks.js';

export default function Experience() {
  const tl = useRef();
  const yr = useRef();

  // Rows slide in, the line fills and the number counts up while you scroll
  useScroll(() => {
    const vh = innerHeight, t = tl.current, tr = t.getBoundingClientRect();
    t.style.setProperty('--p', REDUCE ? 1 : clamp((vh * 0.65 - tr.top) / tr.height));
    [...t.children].forEach((r) => {
      const top = r.getBoundingClientRect().top;
      const pr = REDUCE ? 1 : clamp((vh * 0.88 - top) / (vh * 0.28));
      const l = r.children[0], b = r.children[1], s = innerWidth < 760 ? 30 : 80;
      l.style.opacity = b.style.opacity = pr;
      l.style.transform = `translateX(${-(1 - pr) * s}px)`;
      b.style.transform = `translateX(${(1 - pr) * s}px)`;
      r.style.setProperty('--d', pr);
    });
    yr.current.textContent = REDUCE ? 3 : Math.round(clamp((vh * 0.85 - yr.current.getBoundingClientRect().top) / (vh * 0.4)) * 3);
  });

  return (
    <section className="s exp" id="exp">
      <div className="wrap">
        <h2>My career and experience</h2>
        <p className="years"><span ref={yr}>0</span> years</p>
        <p className="yl">as a self-employed full stack developer on Freelancer.com</p>
        <div className="tl2" ref={tl}>
          {EXP.map((e) => (
            <div className={'row' + (e.now ? ' now' : '')} key={e.t + e.p}>
              <div className="l"><h3>{e.t}</h3><p>{e.p}</p></div>
              <div className="lb">{e.l}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
