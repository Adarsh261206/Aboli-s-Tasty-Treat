import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { SplitText } from '../SplitText';
import { Reveal } from '../Reveal';
import { RevealImage } from '../RevealImage';
import { imageIds, img, srcSet } from '../../lib/images';

export function Manifesto() {
  return (
    <section className="manifesto section">
      <div className="container manifesto__grid">
        <Reveal className="manifesto__label">
          <span className="eyebrow">The atelier</span>
          <span className="manifesto__index">Est. 2018 · Bandra</span>
        </Reveal>

        <div className="manifesto__body">
          <SplitText
            as="p"
            className="manifesto__statement"
            text="We bake in small batches, decorate by hand, and believe a cake should taste even better than it *looks*."
            stagger={0.035}
          />
          <Reveal delay={0.15} className="manifesto__bottom">
            <p>
              Every cake begins with a conversation — a colour, a memory, a person. From there we sketch, source
              and sculpt something that belongs only to your table.
            </p>
            <Link to="/story" className="link-line">
              Read our story <ArrowUpRight size={14} strokeWidth={1.5} />
            </Link>
          </Reveal>
        </div>

        <Reveal className="manifesto__aside" delay={0.2}>
          <div className="manifesto__image">
            <RevealImage
              src={img(imageIds.piping, 600, 760)}
              srcSet={srcSet(imageIds.piping, [400, 600, 900])}
              sizes="(max-width: 900px) 60vw, 18vw"
              alt="A hand piping soft buttercream onto a cake"
              className="arch"
            />
            <span className="manifesto__sig">Aboli</span>
            <span className="manifesto__caption">Piped by hand, always.</span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
