import { useEffect, useRef } from 'react';
import { gsap } from '../lib/motion';

export default function Loader({ onDone }) {
  const root = useRef(null);
  const count = useRef(null);
  const bar = useRef(null);

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    const state = { v: 0 };
    const tl = gsap.timeline({ onComplete: onDone });
    tl.to(state, {
      v: 100,
      duration: 1.6,
      ease: 'power2.inOut',
      onUpdate: () => {
        const n = Math.round(state.v);
        if (count.current) count.current.textContent = String(n).padStart(2, '0');
        if (bar.current) bar.current.style.transform = `scaleX(${n / 100})`;
      },
    }).to(root.current, { yPercent: -100, duration: 0.9, ease: 'power4.inOut' }, '+=0.2');

    return () => {
      tl.kill();
      document.body.style.overflow = '';
    };
  }, [onDone]);

  return (
    <div ref={root} className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-ink" role="status" aria-label="Loading">
      <p className="font-display text-7xl font-bold text-gradient sm:text-9xl">
        <span ref={count}>00</span>
      </p>
      <div className="mt-8 h-px w-48 overflow-hidden bg-white/10">
        <div ref={bar} className="h-full origin-left scale-x-0 bg-gradient-to-r from-brand-violet to-brand-cyan" />
      </div>
      <p className="mt-4 text-xs uppercase tracking-[0.4em] text-slate-500">Hasibur Rahman</p>
    </div>
  );
}
