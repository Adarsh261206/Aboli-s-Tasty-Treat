import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Star } from 'lucide-react';
import { SplitText } from '../SplitText';
import { Reveal, EASE } from '../Reveal';
import { testimonials } from '../../data/site';
import { img } from '../../lib/images';

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (paused || reduce) return undefined;
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % testimonials.length);
    }, 7000);
    return () => window.clearInterval(timer);
  }, [paused, reduce]);

  const go = (dir: number) => {
    setIndex((prev) => (prev + dir + testimonials.length) % testimonials.length);
  };

  const current = testimonials[index];

  return (
    <section
      className="guestbook"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="container guestbook__grid">
        <div className="guestbook__intro">
          <Reveal>
            <span className="eyebrow">07 — The guest book</span>
          </Reveal>
          <SplitText as="h2" className="guestbook__title" text="Notes from our *table*." />
          <Reveal delay={0.12}>
            <p className="guestbook__lede">
              A few pages from the little book we keep in the studio — written by the people who took a cake home.
            </p>
          </Reveal>
          <Reveal delay={0.2} className="guestbook__stars" aria-label="Five out of five stars">
            {[0, 1, 2, 3, 4].map((star) => (
              <Star key={star} size={12} strokeWidth={1.2} fill="currentColor" />
            ))}
            <span>4.9 average · 500+ notes</span>
          </Reveal>

          <Reveal delay={0.28} className="guestbook__controls">
            <button type="button" className="round-btn" onClick={() => go(-1)} aria-label="Previous testimonial">
              <ArrowLeft size={15} strokeWidth={1.4} />
            </button>
            <div className="guestbook__dots" role="tablist" aria-label="Testimonials">
              {testimonials.map((testimonial, i) => (
                <button
                  key={testimonial.name}
                  type="button"
                  className={`guestbook__dot ${i === index ? 'is-active' : ''}`}
                  onClick={() => setIndex(i)}
                  aria-label={`Show testimonial from ${testimonial.name}`}
                  aria-selected={i === index}
                  role="tab"
                />
              ))}
            </div>
            <button type="button" className="round-btn" onClick={() => go(1)} aria-label="Next testimonial">
              <ArrowRight size={15} strokeWidth={1.4} />
            </button>
          </Reveal>

          <Reveal delay={0.34}>
            <span className="guestbook__hint">torn from the guest book, with permission</span>
          </Reveal>
        </div>

        <div className="guestbook__stack">
          <span className="guestbook__sheet guestbook__sheet--3" aria-hidden="true" />
          <span className="guestbook__sheet guestbook__sheet--2" aria-hidden="true" />
          <span className="guestbook__sheet guestbook__sheet--1" aria-hidden="true" />
          <div className="guestbook__card">
            <span className="guestbook__tape" aria-hidden="true" />
            <div className="guestbook__card-head">
              <span>Guest book</span>
              <span>No. 0{index + 1}</span>
            </div>
            <div className="guestbook__quote-wrap">
              <AnimatePresence mode="wait">
                <motion.blockquote
                  key={index}
                  className="guestbook__quote"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.55, ease: EASE }}
                >
                  <p>&ldquo;{current.quote}&rdquo;</p>
                  <footer>
                    <img src={img(current.avatar, 120, 120)} alt="" loading="lazy" />
                    <div>
                      <cite>{current.name}</cite>
                      <span>{current.role}</span>
                    </div>
                  </footer>
                </motion.blockquote>
              </AnimatePresence>
            </div>
            <div className="guestbook__card-foot">
              <span className="chero__hand">with love, from Mumbai</span>
              <span className="guestbook__seal" aria-hidden="true">
                A
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
