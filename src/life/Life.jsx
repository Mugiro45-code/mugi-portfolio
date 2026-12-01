import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { featured, honours, service } from './life.js';
gsap.registerPlugin(ScrollTrigger);

const Title = ({ words, cls }) => (
  <>{words.map((w) => <span className="xt-mask" key={w}><span className={'xt-word ' + (cls || '')}>{w}</span></span>)}</>
);

// Dark section: the award up front, a list of recognition, then volunteering.
export default function Life() {
  const root = useRef(null);
  const [hover, setHover] = useState(-1);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ctx = gsap.context(() => {
      if (!reduced) {
        gsap.utils.toArray('.life-title').forEach((t) => gsap.from(t.querySelectorAll('.xt-word'), {
          yPercent: 110, duration: 1.2, ease: 'expo.out', stagger: 0.07, scrollTrigger: { trigger: t, start: 'top 85%' },
        }));
        gsap.utils.toArray('.life-reveal').forEach((el) => gsap.from(el, {
          clipPath: 'inset(100% 0 0 0)', duration: 1.4, ease: 'expo.inOut', scrollTrigger: { trigger: el, start: 'top 85%' },
        }));
        gsap.utils.toArray('.life-reveal img').forEach((img) => gsap.fromTo(img, { yPercent: -8, scale: 1.15 }, {
          yPercent: 8, scale: 1.15, ease: 'none', scrollTrigger: { trigger: img.parentElement, start: 'top bottom', end: 'bottom top', scrub: true },
        }));
        gsap.utils.toArray('.life-fade').forEach((el) => gsap.from(el.children, {
          y: 28, opacity: 0, duration: 0.9, ease: 'power3.out', stagger: 0.07, scrollTrigger: { trigger: el, start: 'top 85%' },
        }));
        gsap.from('.honour-line', {
          scaleX: 0, duration: 1.1, ease: 'expo.inOut', stagger: 0.08, scrollTrigger: { trigger: '.honours', start: 'top 80%' },
        });
      }

    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section className="life" id="life" ref={root} aria-labelledby="life-title">
      <header className="life-head">
        <p className="life-label">/Achievements and volunteering</p>
        <h2 className="life-title" id="life-title"><Title words={['Beyond', 'the', 'code']} /></h2>
      </header>

      <article className="feat">
        <figure className="feat-media life-reveal">
          <img src={featured.img} alt={featured.alt} loading="lazy" />
        </figure>
        <div className="feat-body life-fade">
          <p className="life-kicker">{featured.org} · {featured.year}</p>
          <h3 className="feat-title">{featured.title}</h3>
          <p className="feat-text">{featured.text}</p>
        </div>
      </article>

      <div className="honours-wrap">
        <h3 className="life-sub">Recognition</h3>
        <ul className="honours" onPointerLeave={() => setHover(-1)}>
          {honours.map((h, i) => (
            <li key={h.title} className={'honour' + (hover === i ? ' on' : '') + (hover >= 0 && hover !== i ? ' dim' : '')} onPointerEnter={() => setHover(i)}>
              <i className="honour-line" aria-hidden="true" />
              <span className="honour-year">{h.year}</span>
              <span className="honour-title">{h.title}</span>
              <span className="honour-org">{h.org}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="vol">
        <h3 className="life-title life-title-sm"><Title words={['Volunteering', 'since', '2022']} /></h3>
        {service.map((s, i) => (
          <article className={'vol-row' + (i % 2 ? ' flip' : '')} key={s.name}>
            <div className={'vol-media n' + s.imgs.length}>
              {s.imgs.map((im) => (
                <figure className="life-reveal" key={im.src}><img src={im.src} alt={im.alt} loading="lazy" /></figure>
              ))}
            </div>
            <div className="vol-body life-fade">
              <p className="vol-top">
                {s.logo && <span className="vol-logo"><img src={s.logo} alt={`${s.name} logo`} /></span>}
                <span className="life-kicker">{s.when}</span>
              </p>
              <h4 className="vol-name">{s.name}</h4>
              <p className="vol-role">{s.role}</p>
              <p className="vol-text">{s.text}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
