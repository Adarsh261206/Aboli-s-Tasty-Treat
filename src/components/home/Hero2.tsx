import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { imageIds, img, srcSet } from '../../lib/images';
import { EASE } from '../Reveal';
import { gsap } from '../../lib/scroll';

function Butterfly() {
  return (
    <svg viewBox="0 0 62 48" aria-hidden="true">
      <path
        d="M31 25C20 10 7 8 4 17c-3 10 11 16 26 12"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <path
        d="M31 25c11-15 24-17 27-8 3 10-11 16-26 12"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <path d="M31 21c-1 8-1 15 1 22" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
      <path d="M31 18c-4-5-6-8-6-12M31 18c4-5 6-8 6-12" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
    </svg>
  );
}

function Flourish() {
  return (
    <svg viewBox="0 0 320 26" fill="none" aria-hidden="true">
      <path
        d="M2 13c33-9 57 9 86 0s54-9 80 0 52 9 80 0 43 4 70 0"
        stroke="currentColor"
        strokeWidth="0.9"
        strokeLinecap="round"
      />
      <path
        d="M160 3c-7 6-7 14 0 20 7-6 7-14 0-20Z"
        stroke="currentColor"
        strokeWidth="0.9"
      />
      <circle cx="160" cy="13" r="2.2" fill="currentColor" />
      <circle cx="52" cy="13" r="1.6" fill="currentColor" />
      <circle cx="268" cy="13" r="1.6" fill="currentColor" />
    </svg>
  );
}

function Sprig({ className = '' }: { className?: string }) {
  return (
    <svg className={`hero-ref__sprig ${className}`} viewBox="0 0 150 230" fill="none" aria-hidden="true">
      <path
        d="M18 224C52 178 74 126 104 24"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <path d="M57 168c-22-11-31-29-24-45 20 7 29 25 24 45Z" stroke="currentColor" strokeWidth="1" />
      <path d="M72 132c24-8 38-25 34-43-22 4-35 22-34 43Z" stroke="currentColor" strokeWidth="1" />
      <path d="M84 94c-20-10-28-27-22-42 19 7 27 24 22 42Z" stroke="currentColor" strokeWidth="1" />
      <path d="M98 56c19-7 30-20 28-35-17 3-27 18-28 35Z" stroke="currentColor" strokeWidth="1" />
      <circle cx="104" cy="25" r="3" fill="currentColor" />
    </svg>
  );
}

export function Hero2() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const ctx = gsap.context(() => {
      gsap.to('.hero-ref__arch img', {
        yPercent: 9,
        ease: 'none',
        scrollTrigger: { trigger: ref.current, start: 'top top', end: 'bottom top', scrub: true },
      });
      gsap.to('.hero-ref__arc', {
        y: 34,
        ease: 'none',
        scrollTrigger: { trigger: ref.current, start: 'top top', end: 'bottom top', scrub: true },
      });
      gsap.to('.hero-ref__copy', {
        y: -26,
        ease: 'none',
        scrollTrigger: { trigger: ref.current, start: 'top top', end: 'bottom top', scrub: true },
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section className="hero-ref" ref={ref}>
      <div className="hero-ref__panel">
        <Sprig className="hero-ref__sprig--left" />
        <Sprig className="hero-ref__sprig--right" />

        <div className="hero-ref__inner">
          <div className="hero-ref__copy">
            <motion.h1
              className="hero-ref__title"
              initial={reduce ? false : 'hidden'}
              animate="show"
              variants={{ hidden: {}, show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } } }}
            >
              <span className="hero-ref__line">
                <motion.span
                  className="hero-ref__line-inner"
                  variants={{ hidden: { y: '115%' }, show: { y: '0%', transition: { duration: 0.95, ease: EASE } } }}
                >
                  Handcrafted Cakes
                </motion.span>
              </span>
              <span className="hero-ref__line">
                <motion.span
                  className="hero-ref__line-inner"
                  variants={{ hidden: { y: '115%' }, show: { y: '0%', transition: { duration: 0.95, ease: EASE } } }}
                >
                  Made With Love
                  <span className="hero-ref__butterfly">
                    <Butterfly />
                  </span>
                </motion.span>
              </span>
            </motion.h1>

            <motion.div
              className="hero-ref__flourish"
              initial={reduce ? false : { opacity: 0, scaleX: 0.7 }}
              animate={{ opacity: 1, scaleX: 1 }}
              transition={{ duration: 0.8, delay: 0.24, ease: EASE }}
            >
              <Flourish />
            </motion.div>

            <motion.p
              className="hero-ref__sub"
              initial={reduce ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.3, ease: EASE }}
            >
              For your sweetest moments — because every celebration deserves something beautiful.
            </motion.p>

            <motion.p
              className="hero-ref__desc"
              initial={reduce ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.38, ease: EASE }}
            >
              Indulge in our signature <strong>Butter Pound Cake</strong>. Made with the finest ingredients, by
              hand, in small batches.
            </motion.p>

            <motion.div
              className="hero-ref__actions"
              initial={reduce ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.46, ease: EASE }}
            >
              <Link to="/shop" className="pastel-btn pastel-btn--lilac">
                Order now
              </Link>
              <Link to="/gallery" className="pastel-btn pastel-btn--pink">
                View gallery
              </Link>
            </motion.div>
          </div>

          <motion.div
            className="hero-ref__visual"
            initial={reduce ? false : { opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.12, ease: EASE }}
          >
            <span className="hero-ref__glow" aria-hidden="true" />
            <div className="hero-ref__arch">
              <img
                src={img(imageIds.heroCake, 1200, 1500)}
                srcSet={srcSet(imageIds.heroCake, [700, 1000, 1400])}
                sizes="(max-width: 980px) 70vw, 34vw"
                alt="A three-tier ivory cake dressed with blush garden roses"
                decoding="async"
              />
            </div>
            <svg className="hero-ref__arc" viewBox="0 0 700 700" aria-hidden="true">
              <defs>
                <path id="hero-ref-arc" d="M60 450C70 180 210 38 350 38C490 38 630 180 640 450" fill="none" />
              </defs>
              <text className="hero-ref__arc-text" textAnchor="middle">
                <textPath href="#hero-ref-arc" startOffset="50%">
                  INDULGE IN SWEET ELEGANCE
                </textPath>
              </text>
            </svg>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
