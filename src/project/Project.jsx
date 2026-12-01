import { useEffect, useMemo, useState } from 'react';
import gsap from 'gsap';
import { person } from '../data.js';

export const KINDS = ['Web app', 'Dashboard', 'Mobile app', 'Billing or CRM', 'Automation', 'Something else'];
const TIMES = ['As soon as possible', 'Within a month', '1 to 3 months', 'Flexible'];

// /project: a short brief. There is no server, so sending opens the visitor's own email
// (or Gmail / Outlook / copy) with the brief already written.
export default function Project() {
  const start = useMemo(() => {
    const q = new URLSearchParams(location.search).get('type');
    return q ? q.split(',').filter((k) => KINDS.includes(k)) : [];
  }, []);
  const [kinds, setKinds] = useState(start);
  const [about, setAbout] = useState('');
  const [time, setTime] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [org, setOrg] = useState('');
  const [ready, setReady] = useState(false);
  const [tried, setTried] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    document.title = 'Start a project · Mugilan S';
    window.scrollTo(0, 0);
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = gsap.context(() => {
      gsap.from('.pj-title .xt-word', { yPercent: 110, duration: 1.2, ease: 'expo.out', stagger: 0.07, delay: 0.1 });
      gsap.from('.pj-intro, .pj-step, .pj-side', { y: 30, opacity: 0, duration: 0.9, ease: 'power3.out', stagger: 0.07, delay: 0.35 });
    });
    return () => ctx.revert();
  }, []);

  const toggle = (k) => setKinds((p) => (p.includes(k) ? p.filter((x) => x !== k) : [...p, k]));
  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const valid = name.trim() && emailOk && about.trim().length >= 10;

  const subject = 'Project enquiry' + (kinds.length ? ': ' + kinds.join(', ') : '') + (name.trim() ? ' from ' + name.trim() : '');
  const body = [
    'Hi Mugilan,',
    '',
    about.trim() || '(about the project)',
    '',
    kinds.length ? 'What it is: ' + kinds.join(', ') : null,
    time ? 'Timeline: ' + time : null,
    '',
    name.trim() || '(your name)',
    org.trim() || null,
    email.trim() || '(your email)',
  ].filter((l) => l !== null).join('\n');

  const su = encodeURIComponent(subject);
  const bo = encodeURIComponent(body);
  const to = encodeURIComponent(person.email);

  const submit = (e) => {
    e.preventDefault();
    setTried(true);
    if (valid) { setReady(true); requestAnimationFrame(() => document.querySelector('.pj-send')?.scrollIntoView({ behavior: 'smooth', block: 'center' })); }
  };
  const copy = async () => {
    try { await navigator.clipboard.writeText(`To: ${person.email}\nSubject: ${subject}\n\n${body}`); setCopied(true); } catch { /* clipboard blocked */ }
  };

  return (
    <main className="pj">
      <header className="pj-bar">
        <a href="/" className="pj-back">← Mugilan S</a>
        <p className="pj-status"><i aria-hidden="true" />{person.status}</p>
      </header>

      <div className="pj-head">
        <p className="pj-label">/Start a project</p>
        <h1 className="pj-title">{['Tell', 'me', 'what', 'you’re', 'building'].map((w, i) => <span className="xt-mask" key={i}><span className="xt-word">{w}</span></span>)}</h1>
        <p className="pj-intro">Four quick steps. Your brief turns into an email, written and ready to send.</p>
      </div>

      <div className="pj-grid">
        <form className="pj-form" onSubmit={submit} noValidate>
          <fieldset className="pj-step">
            <legend><b>01</b> What is it? <span>Pick any</span></legend>
            <div className="pj-chips">
              {KINDS.map((k) => (
                <button type="button" key={k} className={'pj-chip' + (kinds.includes(k) ? ' on' : '')} aria-pressed={kinds.includes(k)} onClick={() => toggle(k)}>
                  <i aria-hidden="true" />{k}
                </button>
              ))}
            </div>
          </fieldset>

          <div className="pj-step">
            <label htmlFor="pj-about" className="pj-legend"><b>02</b> Tell me about it</label>
            <textarea
              id="pj-about" rows={6} value={about} onChange={(e) => setAbout(e.target.value)}
              placeholder="What should it do, who will use it, and what exists today?"
              aria-invalid={tried && about.trim().length < 10}
            />
            {tried && about.trim().length < 10 && <p className="pj-err">A sentence or two helps me reply properly.</p>}
          </div>

          <fieldset className="pj-step">
            <legend><b>03</b> Timeline</legend>
            <div className="pj-chips">
              {TIMES.map((t) => (
                <button type="button" key={t} className={'pj-chip' + (time === t ? ' on' : '')} aria-pressed={time === t} onClick={() => setTime(time === t ? '' : t)}>
                  <i aria-hidden="true" />{t}
                </button>
              ))}
            </div>
          </fieldset>

          <fieldset className="pj-step">
            <legend><b>04</b> About you</legend>
            <div className="pj-fields">
              <label>
                <span>Name</span>
                <input value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" aria-invalid={tried && !name.trim()} />
                {tried && !name.trim() && <em className="pj-err">Your name, please.</em>}
              </label>
              <label>
                <span>Email</span>
                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" aria-invalid={tried && !emailOk} />
                {tried && !emailOk && <em className="pj-err">An email I can reply to.</em>}
              </label>
              <label className="pj-wide">
                <span>Company or organisation <small>optional</small></span>
                <input value={org} onChange={(e) => setOrg(e.target.value)} autoComplete="organization" />
              </label>
            </div>
          </fieldset>

          <button type="submit" className="pj-submit">Review and send <span aria-hidden="true">→</span></button>

          {ready && valid && (
            <div className="pj-send" role="region" aria-label="Send your brief">
              <p className="pj-send-head">Your brief is ready. Send it with:</p>
              <div className="pj-send-actions">
                <a href={`mailto:${person.email}?subject=${su}&body=${bo}`} data-no-panel>Your mail app</a>
                <a href={`https://mail.google.com/mail/?view=cm&fs=1&to=${to}&su=${su}&body=${bo}`} target="_blank" rel="noreferrer">Gmail ↗</a>
                <a href={`https://outlook.live.com/mail/0/deeplink/compose?to=${to}&subject=${su}&body=${bo}`} target="_blank" rel="noreferrer">Outlook ↗</a>
                <button type="button" onClick={copy}>{copied ? 'Copied ✓' : 'Copy it'}</button>
              </div>
              <p className="pj-send-note">Or write to {person.email} directly.</p>
            </div>
          )}
        </form>

        <aside className="pj-side" aria-label="Preview of your message">
          <p className="pj-side-label">Preview</p>
          <div className="pj-mail">
            <p><span>To</span>{person.email}</p>
            <p><span>Subject</span>{subject}</p>
            <pre>{body}</pre>
          </div>
        </aside>
      </div>
    </main>
  );
}
