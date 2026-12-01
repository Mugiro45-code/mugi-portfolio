import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { projects } from './projects.js';
import { Scene } from './Devices.jsx';
gsap.registerPlugin(ScrollTrigger);

const N = projects.length;
const SPAN = Math.max(1, N - 1); // safe with a single project
const pad = (n) => String(n).padStart(2, '0');

// Local time in India, like Uncommon's studio clock.
function Clock() {
  const fmt = () => new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit' }).format(new Date());
  const [t, setT] = useState(fmt);
  useEffect(() => { const id = setInterval(() => setT(fmt()), 15000); return () => clearInterval(id); }, []);
  return <time>{t}</time>;
}

// One full-screen stage. Scrolling (or dragging the strip) slides the filmstrip under a centre line;
// the project on the line fills the screen: its photo, its screens, its name.
export default function Work() {
  const root = useRef(null);
  const track = useRef(null);
  const cursor = useRef(null);
  const st = useRef(null);
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ctx = gsap.context(() => {
      const items = gsap.utils.toArray('.strip-item');
      const position = (p) => {
        const first = items[0];
        const step = items[1] ? items[1].offsetLeft - first.offsetLeft : 0;
        const at = p * (N - 1);
        const strip = track.current.parentElement;
        const x = strip.clientWidth / 2 - (first.offsetLeft + first.offsetWidth / 2) - at * step;
        gsap.set(track.current, { x });
        setActive(Math.min(N - 1, Math.max(0, Math.round(at))));
      };
      st.current = ScrollTrigger.create({
        trigger: root.current,
        start: 'top top',
        end: 'bottom bottom',
        scrub: reduced ? false : 0.5,
        snap: reduced || N < 2 ? false : { snapTo: 1 / SPAN, duration: { min: 0.3, max: 0.8 }, delay: 0.12, ease: 'power2.inOut' },
        onUpdate: (self) => position(self.progress),
        onRefresh: (self) => position(self.progress),
      });
      position(0);

      // Development only: ?project=3 jumps to that project, for screenshots.
      const pin = import.meta.env.DEV ? parseInt(new URLSearchParams(location.search).get('project'), 10) : NaN;
      if (!Number.isNaN(pin)) {
        gsap.delayedCall(1.2, () => window.scrollTo(0, st.current.start + (st.current.end - st.current.start) * (pin / SPAN)));
      }

      // the round "View" button follows the cursor over the stage
      if (cursor.current && window.matchMedia('(pointer: fine)').matches) {
        const xTo = gsap.quickTo(cursor.current, 'x', { duration: 0.5, ease: 'power3.out' });
        const yTo = gsap.quickTo(cursor.current, 'y', { duration: 0.5, ease: 'power3.out' });
        const stage = root.current.querySelector('.work-stage');
        const move = (e) => { xTo(e.clientX); yTo(e.clientY); };
        const enter = () => gsap.to(cursor.current, { scale: 1, duration: 0.4, ease: 'back.out(2)' });
        const leave = () => gsap.to(cursor.current, { scale: 0, duration: 0.3 });
        stage.addEventListener('pointermove', move);
        stage.addEventListener('pointerenter', enter);
        stage.addEventListener('pointerleave', leave);
        const strip = root.current.querySelector('.strip');
        strip.addEventListener('pointerenter', leave);
        strip.addEventListener('pointerleave', enter);
        gsap.set(cursor.current, { scale: 0, xPercent: -50, yPercent: -50 });
      }
    }, root);
    return () => ctx.revert();
  }, []);

  // drag the strip: moving it left scrolls forward through the projects
  useEffect(() => {
    const strip = root.current.querySelector('.strip');
    let startX = 0, startY = 0, dragging = false, moved = false;
    const down = (e) => { dragging = true; moved = false; startX = e.clientX; startY = window.scrollY; strip.setPointerCapture(e.pointerId); };
    const move = (e) => {
      if (!dragging || !st.current) return;
      const dx = e.clientX - startX;
      if (Math.abs(dx) > 4) moved = true;
      const items = track.current.children;
      if (!items[1]) return;
      const step = items[1].offsetLeft - items[0].offsetLeft;
      const perItem = (st.current.end - st.current.start) / SPAN;
      window.scrollTo(0, startY - (dx / step) * perItem);
    };
    const up = (e) => { dragging = false; try { strip.releasePointerCapture(e.pointerId); } catch { /* not captured */ } };
    const click = (e) => { if (moved) { e.preventDefault(); e.stopPropagation(); } };
    strip.addEventListener('pointerdown', down);
    strip.addEventListener('pointermove', move);
    strip.addEventListener('pointerup', up);
    strip.addEventListener('click', click, true);
    return () => {
      strip.removeEventListener('pointerdown', down);
      strip.removeEventListener('pointermove', move);
      strip.removeEventListener('pointerup', up);
      strip.removeEventListener('click', click, true);
    };
  }, []);

  const goTo = (i) => {
    const s = st.current;
    if (!s) return;
    window.scrollTo({ top: s.start + (s.end - s.start) * (i / SPAN) + 1, behavior: 'smooth' });
  };

  useEffect(() => {
    if (open === null) return;
    const onKey = (e) => e.key === 'Escape' && setOpen(null);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const p = projects[active];
  const detail = open !== null ? projects[open] : null;

  return (
    <section className="work" id="work" ref={root} style={{ '--n': N }} aria-labelledby="work-title">
      <div className="work-stage" onClick={(e) => { if (!e.target.closest('.strip, .work-head, .view-pill')) setOpen(active); }}>
        <div className="scenes" aria-hidden="true">
          {projects.map((x, i) => (
            <div className={'scene-wrap' + (i === active ? ' on' : '')} key={x.id}>
              <Scene p={x} eager={i < 2} />
            </div>
          ))}
        </div>
        <div className="work-shade" aria-hidden="true" />

        <header className="work-head">
          <a className="work-cta" href="/project">↳ Work with me</a>
          <p className="work-time"><span>IN</span> <Clock /></p>
        </header>
        <h2 id="work-title" className="work-side">/Work</h2>

        {/* white text with a difference blend: it inverts whatever is behind it */}
        <h3 className="work-name" key={p.id} aria-live="polite">
          {p.title.split(' ').map((w, i) => (
            <span className="wt-mask" key={i}><span className="wt-word" style={{ animationDelay: `${i * 70}ms` }}>{w}</span></span>
          ))}
        </h3>
        <div className="work-title">
          <button className="view-pill" type="button" onClick={() => setOpen(active)}>View project</button>
        </div>

        <p className="work-hint" aria-hidden="true">Scroll or drag</p>
        <p className="work-count" aria-hidden="true"><b>{pad(active + 1)}</b><i />{pad(N)}</p>

        <div className="strip" aria-label="Projects">
          <i className="strip-line" aria-hidden="true" />
          <ol className="strip-track" ref={track}>
            {projects.map((x, i) => (
              <li className={'strip-item' + (i === active ? ' on' : '')} key={x.id}>
                <button type="button" onClick={() => goTo(i)} aria-label={`Show ${x.title}`} aria-current={i === active}>
                  <Scene p={x} />
                </button>
              </li>
            ))}
          </ol>
        </div>

        <div className="view-cursor" ref={cursor} aria-hidden="true">View <span>→</span></div>
      </div>

      {detail && (
        // Full-screen project view: the photo opens into a banner, the story sits beneath it.
        <div className="case" role="dialog" aria-modal="true" aria-labelledby="case-title" data-lenis-prevent style={{ '--accent': detail.accent }} key={detail.id}>
          <header className="case-bar">
            <span className="case-count">{pad(open + 1)} / {pad(N)}</span>
            <button className="case-close" type="button" onClick={() => setOpen(null)} autoFocus>Close <span aria-hidden="true">✕</span></button>
          </header>

          <figure className="case-media">
            <img src={detail.photo.src} alt="" style={{ objectPosition: `${detail.photo.fx * 100}% ${detail.photo.fy * 100}%` }} />
          </figure>

          <div className="case-body">
            <p className="case-kind">{detail.kind} · {detail.year}</p>
            <h3 className="case-title" id="case-title">{detail.title}</h3>
            <p className="case-line">{detail.line}</p>

            <div className="case-grid">
              <section>
                <h4>What it does</h4>
                <ol className="case-points">{detail.highlights.map((h) => <li key={h}>{h}</li>)}</ol>
              </section>
              <dl className="case-meta">
                <div><dt>Role</dt><dd>{detail.role}</dd></div>
                <div><dt>For</dt><dd>{detail.org}</dd></div>
                <div><dt>Stack</dt><dd className="case-chips">{detail.stack.map((s) => <span key={s}>{s}</span>)}</dd></div>
                {detail.link && <div><dt>Live</dt><dd><a href={detail.link} target="_blank" rel="noreferrer">{detail.url} ↗</a></dd></div>}
              </dl>
            </div>

            <nav className="case-nav" aria-label="Other projects">
              <button type="button" onClick={() => setOpen((open - 1 + N) % N)}>
                <span>Previous</span><b>{projects[(open - 1 + N) % N].title}</b>
              </button>
              <button type="button" onClick={() => setOpen((open + 1) % N)}>
                <span>Next</span><b>{projects[(open + 1) % N].title}</b>
              </button>
            </nav>
          </div>
        </div>
      )}
    </section>
  );
}
