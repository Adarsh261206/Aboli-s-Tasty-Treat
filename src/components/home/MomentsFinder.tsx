import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion, useMotionValue, useSpring } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { occasionTiles } from '../../data/site';
import { img, srcSet } from '../../lib/images';
import { SplitText } from '../SplitText';
import { Reveal, EASE } from '../Reveal';

export function MomentsFinder() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState<number | null>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 170, damping: 24, mass: 0.35 });
  const springY = useSpring(y, { stiffness: 170, damping: 24, mass: 0.35 });

  const handleMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (reduce) return;
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return;
    const localX = event.clientX - rect.left;
    const localY = event.clientY - rect.top;
    const maxX = Math.max(0, rect.width - 300);
    x.set(Math.max(0, Math.min(maxX, localX - 140)));
    y.set(Math.max(0, Math.min(rect.height - 360, localY - 180)));
  };

  const current = active !== null ? occasionTiles[active] : null;

  return (
    <section className={`moments ${reduce ? 'is-static' : ''}`}>
      <div className="container">
        <header className="moments__head">
          <Reveal>
            <span className="eyebrow">02 — Shop by the occasion</span>
          </Reveal>
          <SplitText
            as="h2"
            className="moments__title"
            text="For birthdays, vows, and *quiet Tuesdays*."
          />
          <Reveal className="moments__aside" delay={0.12}>
            <p>Tell us the moment — we&rsquo;ll find the cake. Or start from nothing at all in the studio.</p>
            <span className="moments__hint">
              Hover a moment <ArrowDownRight size={13} strokeWidth={1.5} />
            </span>
          </Reveal>
        </header>

        <div
          className="moments__stage"
          ref={stageRef}
          onMouseMove={handleMove}
          onMouseLeave={() => setActive(null)}
        >
          <div className="moments__list">
            {occasionTiles.map((tile, index) => (
              <Link
                key={tile.name}
                to={`/shop?occasion=${encodeURIComponent(tile.occasion)}`}
                className={`moment ${active === index ? 'is-active' : ''}`}
                onMouseEnter={() => setActive(index)}
                onFocus={() => setActive(index)}
                onBlur={() => setActive(null)}
              >
                <span className="moment__num">0{index + 1}</span>
                <span className="moment__thumb" aria-hidden="true">
                  <img src={img(tile.image, 180, 220)} alt="" loading="lazy" />
                </span>
                <span className="moment__name">{tile.name}</span>
                <span className="moment__note">{tile.note}</span>
                <span className="moment__arrow" aria-hidden="true">
                  <ArrowUpRight size={15} strokeWidth={1.4} />
                </span>
              </Link>
            ))}
          </div>

          {!reduce && (
            <AnimatePresence>
              {current && (
                <motion.div
                  className="moments__float"
                  style={{ x: springX, y: springY }}
                  initial={{ opacity: 0, scale: 0.92, rotate: -4 }}
                  animate={{ opacity: 1, scale: 1, rotate: -3 }}
                  exit={{ opacity: 0, scale: 0.94, rotate: -2 }}
                  transition={{ duration: 0.35, ease: EASE }}
                  aria-hidden="true"
                >
                  <div className="moments__float-media">
                    <AnimatePresence mode="wait">
                      <motion.img
                        key={current.name}
                        src={img(current.image, 600, 760)}
                        srcSet={srcSet(current.image, [400, 600, 900])}
                        sizes="280px"
                        alt=""
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        loading="lazy"
                      />
                    </AnimatePresence>
                  </div>
                  <span className="moments__float-label">
                    {current.name} <em>{current.note}</em>
                  </span>
                </motion.div>
              )}
            </AnimatePresence>
          )}
        </div>
      </div>
    </section>
  );
}
