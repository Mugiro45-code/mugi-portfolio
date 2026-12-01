import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { person } from '../data.js';

gsap.registerPlugin(ScrollTrigger);

const NAME = 'MUGILAN S';
const ZOOM_INTO = NAME.indexOf('I'); // the letter the scroll flies into

export default function Hero() {
  const root = useRef(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ctx = gsap.context(() => {
      if (reduced) {
        gsap.set('.hero-loader', { display: 'none' });
        return;
      }

      // Opening: counter → wipe → letters rise one by one.
      const n = { v: 0 };
      const count = root.current.querySelector('.hero-count');
      gsap.timeline()
        .to(n, { v: 100, duration: 0.8, ease: 'power2.inOut', onUpdate: () => (count.textContent = Math.round(n.v)) })
        .to('.hero-loader', { yPercent: -100, duration: 0.7, ease: 'expo.inOut' }, '+=0.05')
        .from('.hero-name .ch', { yPercent: 110, duration: 1.1, ease: 'expo.out', stagger: 0.045 }, '-=0.35')
        .from('.hero-top > *, .hero-line > *, .hero-actions > *, .hero-scroll', { y: 16, opacity: 0, duration: 0.7, ease: 'power3.out', stagger: 0.05 }, '-=0.8')
        .set('.hero-loader', { display: 'none' });

      // Scroll: fly into the stem of the "I" until it fills the screen with black.
      const name = root.current.querySelector('.hero-name');
      const letter = name.querySelectorAll('.mask')[ZOOM_INTO]; // the mask never moves during the opening
      let scale = 30;
      const measure = () => {
        gsap.set(name, { clearProps: 'transform' });
        const nr = name.getBoundingClientRect();
        const lr = letter.getBoundingClientRect();
        const fontSize = parseFloat(getComputedStyle(name).fontSize);
        const cx = lr.left + lr.width / 2;            // centre of the stem
        const cy = nr.top + nr.height / 2;            // middle of the capitals
        const stemW = lr.width * 0.7;                 // the ink of an "I" is most of its box
        const capH = fontSize * 0.72;
        // zoom straight in around the stem, where it already sits: big enough that the
        // stem reaches past every edge of the screen
        const W = window.innerWidth, H = window.innerHeight;
        scale = 1.15 * Math.max(Math.max(cx, W - cx) / (stemW / 2), Math.max(cy, H - cy) / (capH / 2));
        name.style.transformOrigin = `${cx - nr.left}px ${cy - nr.top}px`;
      };
      measure();

      const zoom = gsap.timeline({
        scrollTrigger: {
          trigger: root.current,
          start: 'top top',
          end: 'bottom bottom',
          scrub: true,
          invalidateOnRefresh: true,
          onRefreshInit: measure,
          // once scrolling starts: no letter hover, and the nav inverts against what passes behind it
          onUpdate: (self) => root.current.classList.toggle('is-zooming', self.progress > 0.002),
        },
      });
      document.fonts?.ready.then(() => ScrollTrigger.refresh());

      zoom
        .to('.hero-line, .hero-actions, .hero-scroll', { opacity: 0, y: -24, duration: 0.12, ease: 'none' }, 0)
        .to(name, { scale: () => scale, duration: 1, ease: 'power3.in' }, 0)
        // as the "I" swallows the screen, the black dissolves into the first project underneath
        .to('.hero-stage', { autoAlpha: 0, duration: 0.2, ease: 'power1.in' }, 0.78);

      // Development only: ?p=0.5 freezes the zoom at that point, for screenshots.
      const forced = import.meta.env.DEV ? parseFloat(new URLSearchParams(location.search).get('p')) : NaN;
      if (!Number.isNaN(forced)) {
        zoom.scrollTrigger.kill();
        gsap.delayedCall(2.6, () => { measure(); zoom.invalidate().progress(forced); root.current.classList.toggle('is-zooming', forced > 0); });
      }
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section className="hero" ref={root} aria-label="Introduction">
      <div className="hero-stage">
        <header className="hero-top">
          <a className="mark" href="#top">Mugilan S</a>
          <nav aria-label="Main">
            <a href="#work">Work</a>
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
          </nav>
          <p className="status"><i aria-hidden="true" />Open to freelance</p>
        </header>

        <div className="hero-center">
          <p className="hero-line">
            <span className="part">Full-stack engineer</span>
            <span className="dot" aria-hidden="true">·</span>
            <span className="part">Senior Associate, Technology at Bhumi</span>
          </p>
          <h1 className="hero-name" aria-label={person.name}>
            {NAME.split('').map((c, i) => (
              <span className="mask" key={i} aria-hidden="true">
                <span className="ch">{c === ' ' ? ' ' : c}</span>
              </span>
            ))}
          </h1>
          <div className="hero-actions">
            <a className="btn" href="#work">See the work</a>
            <a className="link" href="/project">Start a project</a>
          </div>
        </div>

        <p className="hero-scroll" aria-hidden="true">Scroll</p>
      </div>

      <div className="hero-loader" aria-hidden="true">
        <span className="hero-count">0</span>
      </div>
    </section>
  );
}
