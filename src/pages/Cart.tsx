import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import { products } from '../data/products';
import { useStore } from '../context/StoreContext';
import { img } from '../lib/images';
import { formatINR } from '../lib/format';
import { ProductCard } from '../components/ProductCard';
import { Reveal } from '../components/Reveal';
import { SplitText } from '../components/SplitText';
import { EASE } from '../components/Reveal';
import { usePageTitle } from '../lib/usePageTitle';

export function Cart() {
  usePageTitle('Your bag');
  const { cart, updateQty, removeLine, subtotal, deliveryFee, total, linePrice } = useStore();

  const lines = cart
    .map((line) => ({ line, product: products.find((p) => p.id === line.productId) }))
    .filter((entry) => Boolean(entry.product));

  const suggestions = products
    .filter((product) => !cart.some((line) => line.productId === product.id))
    .slice(0, 3);

  return (
    <div className="cart-page">
      <section className="page-head page-head--compact">
        <div className="container">
          <Reveal>
            <span className="eyebrow">Your selection</span>
          </Reveal>
          <SplitText as="h1" className="page-head__title page-head__title--sm" text="The *bag*." />
        </div>
      </section>

      <div className="container">
        {lines.length === 0 ? (
          <div className="cart-empty">
            <span className="cart-empty__icon">
              <ShoppingBag size={30} strokeWidth={1.1} />
            </span>
            <h2>Your bag is empty.</h2>
            <p>Something sweet is waiting for you in the collection.</p>
            <div className="cart-empty__actions">
              <Link to="/shop" className="btn btn--dark">
                Explore the collection <ArrowUpRight size={16} strokeWidth={1.5} />
              </Link>
              <Link to="/studio" className="btn btn--text">
                Or design your own
              </Link>
            </div>
          </div>
        ) : (
          <div className="cart-layout">
            <div className="cart-lines">
              <div className="cart-lines__head">
                <span>{lines.length} {lines.length === 1 ? 'cake' : 'cakes'} selected</span>
                <Link to="/shop" className="link-line">
                  Continue shopping
                </Link>
              </div>
              {lines.map(({ line, product }, i) => {
                if (!product) return null;
                return (
                  <motion.article
                    key={line.key}
                    className="cart-line"
                    layout
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, ease: EASE, delay: i * 0.05 }}
                  >
                    <Link to={`/shop/${product.slug}`} className="cart-line__media">
                      <img src={img(product.image, 400, 500)} alt={product.name} loading="lazy" />
                    </Link>
                    <div className="cart-line__body">
                      <div className="cart-line__top">
                        <div>
                          <span className="cart-line__cat">{product.category}</span>
                          <h2 className="cart-line__name">
                            <Link to={`/shop/${product.slug}`}>{product.name}</Link>
                          </h2>
                          <p className="cart-line__meta">
                            {line.size} · {line.flavour}
                          </p>
                        </div>
                        <span className="cart-line__price">{formatINR(linePrice(line) * line.qty)}</span>
                      </div>
                      <div className="cart-line__bottom">
                        <div className="qty">
                          <button
                            type="button"
                            onClick={() => updateQty(line.key, line.qty - 1)}
                            aria-label={`Decrease quantity of ${product.name}`}
                          >
                            <Minus size={12} strokeWidth={1.8} />
                          </button>
                          <span aria-live="polite">{line.qty}</span>
                          <button
                            type="button"
                            onClick={() => updateQty(line.key, line.qty + 1)}
                            aria-label={`Increase quantity of ${product.name}`}
                          >
                            <Plus size={12} strokeWidth={1.8} />
                          </button>
                        </div>
                        <button type="button" className="cart-line__remove" onClick={() => removeLine(line.key)}>
                          <Trash2 size={13} strokeWidth={1.4} /> Remove
                        </button>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </div>

            <aside className="cart-summary">
              <div className="cart-summary__inner">
                <span className="eyebrow">Order summary</span>
                <div className="cart-summary__rows">
                  <div>
                    <span>Subtotal</span>
                    <span>{formatINR(subtotal)}</span>
                  </div>
                  <div>
                    <span>Delivery</span>
                    <span>{deliveryFee === 0 ? 'Complimentary' : formatINR(deliveryFee)}</span>
                  </div>
                  {deliveryFee > 0 && (
                    <p className="cart-summary__note">
                      Add {formatINR(2500 - subtotal)} more for complimentary delivery.
                    </p>
                  )}
                </div>
                <div className="cart-summary__total">
                  <span>Total</span>
                  <span>{formatINR(total)}</span>
                </div>
                <Link to="/checkout" className="btn btn--dark btn--full">
                  Checkout <ArrowUpRight size={16} strokeWidth={1.5} />
                </Link>
                <p className="cart-summary__fine">
                  Delivery date confirmed with you after checkout. Cakes require 3–5 days&rsquo; notice.
                </p>
                <div className="cart-summary__assure">
                  <span>Made by hand</span>
                  <span>·</span>
                  <span>Chilled delivery</span>
                </div>
              </div>
            </aside>
          </div>
        )}

        {suggestions.length > 0 && (
          <section className="cart-suggest">
            <header className="cart-suggest__head">
              <div>
                <span className="eyebrow">A little something else</span>
                <h2>To go with your cakes.</h2>
              </div>
              <Link to="/shop" className="link-line">
                View all <ArrowUpRight size={14} strokeWidth={1.5} />
              </Link>
            </header>
            <div className="cart-suggest__grid">
              {suggestions.map((product, i) => (
                <ProductCard key={product.id} product={product} index={i} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
