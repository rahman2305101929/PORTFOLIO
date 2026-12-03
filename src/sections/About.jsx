import Section from '../components/Section';
import Reveal from '../components/Reveal';
import { FaHtml5, FaJava } from 'react-icons/fa6';
import { SiC, SiFigma } from 'react-icons/si';
import { LuFilm, LuGamepad2, LuMap, LuPenTool } from 'react-icons/lu';
import { profile } from '../data/portfolio';

const items = [
  { label: 'C', Icon: SiC },
  { label: 'Java', Icon: FaJava },
  { label: 'HTML', Icon: FaHtml5 },
  { label: 'UI/UX', Icon: SiFigma },
  { label: 'Graphic Design', Icon: LuPenTool },
  { label: 'Editing', Icon: LuFilm },
  { label: 'Map Design', Icon: LuMap },
  { label: 'Gaming', Icon: LuGamepad2 },
];

export default function About() {
  return (
    <Section id="about" eyebrow="About" title="Code meets creativity.">
      <Reveal stagger className="space-y-5 text-lg leading-relaxed text-slate-400 md:max-w-3xl">
        {profile.about.map((p) => (<p key={p}>{p}</p>))}
      </Reveal>

      <Reveal className="glass mt-16 overflow-hidden py-5" y={20}>
        <div className="flex w-max animate-marquee gap-16" aria-hidden="true">
          {[...items, ...items, ...items, ...items].map(({ label, Icon }, i) => (
            <span key={i} className="flex items-center gap-3 font-display text-2xl font-semibold text-white/80">
              <Icon className="text-brand-cyan" size={28} />
                            {label}
            </span>
          ))}
        </div>
      </Reveal>
    </Section>
  );
}
