import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { SplitText } from '../SplitText';
import { Reveal } from '../Reveal';
import { galleryItems } from '../../data/site';
import { img, srcSet } from '../../lib/images';

const items = [...galleryItems.slice(0, 8)];

export function GalleryStrip() {
  return (
    <section className="gallery-strip">
      <div className="container gallery-strip__head">
        <div>
          <Reveal>
            <span className="eyebrow">06 — The archive</span>
          </Reveal>
          <SplitText as="h2" className="gallery-strip__title" text="Made for your *moments*." />
        </div>
        <Reveal className="gallery-strip__aside" delay={0.1}>
          <p>One roll from the studio archive — cakes that left here and found a table, a party, a person.</p>
          <Link to="/gallery" className="link-line">
            Explore the gallery <ArrowUpRight size={14} strokeWidth={1.5} />
          </Link>
        </Reveal>
      </div>

      <div className="gallery-marquee">
        <div className="gallery-marquee__track">
          {[...items, ...items].map((item, i) => (
            <figure className="gcard" key={`${item.caption}-${i}`}>
              <div className="gcard__media">
                <span className="gcard__num">{String((i % items.length) + 1).padStart(2, '0')}</span>
                <img
                  src={img(item.image, 600, 750)}
                  srcSet={srcSet(item.image, [400, 600, 900])}
                  sizes="300px"
                  alt={item.caption}
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <figcaption>{item.caption}</figcaption>
            </figure>
          ))}
        </div>
      </div>

      <div className="container gallery-strip__foot">
        <span className="gallery-strip__hint">Hover to pause · {galleryItems.length} moments archived</span>
        <Link to="/gallery" className="btn btn--ghost">
          View all creations <ArrowUpRight size={15} strokeWidth={1.5} />
        </Link>
      </div>
    </section>
  );
}
