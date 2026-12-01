import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { experience } from '../data.js';
gsap.registerPlugin(ScrollTrigger);

// Oldest first, so scrolling moves forward in time.
const years = (w) => w.match(/\d{4}/g) || [];
const items = [...experience].reverse()
  .map((x) => ({ ...x, start: years(x.when)[0], end: /now/i.test(x.when) ? 'Now' : years(x.when)[1], study: /university/i.test(x.org) }))
  .sort((a, b) => a.start - b.start);
const N = items.length;
const SPAN = Math.max(1, N - 1);
const pad = (n) => String(n).padStart(2, '0');

// One digit of the year: a 0–9 strip that rolls to its value, like an odometer.
function Digit({ d, i }) {
  return (
    <span className="odo-col" aria-hidden="true">
      <span className="odo-strip" style={{ transform: `translateY(${-d * 10}%)`, transitionDelay: `${i * 60}ms` }}>
        {Array.from({ length: 10 }, (_, n) => <span key={n}>{n}</span>)}
      </span>
    </span>
  );
}

// Pinned stage: scrolling rolls the year and swaps the role. The rail at the bottom shows where you are.
export default function Experience() {
  const root = useRef(null);
  const fill = useRef(null);
  const st = useRef(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ctx = gsap.context(() => {
      // the progress line eases toward the scroll instead of jumping with it
      const fillTo = gsap.quickTo(fill.current, 'scaleX', { duration: 0.6, ease: 'power3.out' });
      // snapping helps with a wheel; on touch screens it fights the finger, so leave it off there
      const touch = window.matchMedia('(pointer: coarse)').matches;
      st.current = ScrollTrigger.create({
        trigger: root.current,
        start: 'top top',
        end: 'bottom bottom',
        snap: reduced || touch || N < 2 ? false : {
          snapTo: 1 / SPAN, directional: true, inertia: false,
          duration: { min: 0.5, max: 1.1 }, delay: 0.25, ease: 'power3.inOut',
        },
        onUpdate: (self) => {
          fillTo(self.progress);
          const next = Math.min(N - 1, Math.max(0, Math.round(self.progress * SPAN)));
          setActive((cur) => (cur === next ? cur : next));
        },
      });
      if (!reduced) {
        gsap.from('.exp-head > *, .exp-rail', {
          y: 24, opacity: 0, duration: 0.9, ease: 'power3.out', stagger: 0.06,
          scrollTrigger: { trigger: root.current, start: 'top 70%' },
        });
      }
    }, root);
    return () => ctx.revert();
  }, []);

  const goTo = (i) => {
    const s = st.current;
    if (s) window.scrollTo({ top: s.start + (s.end - s.start) * (i / SPAN) + 1, behavior: 'smooth' });
  };

  const x = items[active];

  return (
    <section className="exp" id="about" ref={root} style={{ '--n': N }} aria-labelledby="exp-title">
      <div className="exp-stage">
        <header className="exp-head">
          <h2 className="exp-label" id="exp-title">/Experience</h2>
          <p className="exp-legend"><span><i className="dot-work" />Work</span><span><i className="dot-study" />Education</span></p>
        </header>

        <div className="exp-year" aria-label={`${x.start} to ${x.end}`}>
          <p className="odo">{x.start.split('').map((d, i) => <Digit d={+d} i={i} key={i} />)}</p>
          <p className="exp-to">
            <span aria-hidden="true">→</span>
            {x.end === 'Now' ? <><i className="exp-now" />Now</> : x.end}
          </p>
        </div>

        <article className="exp-card" key={x.org + x.role} aria-live="polite">
          <p className="exp-meta">
            <span className={'exp-tag' + (x.study ? ' study' : '')}>{x.study ? 'Education' : 'Work'}</span>
            <span className="exp-count">{pad(active + 1)} / {pad(N)}</span>
          </p>
          <h3 className="exp-org">
            {x.org.split(' ').map((w, i) => (
              <span className="wt-mask" key={i}><span className="wt-word" style={{ animationDelay: `${i * 70}ms` }}>{w}</span></span>
            ))}
          </h3>
          <p className="exp-role">{x.role}</p>
          <p className="exp-text">{x.text}</p>
        </article>

        <ol className="exp-rail" aria-label="Timeline">
          <i className="exp-rail-line" aria-hidden="true"><i ref={fill} /></i>
          {items.map((y, i) => (
            <li key={y.org + y.role} className={(i === active ? 'on ' : '') + (i < active ? 'past ' : '') + (y.study ? 'study' : '')}>
              <button type="button" onClick={() => goTo(i)} aria-current={i === active} aria-label={`${y.start}: ${y.role}, ${y.org}`}>
                <i aria-hidden="true" />
                <span>{y.start}</span>
                <b>{y.org}</b>
              </button>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
