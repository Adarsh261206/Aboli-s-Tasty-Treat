import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { SplitText } from '../SplitText';
import { Reveal } from '../Reveal';
import { occasionTiles } from '../../data/site';
import { img, srcSet } from '../../lib/images';

export function Occasions() {
  return (
    <section className="occasions section">
      <div className="container">
        <header className="occasions__head">
          <div>
            <Reveal>
              <span className="eyebrow">03 — Shop by occasion</span>
            </Reveal>
            <SplitText as="h2" className="occasions__title" text="For every kind of *moment*." />
          </div>
          <Reveal className="occasions__aside" delay={0.1}>
            <p>
              Tell us the occasion and we&rsquo;ll find the cake. Or start from scratch in the studio — either way,
              it will be yours.
            </p>
          </Reveal>
        </header>

        <div className="occ-grid">
          {occasionTiles.map((tile, i) => (
            <Reveal key={tile.name} delay={i * 0.08} className="occ-tile-wrap">
              <Link to={`/shop?occasion=${encodeURIComponent(tile.occasion)}`} className="occ-tile">
                <span className="occ-tile__num">0{i + 1}</span>
                <span className="occ-tile__media arch">
                  <img
                    src={img(tile.image, 700, 900)}
                    srcSet={srcSet(tile.image, [400, 700, 1000])}
                    sizes="(max-width: 700px) 45vw, 22vw"
                    alt={tile.name}
                    loading="lazy"
                    decoding="async"
                  />
                </span>
                <span className="occ-tile__row">
                  <span className="occ-tile__name">{tile.name}</span>
                  <span className="occ-tile__arrow">
                    <ArrowUpRight size={16} strokeWidth={1.4} />
                  </span>
                </span>
                <span className="occ-tile__note">{tile.note}</span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
