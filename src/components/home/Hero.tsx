import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowDown, ArrowUpRight, Sparkles } from 'lucide-react';
import { SplitText } from '../SplitText';
import { Reveal } from '../Reveal';
import { Stamp } from '../Stamp';
import { img, srcSet } from '../../lib/images';
import { imageIds } from '../../lib/images';
import { gsap } from '../../lib/scroll';

export function Hero() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const ctx = gsap.context(() => {
      gsap.to('.hero__img', {
        yPercent: 7,
        ease: 'none',
        scrollTrigger: { trigger: ref.current, start: 'top top', end: 'bottom top', scrub: true },
      });
      gsap.to('.hero__caption', {
        y: -40,
        ease: 'none',
        scrollTrigger: { trigger: ref.current, start: 'top top', end: 'bottom top', scrub: true },
      });
      gsap.to('.hero__stamp', {
        y: 60,
        ease: 'none',
        scrollTrigger: { trigger: ref.current, start: 'top top', end: 'bottom top', scrub: true },
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section className="hero" ref={ref}>
      <span className="hero__ghost" aria-hidden="true">
        Aboli&rsquo;s
      </span>
      <div className="container hero__grid">
        <div className="hero__copy">
          <Reveal className="hero__eyebrow" y={16}>
            <span className="eyebrow">
              <Sparkles size={13} strokeWidth={1.4} />
              Artisan cake atelier · Est. 2018
            </span>
          </Reveal>

          <SplitText
            as="h1"
            className="hero__title"
            text="Cakes that feel like *celebrations*."
            stagger={0.07}
            delay={0.1}
          />

          <Reveal delay={0.35} className="hero__sub">
            <p>
              Small-batch cakes, sculpted by hand in our Mumbai atelier — for birthdays, vows, and all the
              beautiful in-between.
            </p>
          </Reveal>

          <Reveal delay={0.5} className="hero__cta">
            <Link to="/shop" className="btn btn--dark">
              Shop the collection
              <ArrowUpRight size={16} strokeWidth={1.5} />
            </Link>
            <Link to="/studio" className="btn btn--text">
              Design your cake
              <span className="btn--text__arrow">
                <ArrowUpRight size={15} strokeWidth={1.5} />
              </span>
            </Link>
          </Reveal>

          <Reveal delay={0.65} className="hero__meta">
            <span>Made to order</span>
            <i aria-hidden="true">&#10022;</i>
            <span>Eggless options</span>
            <i aria-hidden="true">&#10022;</i>
            <span>Pan-city delivery</span>
          </Reveal>
        </div>

        <div className="hero__visual">
          <div className="hero__frame" aria-hidden="true" />
          <div className="hero__arch">
            <img
              className="hero__img"
              src={img(imageIds.heroCake, 1200, 1500)}
              srcSet={srcSet(imageIds.heroCake, [700, 1000, 1400, 1800])}
              sizes="(max-width: 900px) 90vw, 46vw"
              alt="A three-tier ivory wedding cake dressed with blush garden roses"
              decoding="async"
            />
          </div>

          <Stamp className="hero__stamp" text="Handcrafted in small batches · Aboli's Tasty Treat · " />

          <div className="hero__caption">
            <span className="hero__caption-label">No. 01 — Atelier signature</span>
            <span className="hero__caption-name">Blush Bloom</span>
            <span className="hero__caption-note">Vanilla bean · rose buttercream · garden roses</span>
            <Link to="/shop/blush-bloom" className="hero__caption-link">
              View the cake <ArrowUpRight size={13} strokeWidth={1.5} />
            </Link>
          </div>

          <span className="hero__side" aria-hidden="true">
            HANDCRAFTED · MUMBAI · SINCE 2018
          </span>
        </div>
      </div>

      <div className="hero__scroll" aria-hidden="true">
        <span>Scroll to explore</span>
        <ArrowDown size={14} strokeWidth={1.4} />
      </div>
    </section>
  );
}
