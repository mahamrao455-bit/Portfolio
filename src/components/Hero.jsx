import { useEffect, useState } from 'react';
import { PHRASES, REDUCE } from '../data.js';

// The title writes itself, waits, deletes, then writes the next one
export default function Hero() {
  const [text, setText] = useState(REDUCE ? PHRASES[0] : '');
  useEffect(() => {
    if (REDUCE) return;
    let i = 0, j = 0, del = false, id;
    const tick = () => {
      const w = PHRASES[i];
      setText(w.slice(0, j));
      let d = del ? 35 : 85;
      if (!del && j === w.length) { del = true; d = 1700; }
      else if (del && j === 0) { del = false; i = (i + 1) % PHRASES.length; d = 350; }
      else j += del ? -1 : 1;
      id = setTimeout(tick, d);
    };
    tick();
    return () => clearTimeout(id);
  }, []);

  return (
    <section className="hero" id="hero">
      <div className="hc">
        <p className="hi">Hi, I’m Maham</p>
        <h1 aria-label="Full Stack Developer">
          <span aria-hidden="true">{text}</span>
          <i className="caret" aria-hidden="true" />
        </h1>
        <p className="sub">I build web products from the screen to the database.</p>
      </div>
    </section>
  );
}
