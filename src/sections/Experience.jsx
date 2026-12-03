import Section from '../components/Section';
import Reveal from '../components/Reveal';
import { certifications, experience } from '../data/portfolio';

export default function Experience() {
  return (
    <Section id="experience" eyebrow="Experience" title="Journey so far.">
      <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr]">
        <Reveal stagger className="relative space-y-6 border-l border-white/10 pl-8">
          {experience.map((e) => (
            <article key={e.role + e.place} className="glass relative p-7">
              <span className="absolute -left-[2.45rem] top-9 h-3 w-3 rounded-full bg-gradient-to-r from-brand-violet to-brand-cyan ring-4 ring-ink" aria-hidden="true" />
              <h3 className="font-display text-xl font-semibold text-white">{e.role}</h3>
              <p className="text-sm text-brand-cyan">{e.place}</p>
              <p className="mt-3 text-sm leading-relaxed text-slate-400">{e.description}</p>
            </article>
          ))}
        </Reveal>

        <Reveal y={50}>
          <div className="glass p-7">
            <h3 className="mb-5 font-display text-xl font-semibold text-white">Courses &amp; Certifications</h3>
            <ul className="space-y-3">
              {certifications.map((c) => (
                <li key={c} className="flex items-center gap-3 text-sm text-slate-300">
                  <span className="h-2 w-2 rounded-full bg-gradient-to-r from-brand-pink to-brand-violet" aria-hidden="true" />
                  {c}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
