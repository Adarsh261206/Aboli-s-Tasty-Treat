import { Instagram as InstagramIcon } from 'lucide-react';
import { SplitText } from '../SplitText';
import { Reveal } from '../Reveal';
import { instagramGrid } from '../../data/site';
import { img, srcSet } from '../../lib/images';

export function Instagram() {
  return (
    <section className="instagram section">
      <div className="container">
        <header className="instagram__head">
          <div>
            <Reveal>
              <span className="eyebrow">08 — From the feed</span>
            </Reveal>
            <SplitText as="h2" className="instagram__title" text="Sugar, in *real time*." />
          </div>
          <Reveal className="instagram__aside" delay={0.1}>
            <p>@abolis.tastytreat</p>
            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noreferrer"
              className="link-line"
            >
              Follow along <InstagramIcon size={14} strokeWidth={1.5} />
            </a>
          </Reveal>
        </header>

        <div className="insta-grid">
          {instagramGrid.map((image, i) => (
            <Reveal key={`${image}-${i}`} delay={i * 0.05} className="insta-item">
              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noreferrer"
                className="insta-tile"
                aria-label="View this cake on Instagram"
              >
                <img
                  src={img(image, 600, 600)}
                  srcSet={srcSet(image, [300, 600, 900])}
                  sizes="(max-width: 700px) 45vw, 16vw"
                  alt="A cake from the Aboli's Tasty Treat Instagram feed"
                  loading="lazy"
                  decoding="async"
                />
                <span className="insta-tile__overlay">
                  <InstagramIcon size={20} strokeWidth={1.3} />
                  <span>View post</span>
                </span>
              </a>
            </Reveal>
          ))}
        </div>

        <Reveal className="instagram__note" delay={0.2}>
          <span>Tag <strong>@abolis.tastytreat</strong> in your celebrations — we love to see where our cakes end up.</span>
        </Reveal>
      </div>
    </section>
  );
}
