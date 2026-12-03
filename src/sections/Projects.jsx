import Section from '../components/Section';
import Reveal from '../components/Reveal';
import TiltCard from '../components/TiltCard';
import { HiArrowUpRight } from 'react-icons/hi2';
import { FaGithub } from 'react-icons/fa6';
import SafeImage from '../components/SafeImage';
import { projects } from '../data/portfolio';
import { safeUrl } from '../lib/utils';

function ProjectCard({ project, index }) {
  const link = safeUrl(project.link);
  const repo = safeUrl(project.repo);

  return (
    <TiltCard className="glass group overflow-hidden will-change-transform">
      <div className="relative h-56 overflow-hidden bg-white/5">
        <SafeImage
          src={project.image}
          alt={`${project.title} preview`}
          className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
          fallback={<div className="flex h-full items-center justify-center text-sm text-slate-500">No preview</div>}
        />
        <div className="pointer-events-none absolute inset-0 bg-ink/20 transition duration-500 group-hover:bg-transparent" />
        <span className="absolute left-5 top-4 rounded-full bg-ink/60 px-3 py-1 font-display text-xs text-white backdrop-blur">0{index + 1}</span>
      </div>
      <div className="p-7">
        <p className="text-xs font-semibold uppercase tracking-widest text-brand-cyan">{project.type}</p>
        <h3 className="mt-2 font-display text-2xl font-semibold text-white">{project.title}</h3>
        <p className="mt-3 text-sm leading-relaxed text-slate-400">{project.description}</p>
        <ul className="mt-5 flex flex-wrap gap-2">
          {project.tags.map((t) => (<li key={t} className="chip">{t}</li>))}
        </ul>
        {(link || repo) && (
          <div className="mt-6 flex gap-4 text-sm text-white">
            {link && (<a href={link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-brand-cyan">Live <HiArrowUpRight size={14} /></a>)}
            {repo && (<a href={repo} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-brand-cyan"><FaGithub size={16} /> Code</a>)}
          </div>
        )}
      </div>
    </TiltCard>
  );
}

export default function Projects() {
  return (
    <Section id="projects" eyebrow="Projects" title="Selected work.">
      <Reveal stagger className="grid gap-6 md:grid-cols-2">
        {projects.map((p, i) => (<ProjectCard key={p.title} project={p} index={i} />))}
        <div className="flex min-h-[20rem] flex-col items-center justify-center rounded-3xl border border-dashed border-white/15 p-8 text-center">
          <p className="font-display text-xl text-white">More coming soon</p>
          <p className="mt-2 text-sm text-slate-500">New projects are in the works.</p>
        </div>
      </Reveal>
    </Section>
  );
}
