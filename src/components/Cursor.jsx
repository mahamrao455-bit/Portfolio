import { useEffect, useRef } from 'react';

// Small glowing dot that follows the mouse
export default function Cursor() {
  const ref = useRef();
  useEffect(() => {
    const d = ref.current;
    let tx = -50, ty = -50, x = tx, y = ty, id;
    const mv = (e) => { tx = e.clientX; ty = e.clientY; d.style.opacity = 1; };
    addEventListener('pointermove', mv);
    const f = () => {
      x += (tx - x) * 0.2;
      y += (ty - y) * 0.2;
      d.style.transform = `translate(${x}px,${y}px)`;
      id = requestAnimationFrame(f);
    };
    f();
    return () => { removeEventListener('pointermove', mv); cancelAnimationFrame(id); };
  }, []);
  return <div className="dot" ref={ref} aria-hidden="true" />;
}
