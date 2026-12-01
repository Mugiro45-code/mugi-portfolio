import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { stack } from '../data.js';
gsap.registerPlugin(ScrollTrigger);

const rows = stack.map(([name, list]) => ({ name, items: list.split(', ') }));

// One endless line per area. Lines drift on their own, alternate direction, and speed up
// with the scroll. Hovering a line slows it so it can be read.
export default function Skills() {
  const root = useRef(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;
    const ctx = gsap.context(() => {
      gsap.from('.skills-title .xt-word', {
        yPercent: 110, duration: 1.2, ease: 'expo.out', stagger: 0.07,
        scrollTrigger: { trigger: '.skills-title', start: 'top 85%' },
      });
      gsap.from('.skills-intro, .skill-row', {
        y: 30, opacity: 0, duration: 0.9, ease: 'power3.out', stagger: 0.08,
        scrollTrigger: { trigger: '.skills-rows', start: 'top 85%' },
      });

      const tracks = gsap.utils.toArray('.skill-track');
      const state = tracks.map((t, i) => ({ t, x: 0, dir: i % 2 ? 1 : -1, slow: 1 }));
      state.forEach((s) => {
        const row = s.t.closest('.skill-row');
        row.addEventListener('pointerenter', () => gsap.to(s, { slow: 0.15, duration: 0.6 }));
        row.addEventListener('pointerleave', () => gsap.to(s, { slow: 1, duration: 0.6 }));
      });
      let boost = 0;
      const st = ScrollTrigger.create({
        trigger: root.current, start: 'top bottom', end: 'bottom top',
        onUpdate: (self) => { boost = gsap.utils.clamp(-14, 14, self.getVelocity() / 120); },
      });
      const tick = (time, dt) => {
        if (!st.isActive) return;
        boost *= 0.92;
        state.forEach((s) => {
          const half = s.t.scrollWidth / 2;
          s.x += (s.dir * 0.6 + s.dir * Math.abs(boost)) * s.slow * (dt / 16.7);
          s.x = gsap.utils.wrap(-half, 0, s.x);
          s.t.style.transform = `translate3d(${s.x}px,0,0)`;
        });
      };
      gsap.ticker.add(tick);
      return () => gsap.ticker.remove(tick);
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section className="skills" id="skills" ref={root} aria-labelledby="skills-title">
      <header className="skills-head">
        <p className="skills-label">/Skills</p>
        <h2 className="skills-title" id="skills-title">
          {['The', 'toolkit'].map((w) => <span className="xt-mask" key={w}><span className="xt-word">{w}</span></span>)}
        </h2>
        <p className="skills-intro">Full stack, end to end: from the database to the screen, and the server it runs on.</p>
      </header>

      <div className="skills-rows">
        {rows.map((r) => (
          <div className="skill-row" key={r.name}>
            <h3 className="skill-name">{r.name}</h3>
            <ul className="sr-only">{r.items.map((s) => <li key={s}>{s}</li>)}</ul>
            <div className="skill-line" aria-hidden="true">
              <div className="skill-track">
                {[0, 1].map((copy) => (
                  <span className="skill-set" key={copy}>
                    {[...r.items, ...r.items].map((s, i) => (
                      <span className="skill" key={i}>{s}<i className="skill-sep" /></span>
                    ))}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
