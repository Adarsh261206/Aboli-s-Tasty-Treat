import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, CakeSlice, Palette, Sparkles } from 'lucide-react';
import { SplitText } from '../SplitText';
import { Reveal } from '../Reveal';
import { Stamp } from '../Stamp';
import { imageIds, img, srcSet } from '../../lib/images';

const steps = [
  { icon: CakeSlice, title: 'Choose', text: 'Occasion, shape, tiers and size.' },
  { icon: Palette, title: 'Design', text: 'Flavour, palette, finish and florals.' },
  { icon: Sparkles, title: 'Delight', text: 'A preview, a quote, and a cake made for you.' },
];

export function StudioFeature() {
  const reduce = useReducedMotion();
  return (
    <section className="studio-feature">
      <div className="container studio-feature__grid">
        <div className="studio-feature__copy">
          <Reveal>
            <span className="eyebrow">04 — The custom cake studio</span>
          </Reveal>
          <SplitText
            as="h2"
            className="studio-feature__title"
            text="Your imagination, our *creation*."
            stagger={0.06}
          />
          <Reveal delay={0.15}>
            <p className="studio-feature__lead">
              Not a form — a design studio. Move through seven considered steps, watch your cake take shape, and
              send the whole brief to us on WhatsApp.
            </p>
          </Reveal>

          <div className="studio-feature__steps">
            {steps.map((step, i) => (
              <Reveal key={step.title} delay={0.2 + i * 0.08} className="studio-step">
                <span className="studio-step__icon">
                  <step.icon size={17} strokeWidth={1.3} />
                </span>
                <div>
                  <span className="studio-step__title">{step.title}</span>
                  <span className="studio-step__text">{step.text}</span>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.45} className="studio-feature__cta">
            <Link to="/studio" className="btn btn--dark">
              Enter the cake studio
              <ArrowUpRight size={16} strokeWidth={1.5} />
            </Link>
            <span className="studio-feature__note">From &#8377;2,200 · 5 days&rsquo; notice</span>
          </Reveal>
        </div>

        <div className="studio-feature__visual">
          <div className="studio-feature__panel" aria-hidden="true" />
          <Reveal className="studio-feature__image" delay={0.1}>
            <img
              src={img(imageIds.pinkScoop, 1000, 1250)}
              srcSet={srcSet(imageIds.pinkScoop, [600, 900, 1200])}
              sizes="(max-width: 900px) 85vw, 40vw"
              alt="A blush pink celebration cake with a waffle cone crown and sprinkles"
              loading="lazy"
              decoding="async"
            />
          </Reveal>

          <motion.span
            className="studio-chip studio-chip--1"
            animate={reduce ? undefined : { y: [0, -10, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
          >
            <span className="studio-chip__dot" /> Occasion · Birthday
          </motion.span>
          <motion.span
            className="studio-chip studio-chip--2"
            animate={reduce ? undefined : { y: [0, 12, 0] }}
            transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
          >
            3 tiers · 6 inch
          </motion.span>
          <motion.span
            className="studio-chip studio-chip--3"
            animate={reduce ? undefined : { y: [0, -8, 0] }}
            transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
          >
            <span className="studio-chip__swatches">
              <i style={{ background: '#E7C8C0' }} />
              <i style={{ background: '#F7ECE5' }} />
              <i style={{ background: '#C58A7C' }} />
            </span>
            Blush &amp; Cream
          </motion.span>
          <motion.span
            className="studio-chip studio-chip--4"
            animate={reduce ? undefined : { y: [0, 9, 0] }}
            transition={{ duration: 7.4, repeat: Infinity, ease: 'easeInOut', delay: 1.2 }}
          >
            Fresh florals +
          </motion.span>

          <Stamp className="studio-feature__stamp" text="Design your own · Your imagination, our creation · " />
        </div>
      </div>
    </section>
  );
}
