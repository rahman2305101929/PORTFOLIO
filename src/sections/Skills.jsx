import Section from '../components/Section';
import Reveal from '../components/Reveal';
import TiltCard from '../components/TiltCard';
import { skills } from '../data/portfolio';

export default function Skills() {
  return (
    <Section id="skills" eyebrow="Skills" title="What I work with.">
      <Reveal stagger className="grid gap-6 md:grid-cols-3">
        {skills.map((group) => (
          <TiltCard key={group.title} className="glass p-8 will-change-transform">
            <h3 className="mb-5 font-display text-xl font-semibold text-white">{group.title}</h3>
            <ul className="flex flex-wrap gap-2">
              {group.items.map((item) => (<li key={item} className="chip">{item}</li>))}
            </ul>
          </TiltCard>
        ))}
      </Reveal>
    </Section>
  );
}
