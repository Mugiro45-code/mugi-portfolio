import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);
// Phones show and hide the address bar while scrolling; don't re-measure for that.
ScrollTrigger.config({ ignoreMobileResize: true });

let lenisRef = null;
// Scroll to a pixel position through Lenis when it is running, so two scrollers never fight.
export function scrollToY(y, { immediate = false, duration = 1.2 } = {}) {
  if (lenisRef) lenisRef.scrollTo(y, { immediate, duration, force: true });
  else window.scrollTo({ top: y, behavior: immediate ? 'auto' : 'smooth' });
}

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
    // wait until scrolling has stopped, so a re-measure never moves the page mid-scroll
    const later = () => { if (lenisRef?.isScrolling) t = setTimeout(later, 200); else ScrollTrigger.refresh(); };
    t = setTimeout(later, 250);
  });
  ro.observe(document.body);
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return () => { ro.disconnect(); clearTimeout(t); };
  const lenis = new Lenis({ lerp: 0.1, smoothWheel: true, wheelMultiplier: 1 });
  lenisRef = lenis;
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
    lenisRef = null;
  };
}
