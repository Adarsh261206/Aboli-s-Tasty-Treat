import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { SplitText } from '../SplitText';
import { Reveal } from '../Reveal';
import { ProductCard } from '../ProductCard';
import { featuredProducts } from '../../data/products';

export function SignatureCollection() {
  return (
    <section className="signature section" id="collection">
      <div className="container">
        <header className="section-head">
          <Reveal className="section-head__label">
            <span className="eyebrow">01 — The signature collection</span>
          </Reveal>
          <SplitText as="h2" className="section-head__title" text="The cakes we're *known for*." />
          <Reveal className="section-head__aside" delay={0.15}>
            <p>Four house favourites, baked to order and finished by hand.</p>
            <Link to="/shop" className="link-line">
              View all cakes <ArrowUpRight size={14} strokeWidth={1.5} />
            </Link>
          </Reveal>
        </header>

        <div className="sig-grid">
          {featuredProducts.map((product, i) => (
            <ProductCard key={product.id} product={product} className={`sig-card sig-card--${i}`} index={i} />
          ))}
        </div>

        <Reveal className="sig-quote" delay={0.1}>
          <span className="sig-quote__mark" aria-hidden="true">
            &ldquo;
          </span>
          <p>
            The best cakes are the ones that make the room go quiet for a second — before everyone reaches for a
            plate.
          </p>
          <span className="sig-quote__by">Aboli, founder &amp; baker</span>
        </Reveal>
      </div>
    </section>
  );
}
