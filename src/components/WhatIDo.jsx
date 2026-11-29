import { useRef, useState } from 'react';
import { PANELS, REDUCE } from '../data.js';
import { prog, useScroll } from '../hooks.js';
import Chips from './Chips.jsx';

// Pinned section: the panels swap as you scroll
export default function WhatIDo() {
  const ref = useRef();
  const [a, setA] = useState(0);
  useScroll(() => {
    if (!REDUCE) setA(Math.min(PANELS.length - 1, Math.floor(prog(ref.current) * PANELS.length)));
  });
  return (
    <section className="dw" id="doit" ref={ref} aria-label="What I do">
      <div className="dst">
        <h2>What<br /><b>I do</b></h2>
        <div className="pn">
          {PANELS.map((p, i) => (
            <div key={p.t} className={'glass' + (i === a ? ' act' : '') + (i < a ? ' prev' : '')}>
              <h3>{p.t}</h3>
              <p>{p.d}</p>
              <Chips list={p.k} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
