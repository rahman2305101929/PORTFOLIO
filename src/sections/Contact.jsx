import { useEffect, useRef, useState } from 'react';
import Section from '../components/Section';
import Reveal from '../components/Reveal';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa6';
import { HiOutlineEnvelope, HiOutlineMapPin } from 'react-icons/hi2';
import { profile } from '../data/portfolio';
import { EMAIL_RE, safeUrl, stripControl } from '../lib/utils';

const LIMITS = { name: [2, 60], email: [5, 120], message: [10, 1000] };

function validate({ name, email, message }) {
  const e = {};
  if (name.length < LIMITS.name[0] || name.length > LIMITS.name[1]) e.name = `Name must be ${LIMITS.name[0]}–${LIMITS.name[1]} characters.`;
  if (!EMAIL_RE.test(email) || email.length > LIMITS.email[1]) e.email = 'Enter a valid email address.';
  if (message.length < LIMITS.message[0] || message.length > LIMITS.message[1]) e.message = `Message must be ${LIMITS.message[0]}–${LIMITS.message[1]} characters.`;
  return e;
}

const fieldCls = 'w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition focus:border-brand-violet focus:ring-2 focus:ring-brand-violet/40';

export default function Contact() {
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('');
  const [locked, setLocked] = useState(false);
  const timer = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  const onSubmit = (ev) => {
    ev.preventDefault();
    if (locked) return;
    const form = ev.currentTarget;
    const f = new FormData(form);
    if (f.get('website')) return; // honeypot: bots only

    const data = {
      name: stripControl(String(f.get('name') ?? '')).trim(),
      email: stripControl(String(f.get('email') ?? '')).trim(),
      message: stripControl(String(f.get('message') ?? '')).trim(),
    };
    const errs = validate(data);
    setErrors(errs);
    if (Object.keys(errs).length) { setStatus(''); return; }

    setLocked(true);
    timer.current = setTimeout(() => setLocked(false), 5000);

    const subject = encodeURIComponent(`Portfolio inquiry from ${data.name}`);
    const body = encodeURIComponent(`${data.message}\n\n— ${data.name} (${data.email})`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setStatus('Opening your email app…');
    form.reset();
  };

  const socials = [
    { label: 'GitHub', href: safeUrl(profile.github), Icon: FaGithub },
    { label: 'LinkedIn', href: safeUrl(profile.linkedin), Icon: FaLinkedinIn },
  ].filter((s) => s.href);

  return (
    <Section id="contact" eyebrow="Contact" title="Let's build something.">
      <div className="grid gap-8 lg:grid-cols-[1fr_1.2fr]">
        <Reveal className="glass space-y-6 p-8">
          <a href={`mailto:${profile.email}`} className="flex items-center gap-3 break-all text-slate-200 hover:text-brand-cyan"><HiOutlineEnvelope size={20} /> {profile.email}</a>
          <p className="flex items-center gap-3"><HiOutlineMapPin size={20} /> {profile.location}</p>
          {socials.length > 0 && (
            <div className="flex gap-3 pt-2">
              {socials.map(({ label, href, Icon }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="rounded-full border border-white/10 bg-white/5 p-3 text-white transition hover:bg-white/15 hover:text-brand-cyan"><Icon size={18} /></a>
              ))}
            </div>
          )}
        </Reveal>

        <Reveal y={50}>
          <form onSubmit={onSubmit} noValidate className="glass space-y-5 p-8" aria-label="Contact form">
            <div className="hidden" aria-hidden="true">
              <label>Website<input type="text" name="website" tabIndex={-1} autoComplete="off" /></label>
            </div>

            {[
              { id: 'name', label: 'Name', type: 'text', auto: 'name' },
              { id: 'email', label: 'Email', type: 'email', auto: 'email' },
            ].map((f) => (
              <div key={f.id}>
                <label htmlFor={f.id} className="mb-2 block text-xs font-semibold uppercase tracking-widest text-slate-400">{f.label}</label>
                <input id={f.id} name={f.id} type={f.type} autoComplete={f.auto} maxLength={LIMITS[f.id][1]} aria-invalid={!!errors[f.id]} aria-describedby={errors[f.id] ? `${f.id}-err` : undefined} className={fieldCls} placeholder={f.label} />
                {errors[f.id] && <p id={`${f.id}-err`} className="mt-1 text-xs text-brand-pink">{errors[f.id]}</p>}
              </div>
            ))}

            <div>
              <label htmlFor="message" className="mb-2 block text-xs font-semibold uppercase tracking-widest text-slate-400">Message</label>
              <textarea id="message" name="message" rows={5} maxLength={LIMITS.message[1]} aria-invalid={!!errors.message} aria-describedby={errors.message ? 'message-err' : undefined} className={`${fieldCls} resize-none`} placeholder="Tell me about your idea…" />
              {errors.message && <p id="message-err" className="mt-1 text-xs text-brand-pink">{errors.message}</p>}
            </div>

            <button type="submit" disabled={locked} className="btn-primary w-full justify-center disabled:cursor-not-allowed disabled:opacity-60">Send Message</button>
            <p role="status" aria-live="polite" className="min-h-[1rem] text-center text-xs text-brand-cyan">{status}</p>
          </form>
        </Reveal>
      </div>
    </Section>
  );
}
