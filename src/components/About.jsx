import { Fragment, useRef, useState } from 'react';
import { ABOUT, REDUCE } from '../data.js';
import { clamp, prog, useScroll } from '../hooks.js';

// Pinned section: the words light up one by one as you scroll
const words = ABOUT.split(' ');

export default function About() {
  const ref = useRef();
  const [n, setN] = useState(REDUCE ? words.length : 0);
  useScroll(() => {
    if (!REDUCE) setN(Math.round(clamp(prog(ref.current) * 1.25) * words.length));
  });
  return (
    <section className="ab" id="about" ref={ref} aria-label="About">
      <div className="abst">
        <p className="abp">
          {words.map((w, i) => (
            <Fragment key={i}>
              {i > 0 && ' '}
              <span className={'w' + (i < n ? ' lit' : '')}>{w}</span>
            </Fragment>
          ))}
        </p>
      </div>
    </section>
  );
}
