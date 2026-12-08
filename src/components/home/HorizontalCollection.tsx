import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { galleryItems } from '../../data/site';
import { img, srcSet } from '../../lib/images';
import { gsap, ScrollTrigger } from '../../lib/scroll';

const items = galleryItems.slice(0, 6);

export function HorizontalCollection() {
  const sectionRef = useRef<HTMLElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
      const track = trackRef.current;
      const section = sectionRef.current;
      const inner = innerRef.current;
      if (!track || !section || !inner) return;

      const distance = () => Math.max(0, track.scrollWidth - window.innerWidth + 80);

      const tween = gsap.to(track, {
        x: () => -distance(),
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: () => `+=${distance()}`,
          pin: inner,
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (barRef.current) barRef.current.style.transform = `scaleX(${self.progress})`;
          },
        },
      });

      return () => {
        tween.scrollTrigger?.kill();
        tween.kill();
      };
    });
    ScrollTrigger.refresh();
    return () => mm.revert();
  }, []);

  return (
    <section className="hsection" ref={sectionRef}>
      <div className="hsection__inner" ref={innerRef}>
        <div className="container hsection__head">
          <div>
            <span className="eyebrow">02 — From the atelier</span>
            <h2 className="hsection__title">A closer look.</h2>
          </div>
          <Link to="/gallery" className="link-line">
            See the full gallery <ArrowUpRight size={14} strokeWidth={1.5} />
          </Link>
        </div>

        <div className="htrack" ref={trackRef}>
          {items.map((item, i) => (
            <figure className="hcard" key={`${item.caption}-${i}`}>
              <div className="hcard__media">
                <img
                  src={img(item.image, 900, 1100)}
                  srcSet={srcSet(item.image)}
                  sizes="(max-width: 1024px) 80vw, 38vw"
                  alt={item.caption}
                  loading="lazy"
                  decoding="async"
                />
                <span className="hcard__index">0{i + 1}</span>
              </div>
              <figcaption className="hcard__caption">
                <span>{item.caption.split('·')[0]}</span>
                <span className="hcard__note">{item.caption.split('·')[1]}</span>
              </figcaption>
            </figure>
          ))}
          <div className="hcard hcard--end">
            <div className="hcard__end">
              <span className="eyebrow">The full collection</span>
              <p>Thirty cakes, one small kitchen.</p>
              <Link to="/shop" className="btn btn--ghost">
                Browse the shop <ArrowUpRight size={15} strokeWidth={1.5} />
              </Link>
            </div>
          </div>
        </div>

        <div className="container hsection__foot">
          <span className="hsection__hint">Drag or scroll</span>
          <span className="hprogress">
            <span ref={barRef} className="hprogress__bar" />
          </span>
        </div>
      </div>
    </section>
  );
}
