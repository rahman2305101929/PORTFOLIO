import { useRef } from 'react';
import { gsap, isFinePointer, reduceMotion } from '../lib/motion';

export default function TiltCard({ children, className = '' }) {
  const ref = useRef(null);
  const enabled = () => isFinePointer() && !reduceMotion();

  const onMove = (e) => {
    if (!enabled()) return;
    const r = ref.current.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    gsap.to(ref.current, { rotateY: px * 10, rotateX: -py * 10, transformPerspective: 900, duration: 0.4, ease: 'power2.out' });
  };
  const onLeave = () => {
    if (!enabled()) return;
    gsap.to(ref.current, { rotateX: 0, rotateY: 0, duration: 0.6, ease: 'elastic.out(1,0.6)' });
  };

  return (
    <div ref={ref} onMouseMove={onMove} onMouseLeave={onLeave} className={className}>
      {children}
    </div>
  );
}
