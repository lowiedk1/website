import { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(useGSAP);

function Item({ q, a, open, onToggle }) {
  const body = useRef(null);
  const first = useRef(true);

  useGSAP(() => {
    if (first.current) {
      first.current = false;
      gsap.set(body.current, { height: open ? 'auto' : 0 });
      return;
    }
    gsap.to(body.current, { height: open ? 'auto' : 0, duration: 0.45, ease: 'power3.inOut' });
  }, { dependencies: [open] });

  return (
    <div className={`faq-item${open ? ' is-open' : ''}`}>
      <button className="faq-q" aria-expanded={open} onClick={onToggle}>
        <span>{q}</span>
        <span className="faq-icon" aria-hidden="true" />
      </button>
      <div className="faq-a" ref={body}>
        <p>{a}</p>
      </div>
    </div>
  );
}

export default function Faq({ items }) {
  const [open, setOpen] = useState(0);
  return (
    <div className="faq">
      {items.map((it, i) => (
        <Item key={it.q} {...it} open={open === i} onToggle={() => setOpen(open === i ? -1 : i)} />
      ))}
    </div>
  );
}
