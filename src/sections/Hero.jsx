import { useLayoutEffect, useRef } from 'react';
import { gsap, reduceMotion } from '../lib/motion';
import { certifications, profile, projects, skills } from '../data/portfolio';
import { HiOutlineMapPin } from 'react-icons/hi2';
import SafeImage from '../components/SafeImage';

const Words = ({ text }) =>
  text.split(' ').map((w, i) => (
    <span key={i} className="mr-[0.25em] inline-block overflow-hidden align-bottom">
      <span className="char inline-block">{w}</span>
    </span>
  ));

export default function Hero({ ready }) {
  const root = useRef(null);

  useLayoutEffect(() => {
    if (!ready || reduceMotion()) return;
    const ctx = gsap.context(() => {
      gsap
        .timeline({ defaults: { ease: 'power4.out' } })
        .from('.hero-eyebrow', { y: 20, opacity: 0, duration: 0.7 })
        .from('.char', { yPercent: 110, duration: 1, stagger: 0.08 }, '-=0.3')
        .from('.hero-fade', { y: 24, opacity: 0, duration: 0.8, stagger: 0.1 }, '-=0.6')
        .from('.hero-card', { x: 60, opacity: 0, rotate: 4, duration: 1.1 }, '-=1');
      gsap.to('.hero-float', { y: -12, duration: 3, repeat: -1, yoyo: true, ease: 'sine.inOut' });
      gsap.to('.hero-scroll', { y: 8, duration: 1.2, repeat: -1, yoyo: true, ease: 'sine.inOut' });
    }, root);
    return () => ctx.revert();
  }, [ready]);

  const go = (e, id) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const stats = [
    { n: skills[0].items.length, l: 'Languages' },
    { n: certifications.length, l: 'Certificates' },
    { n: projects.length, l: 'Project' },
  ];

  return (
    <section id="top" ref={root} className="relative mx-auto flex min-h-screen max-w-6xl items-center px-6 pb-16 pt-32">
      <div className="grid w-full items-center gap-14 lg:grid-cols-[1.3fr_1fr]">
        <div>
          <p className="hero-eyebrow mb-5 text-xs font-semibold uppercase tracking-[0.35em] text-brand-cyan">Hi, I&apos;m</p>
          <h1 aria-label={profile.name} className="font-display text-5xl font-bold leading-[1.05] text-white sm:text-7xl">
            <Words text={profile.name} />
          </h1>
          <p className="hero-fade mt-5 font-display text-xl text-gradient sm:text-2xl">{profile.role}</p>
          <p className="hero-fade mt-6 max-w-xl text-base leading-relaxed text-slate-400 sm:text-lg">{profile.tagline}</p>
          <div className="hero-fade mt-10 flex flex-wrap gap-4">
            <a href="#projects" onClick={(e) => go(e, 'projects')} className="btn-primary">View Projects</a>
            <a href="#contact" onClick={(e) => go(e, 'contact')} className="btn-ghost">Contact Me</a>
          </div>
        </div>

        <div className="hero-card hero-float">
          <div className="glass relative overflow-hidden p-8">
            <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-brand-violet/30 blur-3xl" aria-hidden="true" />
            <div className="relative">
              <div className="mb-6 h-28 w-28 rounded-3xl bg-gradient-to-br from-brand-violet via-brand-pink to-brand-cyan p-[2px]">
                <SafeImage
                  src={profile.image}
                  alt={profile.name}
                  loading="eager"
                  className="h-full w-full rounded-3xl object-cover"
                  fallback={
                    <div className="flex h-full w-full items-center justify-center rounded-3xl bg-ink font-display text-3xl font-bold text-white">MH</div>
                  }
                />
              </div>
              <h3 className="font-display text-xl font-semibold text-white">{profile.degree}</h3>
              <p className="mt-1 text-sm text-slate-400">{profile.university}</p>
              <p className="mt-3 flex items-center gap-2 text-sm text-slate-400"><HiOutlineMapPin size={16} />{profile.location}</p>
              <div className="mt-8 grid grid-cols-3 gap-3 border-t border-white/10 pt-6 text-center">
                {stats.map((s) => (
                  <div key={s.l}>
                    <p className="font-display text-2xl font-bold text-white">{s.n}</p>
                    <p className="text-[11px] uppercase tracking-wider text-slate-500">{s.l}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <a href="#about" onClick={(e) => go(e, 'about')} aria-label="Scroll to about" className="hero-scroll absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[10px] uppercase tracking-[0.4em] text-slate-500 sm:flex">
        Scroll
        <span className="h-10 w-px bg-gradient-to-b from-brand-cyan to-transparent" />
      </a>
    </section>
  );
}
