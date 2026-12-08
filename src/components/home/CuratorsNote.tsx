import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { SplitText } from '../SplitText';
import { Reveal } from '../Reveal';
import { imageIds, img, srcSet } from '../../lib/images';

export function CuratorsNote() {
  return (
    <section className="note-strip" id="atelier-note">
      <div className="container note-strip__grid">
        <div className="note-strip__copy">
          <Reveal>
            <span className="eyebrow">A note from the atelier</span>
          </Reveal>
          <SplitText
            as="h2"
            className="note-strip__title"
            text="We don’t keep a menu. We keep a *conversation*."
          />
          <Reveal delay={0.1}>
            <p>
              Every cake starts with a person, a memory and usually a colour. From there we sketch, source and
              sculpt — in small batches, without shortcuts, until it feels like it could only belong to you.
            </p>
          </Reveal>
          <Reveal delay={0.18} className="note-strip__values">
            <span>Small batch</span>
            <span>Hand-finished</span>
            <span>Made to order</span>
            <span>Bandra, Mumbai</span>
          </Reveal>
          <Reveal delay={0.24}>
            <Link to="/story" className="link-line">
              Read the atelier story <ArrowUpRight size={14} strokeWidth={1.5} />
            </Link>
          </Reveal>
        </div>

        <Reveal className="note-card" delay={0.14}>
          <span className="note-card__label">From Aboli&rsquo;s notebook</span>
          <p className="note-card__text">
            &ldquo;A cake should feel like it was made only for the person cutting it. That is the whole brief.&rdquo;
          </p>
          <span className="note-card__sig">— Aboli</span>
          <span className="note-card__meta">Bandra · 2018 — now</span>
          <div className="note-card__photo" aria-hidden="true">
            <img
              src={img(imageIds.berryTier, 300, 260)}
              srcSet={srcSet(imageIds.berryTier, [200, 400])}
              sizes="120px"
              alt=""
              loading="lazy"
            />
            <span>the 6am ritual</span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
