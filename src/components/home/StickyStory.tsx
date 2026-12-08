import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { SplitText } from '../SplitText';
import { Reveal, EASE } from '../Reveal';
import { Stamp } from '../Stamp';
import { storyChapters } from '../../data/site';
import { imageIds, img, srcSet } from '../../lib/images';

const chapterYears = ['2018', '2020', 'Now'];

export function StickyStory() {
  const [active, setActive] = useState(0);
  const chapterRefs = useRef<Array<HTMLDivElement | null>>([]);

  useEffect(() => {
    const observers = chapterRefs.current.map((el, index) => {
      if (!el) return null;
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) setActive(index);
          });
        },
        { rootMargin: '-42% 0px -42% 0px', threshold: 0 },
      );
      observer.observe(el);
      return observer;
    });
    return () => observers.forEach((o) => o?.disconnect());
  }, []);

  return (
    <section className="story story--curated section" id="atelier-story">
      <div className="container">
        <header className="story__head">
          <Reveal>
            <span className="eyebrow">04 — Inside the atelier</span>
          </Reveal>
          <SplitText as="h2" className="story__title" text="From a home kitchen to your *celebrations*." />
          <Reveal className="story__head-note" delay={0.12}>
            <p>
              A two-person atelier in Bandra. One oven, one marble counter, and a great many ribbons. These are the
              three chapters that got us here.
            </p>
            <span className="chero__hand">two people, one oven, no shortcuts</span>
          </Reveal>
        </header>

        <div className="story__grid">
          <div className="story__visual">
            <div className="story__print">
              <span className="story__tape story__tape--a" aria-hidden="true" />
              <span className="story__tape story__tape--b" aria-hidden="true" />
              <div className="story__visual-inner">
                {storyChapters.map((chapter, i) => (
                  <motion.div
                    key={chapter.number}
                    className="story__image"
                    initial={false}
                    animate={{
                      opacity: active === i ? 1 : 0,
                      scale: active === i ? 1 : 1.04,
                    }}
                    transition={{ duration: 0.9, ease: EASE }}
                    aria-hidden={active !== i}
                  >
                    <img
                      src={img(chapter.image, 900, 1100)}
                      srcSet={srcSet(chapter.image, [500, 800, 1100])}
                      sizes="(max-width: 900px) 0px, 42vw"
                      alt={chapter.title}
                      loading="lazy"
                      decoding="async"
                    />
                  </motion.div>
                ))}
                <span className="story__counter" aria-hidden="true">
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={active}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -12 }}
                      transition={{ duration: 0.4 }}
                    >
                      0{active + 1}
                    </motion.span>
                  </AnimatePresence>
                  <i>/ 03</i>
                </span>
              </div>

              <div className="story__polaroid" aria-hidden="true">
                <img
                  src={img(imageIds.piping, 320, 250)}
                  srcSet={srcSet(imageIds.piping, [200, 400])}
                  sizes="150px"
                  alt=""
                  loading="lazy"
                />
                <span>the first kitchen · 2018</span>
              </div>

              <Stamp className="story__stamp" text="Inside the atelier · Since 2018 · " />
            </div>
            <span className="story__visual-caption">Plate 01 — it began with one cake.</span>
          </div>

          <div className="story__chapters">
            {storyChapters.map((chapter, i) => (
              <div
                key={chapter.number}
                className={`story__chapter ${active === i ? 'is-active' : ''}`}
                ref={(el) => {
                  chapterRefs.current[i] = el;
                }}
              >
                <div className="story__chapter-meta">
                  <span>Chapter 0{i + 1}</span>
                  <span>{chapterYears[i]}</span>
                </div>
                <span className="story__chapter-num">{chapter.number}</span>
                <h3>{chapter.title}</h3>
                <p>{chapter.body}</p>
                <div className="story__mobile-img">
                  <img
                    src={img(chapter.image, 700, 850)}
                    srcSet={srcSet(chapter.image, [400, 700, 900])}
                    sizes="90vw"
                    alt={chapter.title}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              </div>
            ))}
            <Reveal className="story__closing">
              <span className="chero__hand">— still baking, still by hand.</span>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
