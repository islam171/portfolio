import { useEffect, useRef, useState } from 'react';
// seen = true while the element is in view OR already scrolled past the top.
// It becomes false again when the element goes back below the screen (scrolling up),
// so every animation that depends on it plays in reverse.
export default function useInView(opts = { threshold: 0.2 }) {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver((es) => {
      const e = es[es.length - 1];
      setSeen(e.isIntersecting || e.boundingClientRect.top < 0);
    }, opts);
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return [ref, seen];
}
