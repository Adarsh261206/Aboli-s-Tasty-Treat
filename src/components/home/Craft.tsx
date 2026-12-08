import { useEffect, useRef } from 'react';
import { SplitText } from '../SplitText';
import { Reveal } from '../Reveal';
import { craftSteps, journalNotes } from '../../data/site';
import { imageIds, img, srcSet } from '../../lib/images';
import { gsap } from '../../lib/scroll';

export function Craft() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.craft__img',
        { yPercent: -6 },
        {
          yPercent: 6,
          ease: 'none',
          scrollTrigger: { trigger: '.craft__visual', start: 'top bottom', end: 'bottom top', scrub: true },
        },
      );
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section className="craft" ref={ref}>
      <div className="container">
        <header className="craft__head">
          <Reveal>
            <span className="eyebrow eyebrow--light">05 — The making</span>
          </Reveal>
          <SplitText as="h2" className="craft__title" text="From crumb to *creation*." />
          <Reveal className="craft__intro" delay={0.15}>
            <p>
              Four slow steps, one pair of hands. We do not rush a cake — the waiting is part of the flavour.
            </p>
          </Reveal>
        </header>

        <div className="craft__grid">
          <div className="craft__visual">
            <div className="craft__img-wrap">
              <img
                className="craft__img"
                src={img(imageIds.kneading, 900, 1200)}
                srcSet={srcSet(imageIds.kneading, [500, 800, 1100])}
                sizes="(max-width: 900px) 90vw, 40vw"
                alt="Hands kneading dough on a flour-dusted work surface"
                loading="lazy"
                decoding="async"
              />
            </div>
            <span className="craft__visual-caption">By hand, every morning.</span>
          </div>

          <div className="craft__steps">
            {craftSteps.map((step, i) => (
              <Reveal key={step.number} delay={i * 0.06} className="craft__step">
                <span className="craft__step-num">{step.number}</span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <div className="craft__stats">
          {journalNotes.map((note, i) => (
            <Reveal key={note.label} delay={i * 0.06} className="craft__stat">
              <span className="craft__stat-label">{note.label}</span>
              <span className="craft__stat-value">{note.value}</span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
