import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from 'lucide-react';
import { galleryItems } from '../data/site';
import { img, srcSet } from '../lib/images';
import { SplitText } from '../components/SplitText';
import { Reveal } from '../components/Reveal';
import { EASE } from '../components/Reveal';
import { lockScroll, unlockScroll } from '../lib/scroll';
import { usePageTitle } from '../lib/usePageTitle';

export function Gallery() {
  usePageTitle('Gallery');
  const [selected, setSelected] = useState<number | null>(null);

  const close = () => setSelected(null);
  const prev = () => setSelected((s) => (s === null ? null : (s - 1 + galleryItems.length) % galleryItems.length));
  const next = () => setSelected((s) => (s === null ? null : (s + 1) % galleryItems.length));

  useEffect(() => {
    if (selected === null) return undefined;
    lockScroll();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') prev();
      if (e.key === 'ArrowRight') next();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      unlockScroll();
      window.removeEventListener('keydown', onKey);
    };
  }, [selected]);

  const current = selected !== null ? galleryItems[selected] : null;

  return (
    <div className="gallery-page">
      <section className="page-head">
        <div className="container">
          <Reveal>
            <span className="eyebrow">The archive · Real celebrations</span>
          </Reveal>
          <SplitText as="h1" className="page-head__title" text="Real celebrations, in *bloom*." />
          <div className="page-head__bottom">
            <Reveal delay={0.15}>
              <p>
                A small archive of cakes that left the studio and found their moment — birthdays, weddings, quiet
                Tuesdays and everything in between.
              </p>
            </Reveal>
            <Reveal delay={0.25} className="page-head__meta">
              <span>{galleryItems.length} moments</span>
              <span>·</span>
              <span>Updated monthly</span>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="gallery-body container">
        <div className="gallery-masonry">
          {galleryItems.map((item, i) => (
            <Reveal key={item.caption} delay={(i % 4) * 0.05} className="gallery-item-wrap">
              <button
                type="button"
                className={`gallery-item gallery-item--${item.ratio}`}
                onClick={() => setSelected(i)}
                aria-label={`Open ${item.caption}`}
              >
                <img
                  src={img(item.image, 900, item.ratio === 'square' ? 900 : item.ratio === 'wide' ? 700 : 1200)}
                  srcSet={srcSet(item.image, [400, 700, 1000, 1400])}
                  sizes="(max-width: 700px) 90vw, 30vw"
                  alt={item.caption}
                  loading="lazy"
                  decoding="async"
                />
                <span className="gallery-item__overlay">
                  <span className="gallery-item__caption">{item.caption}</span>
                  <span className="gallery-item__icon">
                    <ArrowUpRight size={16} strokeWidth={1.4} />
                  </span>
                </span>
              </button>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="gallery-cta">
        <div className="container gallery-cta__inner">
          <div>
            <span className="eyebrow">Your celebration next</span>
            <h2>
              Let&rsquo;s make something <em>worth photographing.</em>
            </h2>
          </div>
          <div className="gallery-cta__actions">
            <Link to="/studio" className="btn btn--dark">
              Design your cake <ArrowUpRight size={16} strokeWidth={1.5} />
            </Link>
            <Link to="/shop" className="btn btn--ghost">
              Shop the collection
            </Link>
          </div>
        </div>
      </section>

      {createPortal(
        <AnimatePresence>
          {current && (
            <motion.div
              className="lightbox"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35 }}
              role="dialog"
              aria-modal="true"
              aria-label={current.caption}
            >
              <button type="button" className="lightbox__backdrop" onClick={close} aria-label="Close image" />
              <button type="button" className="lightbox__close" onClick={close} aria-label="Close gallery">
                <X size={20} strokeWidth={1.4} />
              </button>
              <button type="button" className="lightbox__nav lightbox__nav--prev" onClick={prev} aria-label="Previous image">
                <ArrowLeft size={20} strokeWidth={1.4} />
              </button>
              <motion.figure
                className="lightbox__figure"
                key={current.image}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.5, ease: EASE }}
              >
                <img src={img(current.image, 1600)} alt={current.caption} />
                <figcaption>
                  <span>{current.caption}</span>
                  <span>
                    {(selected ?? 0) + 1} / {galleryItems.length}
                  </span>
                </figcaption>
              </motion.figure>
              <button type="button" className="lightbox__nav lightbox__nav--next" onClick={next} aria-label="Next image">
                <ArrowRight size={20} strokeWidth={1.4} />
              </button>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body,
      )}
    </div>
  );
}
