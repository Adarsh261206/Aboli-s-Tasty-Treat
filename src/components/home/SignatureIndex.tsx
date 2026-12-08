import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { featuredProducts } from '../../data/products';
import { formatINR } from '../../lib/format';
import { img, srcSet } from '../../lib/images';
import { SplitText } from '../SplitText';
import { Reveal, EASE } from '../Reveal';
import { Stamp } from '../Stamp';

export function SignatureIndex() {
  const [active, setActive] = useState(0);
  const product = featuredProducts[active];

  return (
    <section className="house-index" id="house-index">
      <div className="container">
        <header className="house-index__head">
          <Reveal>
            <span className="eyebrow">01 — The house index</span>
          </Reveal>
          <SplitText
            as="h2"
            className="house-index__title"
            text="Four cakes we’re *quietly known* for."
          />
          <Reveal className="house-index__aside" delay={0.12}>
            <p>Not a catalogue — a short list of the cakes that keep coming back to the studio.</p>
            <Link to="/shop" className="link-line">
              All cakes <ArrowUpRight size={14} strokeWidth={1.5} />
            </Link>
          </Reveal>
        </header>

        <div className="house-index__layout">
          <div className="index-list">
            {featuredProducts.map((item, index) => (
              <Link
                key={item.id}
                to={`/shop/${item.slug}`}
                className={`index-row ${active === index ? 'is-active' : ''}`}
                onMouseEnter={() => setActive(index)}
                onFocus={() => setActive(index)}
              >
                <span className="index-row__num">0{index + 1}</span>
                <span className="index-row__thumb" aria-hidden="true">
                  <img src={img(item.image, 160, 200)} alt="" loading="lazy" />
                </span>
                <span className="index-row__main">
                  <span className="index-row__title">{item.name}</span>
                  <span className="index-row__meta">
                    {item.category} · from {formatINR(Math.min(...item.sizes.map((s) => s.price)))}
                  </span>
                  <span className="index-row__detail">
                    {item.notes}{' '}
                    <span className="index-row__cta">
                      View cake <ArrowUpRight size={11} strokeWidth={1.6} />
                    </span>
                  </span>
                </span>
                <span className="index-row__arrow" aria-hidden="true">
                  <ArrowUpRight size={14} strokeWidth={1.4} />
                </span>
              </Link>
            ))}
            <Reveal className="index-list__foot">
              <span>Thirty more in the collection</span>
              <Link to="/shop" className="link-line">
                Browse the shop <ArrowUpRight size={14} strokeWidth={1.5} />
              </Link>
            </Reveal>
          </div>

          <div className="index-preview">
            <div className="index-preview__frame">
              <div className="index-preview__media">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={product.id}
                    src={img(product.image, 900, 1200)}
                    srcSet={srcSet(product.image, [600, 900, 1200])}
                    sizes="(max-width: 980px) 80vw, 38vw"
                    alt={product.name}
                    initial={{ opacity: 0, scale: 1.03 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.55, ease: EASE }}
                    loading="lazy"
                  />
                </AnimatePresence>
                <span className="index-preview__tag">Specimen 0{active + 1} — house signature</span>
                <div className="index-preview__caption">
                  <span>{product.category}</span>
                  <strong>{product.name}</strong>
                  <span>{product.notes}</span>
                </div>
              </div>
            </div>
            <Stamp className="index-preview__stamp" text="House signature · Baked to order · " />
            <span className="index-preview__hand" aria-hidden="true">
              the one everyone asks for
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
