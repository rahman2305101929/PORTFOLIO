import Reveal from './Reveal';

export default function Section({ id, eyebrow, title, children }) {
  return (
    <section id={id} className="mx-auto w-full max-w-6xl px-6 py-24 sm:py-32">
      <Reveal className="mb-14">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.35em] text-brand-cyan">{eyebrow}</p>
        <h2 className="font-display text-4xl font-bold text-white sm:text-5xl">{title}</h2>
      </Reveal>
      {children}
    </section>
  );
}
