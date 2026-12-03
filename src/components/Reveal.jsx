import { useLayoutEffect, useRef } from 'react';
import { gsap, reduceMotion } from '../lib/motion';

// Scroll-triggered entrance. `stagger` animates direct children sequentially.
export default function Reveal({ children, className = '', y = 40, delay = 0, stagger = false }) {
  const ref = useRef(null);

  useLayoutEffect(() => {
    if (reduceMotion()) return;
    const ctx = gsap.context(() => {
      gsap.from(stagger ? ref.current.children : ref.current, {
        y,
        opacity: 0,
        duration: 0.9,
        delay,
        stagger: stagger ? 0.12 : 0,
        ease: 'power3.out',
        scrollTrigger: { trigger: ref.current, start: 'top 85%', once: true },
      });
    }, ref);
    return () => ctx.revert();
  }, [y, delay, stagger]);

  return <div ref={ref} className={className}>{children}</div>;
}
