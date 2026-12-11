import { useId, useState } from 'react';

// Disclosures: the answer opens by grid rows (0fr to 1fr) in CSS, so nothing
// animates height and every answer is in the markup.
function Item({ q, a, open, onToggle }) {
  const id = useId();
  return (
    <div className={`faq-item${open ? ' is-open' : ''}`}>
      <h3 className="faq-head">
        <button className="faq-q" aria-expanded={open} aria-controls={id} onClick={onToggle}>
          <span>{q}</span>
          <span className="faq-icon" aria-hidden="true" />
        </button>
      </h3>
      <div className="faq-a" id={id} role="region">
        <div><p>{a}</p></div>
      </div>
    </div>
  );
}

export default function Faq({ items, initial = 0 }) {
  const [open, setOpen] = useState(initial);
  return (
    <div className="faq">
      {items.map((it, i) => (
        <Item key={it.q} {...it} open={open === i} onToggle={() => setOpen(open === i ? -1 : i)} />
      ))}
    </div>
  );
}
