import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

// Smooth scroll on GSAP's clock, so ScrollTrigger and Lenis never disagree.
export function initSmooth() {
  // Re-measure every scroll animation whenever the page's height changes (images, fonts, edits),
  // so no section works from stale positions.
  let t = 0, lastH = document.documentElement.scrollHeight;
  const ro = new ResizeObserver(() => {
    const h = document.documentElement.scrollHeight;
    if (h === lastH) return;
    lastH = h;
    clearTimeout(t);
    t = setTimeout(() => ScrollTrigger.refresh(), 150);
  });
  ro.observe(document.body);
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return () => { ro.disconnect(); clearTimeout(t); };
  const lenis = new Lenis({ lerp: 0.085, smoothWheel: true });
  lenis.on('scroll', ScrollTrigger.update);
  const tick = (t) => lenis.raf(t * 1000);
  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);

  const onClick = (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const id = a.getAttribute('href');
    const el = id === '#top' ? 0 : document.querySelector(id);
    if (el === null) return;
    e.preventDefault();
    lenis.scrollTo(el, { duration: 1.6 });
  };
  document.addEventListener('click', onClick);
  return () => {
    ro.disconnect(); clearTimeout(t);
    gsap.ticker.remove(tick);
    document.removeEventListener('click', onClick);
    lenis.destroy();
  };
}
