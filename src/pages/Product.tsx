import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  ChevronDown,
  Heart,
  Minus,
  Plus,
  ShieldCheck,
  Star,
  Truck,
} from 'lucide-react';
import { getProduct, products } from '../data/products';
import { img, srcSet } from '../lib/images';
import { formatINR } from '../lib/format';
import { useStore } from '../context/StoreContext';
import { ProductCard } from '../components/ProductCard';
import { Reveal } from '../components/Reveal';
import { EASE } from '../components/Reveal';
import { usePageTitle } from '../lib/usePageTitle';

const accordions = [
  {
    id: 'ingredients',
    title: 'Ingredients & allergens',
    body: 'Full ingredient lists are included on the card that travels with your cake. All cakes are made in a kitchen that handles nuts, dairy, gluten and eggs. Eggless and alcohol-free versions are available on request — just leave a note at checkout.',
  },
  {
    id: 'storage',
    title: 'Storage & serving',
    body: 'Keep refrigerated and bring to room temperature 20–30 minutes before serving for the best crumb. Cakes are best enjoyed within three days; brownies keep for five in an airtight box.',
  },
  {
    id: 'delivery',
    title: 'Delivery & care',
    body: 'Cakes are delivered in a chilled box within Mumbai, hand-carried where possible. For tiered cakes we recommend collection from the atelier. Need it somewhere special? Write to us and we will arrange a courier quote.',
  },
];

export function Product() {
  const { slug } = useParams();
  const product = slug ? getProduct(slug) : undefined;
  usePageTitle(product ? product.name : 'Page not found');
  const { addToCart, toggleWishlist, isWishlisted } = useStore();

  const [sizeIndex, setSizeIndex] = useState(0);
  const [flavourIndex, setFlavourIndex] = useState(0);
  const [qty, setQty] = useState(1);
  const [activeImage, setActiveImage] = useState(0);
  const [openAccordion, setOpenAccordion] = useState<string | null>('ingredients');

  const related = useMemo(() => {
    if (!product) return [];
    return products
      .filter((p) => p.id !== product.id && (p.category === product.category || p.occasions.some((o) => product.occasions.includes(o))))
      .slice(0, 3);
  }, [product]);

  if (!product) {
    return (
      <div className="notfound">
        <div className="container notfound__inner">
          <span className="eyebrow">404 — Crumbs everywhere</span>
          <h1>This cake has wandered off.</h1>
          <p>We couldn&rsquo;t find the page you were looking for. Perhaps something sweet will help.</p>
          <Link to="/shop" className="btn btn--dark">
            Back to the collection <ArrowUpRight size={16} strokeWidth={1.5} />
          </Link>
        </div>
      </div>
    );
  }

  const size = product.sizes[sizeIndex];
  const flavour = product.flavours[flavourIndex];
  const price = size.price + flavour.delta;
  const wished = isWishlisted(product.id);

  return (
    <div className="product-page">
      <div className="container">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <Link to="/shop">Shop</Link>
          <span>/</span>
          <Link to={`/shop?category=${encodeURIComponent(product.category)}`}>{product.category}</Link>
          <span>/</span>
          <span aria-current="page">{product.name}</span>
        </nav>

        <div className="product-grid">
          <div className="product-gallery">
            <div className="product-gallery__main">
              <AnimatePresence mode="wait">
                <motion.img
                  key={activeImage}
                  src={img(product.gallery[activeImage], 1100, 1350)}
                  srcSet={srcSet(product.gallery[activeImage], [600, 900, 1300])}
                  sizes="(max-width: 900px) 92vw, 52vw"
                  alt={`${product.name} — view ${activeImage + 1}`}
                  initial={{ opacity: 0, scale: 1.02 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.55, ease: EASE }}
                  decoding="async"
                />
              </AnimatePresence>
              <span className="product-gallery__badge">{product.category}</span>
            </div>
            <div className="product-gallery__thumbs">
              {product.gallery.map((image, i) => (
                <button
                  key={`${image}-${i}`}
                  type="button"
                  className={`product-thumb ${activeImage === i ? 'is-active' : ''}`}
                  onClick={() => setActiveImage(i)}
                  aria-label={`View image ${i + 1} of ${product.name}`}
                  aria-pressed={activeImage === i}
                >
                  <img src={img(image, 240, 300)} alt="" loading="lazy" />
                </button>
              ))}
            </div>
          </div>

          <div className="product-info">
            <Reveal>
              <span className="eyebrow">{product.category} · Baked to order</span>
              <h1 className="product-info__title">{product.name}</h1>
              <div className="product-info__rating">
                <span className="stars" aria-hidden="true">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <Star key={i} size={12} strokeWidth={1.2} fill="currentColor" />
                  ))}
                </span>
                <span>
                  {product.rating.toFixed(1)} · {product.reviews} reviews
                </span>
              </div>
              <p className="product-info__price">{formatINR(price)}</p>
              <p className="product-info__desc">{product.description}</p>
              <p className="product-info__notes">
                <em>{product.notes}</em>
              </p>
            </Reveal>

            <div className="product-block">
              <div className="product-block__head">
                <span className="product-block__label">Size</span>
                <span className="product-block__hint">{size.servings}</span>
              </div>
              <div className="size-options">
                {product.sizes.map((option, i) => (
                  <button
                    key={option.label}
                    type="button"
                    className={`size-option ${sizeIndex === i ? 'is-active' : ''}`}
                    onClick={() => setSizeIndex(i)}
                    aria-pressed={sizeIndex === i}
                  >
                    <span className="size-option__label">{option.label}</span>
                    <span className="size-option__servings">{option.servings}</span>
                    <span className="size-option__price">{formatINR(option.price)}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="product-block">
              <div className="product-block__head">
                <span className="product-block__label">Flavour</span>
                <span className="product-block__hint">{flavour.note}</span>
              </div>
              <div className="flavour-options">
                {product.flavours.map((option, i) => (
                  <button
                    key={option.name}
                    type="button"
                    className={`flavour-option ${flavourIndex === i ? 'is-active' : ''}`}
                    onClick={() => setFlavourIndex(i)}
                    aria-pressed={flavourIndex === i}
                  >
                    <span>{option.name}</span>
                    {option.delta > 0 && <span className="flavour-option__delta">+{formatINR(option.delta)}</span>}
                  </button>
                ))}
              </div>
            </div>

            <div className="product-buy">
              <div className="qty qty--lg">
                <button type="button" onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Decrease quantity">
                  <Minus size={13} strokeWidth={1.8} />
                </button>
                <span aria-live="polite">{qty}</span>
                <button type="button" onClick={() => setQty((q) => Math.min(20, q + 1))} aria-label="Increase quantity">
                  <Plus size={13} strokeWidth={1.8} />
                </button>
              </div>
              <button
                type="button"
                className="btn btn--dark product-buy__add"
                onClick={() => addToCart(product, size.label, flavour.name, qty)}
              >
                Add to bag — {formatINR(price * qty)}
              </button>
              <button
                type="button"
                className={`product-buy__wish ${wished ? 'is-active' : ''}`}
                onClick={() => toggleWishlist(product.id)}
                aria-label={wished ? 'Remove from wishlist' : 'Save to wishlist'}
                aria-pressed={wished}
              >
                <Heart size={18} strokeWidth={1.4} fill={wished ? 'currentColor' : 'none'} />
              </button>
            </div>

            <div className="product-perks">
              <span>
                <Truck size={15} strokeWidth={1.3} /> Delivery across Mumbai &amp; Pune
              </span>
              <span>
                <ShieldCheck size={15} strokeWidth={1.3} /> Baked fresh to order
              </span>
              <span>
                <Star size={15} strokeWidth={1.3} /> Eggless options on request
              </span>
            </div>

            <div className="accordion">
              {accordions.map((item) => (
                <div key={item.id} className={`accordion__item ${openAccordion === item.id ? 'is-open' : ''}`}>
                  <button
                    type="button"
                    className="accordion__trigger"
                    onClick={() => setOpenAccordion(openAccordion === item.id ? null : item.id)}
                    aria-expanded={openAccordion === item.id}
                  >
                    <span>{item.title}</span>
                    <ChevronDown size={16} strokeWidth={1.4} />
                  </button>
                  <AnimatePresence initial={false}>
                    {openAccordion === item.id && (
                      <motion.div
                        className="accordion__panel"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.4, ease: EASE }}
                      >
                        <p>{item.body}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </div>
        </div>

        {related.length > 0 && (
          <section className="product-related">
            <header className="product-related__head">
              <div>
                <span className="eyebrow">You may also like</span>
                <h2>More from the <em>atelier</em>.</h2>
              </div>
              <Link to="/shop" className="link-line">
                View all cakes <ArrowUpRight size={14} strokeWidth={1.5} />
              </Link>
            </header>
            <div className="product-related__grid">
              {related.map((item, i) => (
                <ProductCard key={item.id} product={item} index={i} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
