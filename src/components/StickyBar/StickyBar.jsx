import { useEffect, useState } from 'react';

// The action, kept in reach: shows once the hero has scrolled away and hides
// again when the closing section with the same action is on screen.
export default function StickyBar({ href, after, before, children, action }) {
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const start = document.querySelector(after);
    const end = document.querySelector(before);
    let pastStart = false;
    let atEnd = false;
    const update = () => setShown(pastStart && !atEnd);
    const io1 = new IntersectionObserver(([e]) => { pastStart = !e.isIntersecting && e.boundingClientRect.top < 0; update(); });
    const io2 = new IntersectionObserver(([e]) => { atEnd = e.isIntersecting; update(); });
    if (start) io1.observe(start);
    if (end) io2.observe(end);
    return () => { io1.disconnect(); io2.disconnect(); };
  }, [after, before]);

  return (
    <div className={`sticky-bar${shown ? '' : ' is-hidden'}`} aria-hidden={!shown}>
      <p>{children}</p>
      <a href={href} className="btn" tabIndex={shown ? 0 : -1}>{action}</a>
    </div>
  );
}
