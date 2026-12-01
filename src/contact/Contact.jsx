import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { person } from '../data.js';
gsap.registerPlugin(ScrollTrigger);

const NAME = 'MUGILAN S';
const KINDS = ['Web app', 'Dashboard', 'Mobile app', 'Billing or CRM', 'Automation', 'Something else'];

function Clock() {
  const fmt = () => new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit' }).format(new Date());
  const [t, setT] = useState(fmt);
  useEffect(() => { const id = setInterval(() => setT(fmt()), 15000); return () => clearInterval(id); }, []);
  return <time>{t} IST</time>;
}

// Last screen: one question, the email in big type, a button that leans toward the cursor,
// and the name again at the very bottom, closing what the hero opened.
export default function Contact() {
  const root = useRef(null);
  const magnet = useRef(null);
  const [copied, setCopied] = useState(false);
  const [picked, setPicked] = useState([]);
  const toggle = (k) => setPicked((p) => (p.includes(k) ? p.filter((x) => x !== k) : [...p, k]));

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ctx = gsap.context(() => {
      if (!reduced) {
        gsap.from('.contact-title .xt-word', {
          yPercent: 110, duration: 1.2, ease: 'expo.out', stagger: 0.07,
          scrollTrigger: { trigger: '.contact-title', start: 'top 85%' },
        });
        gsap.from('.contact-mail, .contact-actions, .contact-info > div', {
          y: 30, opacity: 0, duration: 0.9, ease: 'power3.out', stagger: 0.07,
          scrollTrigger: { trigger: '.contact-mail', start: 'top 90%' },
        });
        gsap.from('.foot-name .ch', {
          yPercent: 105, duration: 1.2, ease: 'expo.out', stagger: 0.05,
          scrollTrigger: { trigger: '.foot-name', start: 'top 95%' },
        });
      }
      // a soft light follows the cursor across the section
      const sec = root.current;
      const off = [];
      if (!reduced && window.matchMedia('(pointer: fine)').matches) {
        const g = { x: sec.clientWidth * 0.7, y: 200 };
        const paint = () => { sec.style.setProperty('--gx', g.x + 'px'); sec.style.setProperty('--gy', g.y + 'px'); };
        const glow = (e) => {
          const r = sec.getBoundingClientRect();
          gsap.to(g, { x: e.clientX - r.left, y: e.clientY - r.top, duration: 0.9, ease: 'power3.out', overwrite: true, onUpdate: paint });
        };
        paint();
        sec.addEventListener('pointermove', glow);
        off.push(() => sec.removeEventListener('pointermove', glow));
      }
      // the button leans toward the cursor and springs back
      const m = magnet.current;
      if (m && !reduced && window.matchMedia('(pointer: fine)').matches) {
        const move = (e) => {
          const r = m.getBoundingClientRect();
          gsap.to(m, { x: (e.clientX - r.left - r.width / 2) * 0.35, y: (e.clientY - r.top - r.height / 2) * 0.35, duration: 0.5, ease: 'power3.out' });
        };
        const leave = () => gsap.to(m, { x: 0, y: 0, duration: 0.9, ease: 'elastic.out(1, 0.4)' });
        m.addEventListener('pointermove', move);
        m.addEventListener('pointerleave', leave);
        off.push(() => { m.removeEventListener('pointermove', move); m.removeEventListener('pointerleave', leave); });
      }
      return () => off.forEach((f) => f());
    }, root);
    return () => ctx.revert();
  }, []);

  const copy = async () => {
    try { await navigator.clipboard.writeText(person.email); setCopied(true); setTimeout(() => setCopied(false), 1800); } catch { /* clipboard blocked */ }
  };

  return (
    <footer className="contact" id="contact" ref={root} aria-labelledby="contact-title">
      <div className="contact-top">
        <p className="contact-label">/Contact</p>
        <p className="contact-status"><i aria-hidden="true" />{person.status}</p>
      </div>

      <h2 className="contact-title" id="contact-title">
        {['Have', 'a', 'project', 'in', 'mind?'].map((w, i) => (
          <span className="xt-mask" key={i}><span className="xt-word">{w}</span></span>
        ))}
      </h2>

      <fieldset className="contact-pick">
        <legend>What are you building? <span>Pick any, it carries into your brief</span></legend>
        <div className="pick-chips">
          {KINDS.map((k) => (
            <button type="button" key={k} className={'pick' + (picked.includes(k) ? ' on' : '')} aria-pressed={picked.includes(k)} onClick={() => toggle(k)}>
              <i aria-hidden="true" />{k}
            </button>
          ))}
        </div>
      </fieldset>

      <div className="contact-row">
        <div className="contact-mail">
          <a href={`mailto:${person.email}`} className="contact-email">{person.email}</a>
          <button type="button" className="contact-copy" onClick={copy} aria-live="polite">{copied ? 'Copied ✓' : 'Copy email'}</button>
        </div>
        <div className="contact-actions">
          <a ref={magnet} className="contact-magnet" href={'/project' + (picked.length ? '?type=' + encodeURIComponent(picked.join(',')) : '')}>
            <span>Start a project{picked.length ? <small>{picked.length} selected</small> : null}</span>
          </a>
        </div>
      </div>

      <div className="contact-info">
        <div><h3>Based in</h3><p>{person.city}</p></div>
        <div><h3>Local time</h3><p><Clock /></p></div>
        <div>
          <h3>Elsewhere</h3>
          <ul>{person.links.map((l) => <li key={l.label}><a href={l.href} target="_blank" rel="noreferrer">{l.label} <span aria-hidden="true">↗</span></a></li>)}</ul>
        </div>
      </div>

      <div className="foot-bar">
        <p>© {new Date().getFullYear()} Mugilan S</p>
        <a href="#top">Back to top <span aria-hidden="true">↑</span></a>
      </div>
      <p className="foot-name" aria-hidden="true">
        {NAME.split('').map((c, i) => <span className="mask" key={i}><span className="ch">{c === ' ' ? ' ' : c}</span></span>)}
      </p>
    </footer>
  );
}
