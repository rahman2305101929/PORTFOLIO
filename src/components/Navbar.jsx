import { useEffect, useState } from 'react';
import { profile } from '../data/portfolio';
import { HiBars3, HiXMark } from 'react-icons/hi2';

const links = ['about', 'skills', 'projects', 'experience', 'contact'];

export default function Navbar() {
  const [active, setActive] = useState('');
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' }
    );
    links.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  const go = (e, id) => {
    e.preventDefault();
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="fixed inset-x-0 top-4 z-50 flex justify-center px-4">
      <nav className="glass w-full max-w-3xl !rounded-full px-5 py-3" aria-label="Primary">
        <div className="flex items-center justify-between">
          <a href="#top" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="font-display text-lg font-bold text-white" aria-label={profile.name}>
            H<span className="text-gradient">.</span>R
          </a>

          <ul className="hidden items-center gap-1 md:flex">
            {links.map((id) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  onClick={(e) => go(e, id)}
                  className={`rounded-full px-4 py-1.5 text-sm capitalize transition ${
                    active === id ? 'bg-white/10 text-white' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {id}
                </a>
              </li>
            ))}
          </ul>

          <button
            className="text-white md:hidden"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            {open ? <HiXMark size={22} /> : <HiBars3 size={22} />}
          </button>
        </div>

        {open && (
          <ul className="mt-4 flex flex-col gap-1 md:hidden">
            {links.map((id) => (
              <li key={id}>
                <a href={`#${id}`} onClick={(e) => go(e, id)} className="block rounded-xl px-4 py-2 capitalize text-slate-300 hover:bg-white/10">
                  {id}
                </a>
              </li>
            ))}
          </ul>
        )}
      </nav>
    </header>
  );
}
