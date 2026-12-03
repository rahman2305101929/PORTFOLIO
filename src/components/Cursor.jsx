import { useEffect, useRef } from 'react';
import { gsap, isFinePointer } from '../lib/motion';

export default function Cursor() {
  const dot = useRef(null);

  useEffect(() => {
    if (!isFinePointer()) return;
    const el = dot.current;
    gsap.set(el, { xPercent: -50, yPercent: -50, opacity: 0 });
    const xTo = gsap.quickTo(el, 'x', { duration: 0.45, ease: 'power3' });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.45, ease: 'power3' });

    const move = (e) => {
      gsap.to(el, { opacity: 1, duration: 0.2, overwrite: 'auto' });
      xTo(e.clientX);
      yTo(e.clientY);
    };
    const over = (e) => {
      const hit = e.target.closest?.('a, button, input, textarea, [data-hover]');
      gsap.to(el, { scale: hit ? 2.4 : 1, duration: 0.3 });
    };
    const leave = () => gsap.to(el, { opacity: 0, duration: 0.2 });

    window.addEventListener('mousemove', move, { passive: true });
    window.addEventListener('mouseover', over, { passive: true });
    document.addEventListener('mouseleave', leave);
    return () => {
      window.removeEventListener('mousemove', move);
      window.removeEventListener('mouseover', over);
      document.removeEventListener('mouseleave', leave);
    };
  }, []);

  return (
    <div
      ref={dot}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[150] hidden h-6 w-6 rounded-full border border-white bg-white/10 mix-blend-difference md:block"
    />
  );
}
