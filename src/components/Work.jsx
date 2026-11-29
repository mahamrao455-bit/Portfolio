import { useEffect, useRef } from 'react';
import { PROJECTS, REDUCE } from '../data.js';
import { prog, useScroll } from '../hooks.js';
import { MOCK } from '../mockups.jsx';
import Chips from './Chips.jsx';

// Pinned section: vertical scrolling moves the projects sideways, with parallax
export default function Work() {
  const wk = useRef(), tr = useRef(), bar = useRef();

  useEffect(() => {
    const size = () => {
      wk.current.style.height = REDUCE ? '' : tr.current.scrollWidth - innerWidth + innerHeight + 'px';
    };
    size();
    addEventListener('resize', size);
    addEventListener('load', size);
    if (document.fonts) document.fonts.ready.then(size);
    return () => { removeEventListener('resize', size); removeEventListener('load', size); };
  }, []);

  useScroll(() => {
    if (REDUCE) return;
    const t = tr.current, p = prog(wk.current), max = t.scrollWidth - innerWidth;
    t.style.transform = `translateX(${-p * max}px)`;
    bar.current.style.setProperty('--hp', p);
    [...t.children].forEach((sc) => {
      const r = sc.getBoundingClientRect(), off = r.left + r.width / 2 - innerWidth / 2;
      sc.style.setProperty('--bx', off * 0.22 + 'px');
      sc.style.setProperty('--sx', off * -0.07 + 'px');
    });
  });

  return (
    <section id="work" ref={wk} aria-label="My work">
      <div className="hstick">
        <h2 className="wt">My work</h2>
        <div className="htrack" ref={tr}>
          {PROJECTS.map((p, i) => (
            <article className="sc" key={p.n}>
              <span className="big" aria-hidden="true">{p.n}</span>
              <svg className="scr" viewBox="0 0 240 150" role="img" aria-label={`Illustration of the ${p.n} interface`}>{MOCK[i]}</svg>
              <div className="info">
                <h3>{p.n}</h3>
                <p className="ty">{p.t}</p>
                <span className={'st' + (p.w ? ' wip' : '')}>{p.s}</span>
                <p className="d">{p.d}</p>
                <Chips list={p.k} />
                {p.url && <p><a className="btn" href={p.url} target="_blank" rel="noopener noreferrer">Open project</a></p>}
              </div>
            </article>
          ))}
        </div>
        <div className="hbar" ref={bar} aria-hidden="true"><i /></div>
      </div>
    </section>
  );
}
