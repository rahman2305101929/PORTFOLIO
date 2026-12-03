import { useLayoutEffect, useRef } from 'react';
import { gsap, reduceMotion } from '../lib/motion';

const blobs = [
  'left-[-10%] top-[-10%] h-[28rem] w-[28rem] bg-brand-violet/40',
  'right-[-10%] top-[30%] h-[32rem] w-[32rem] bg-brand-cyan/25',
  'bottom-[-15%] left-[25%] h-[30rem] w-[30rem] bg-brand-pink/25',
];

export default function Background() {
  const root = useRef(null);

  useLayoutEffect(() => {
    if (reduceMotion()) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray('.blob').forEach((el) => {
        gsap.to(el, {
          x: 'random(-140, 140)',
          y: 'random(-110, 110)',
          scale: 'random(0.85, 1.3)',
          duration: 'random(9, 15)',
          ease: 'sine.inOut',
          repeat: -1,
          yoyo: true,
          repeatRefresh: true,
        });
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={root} className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
      {blobs.map((c) => (
        <div key={c} className={`blob absolute rounded-full blur-[120px] ${c}`} />
      ))}
      <div className="grain absolute inset-0 opacity-[0.07] mix-blend-overlay" />
    </div>
  );
}
