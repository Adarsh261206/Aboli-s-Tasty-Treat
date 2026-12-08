import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Minus, Plus, ShoppingBag, X } from 'lucide-react';
import { useStore, FREE_DELIVERY_AT } from '../context/StoreContext';
import { products } from '../data/products';
import { img } from '../lib/images';
import { formatINR } from '../lib/format';
import { EASE } from './Reveal';
import { lockScroll, unlockScroll } from '../lib/scroll';

export function BagDrawer() {
  const { cart, bagOpen, setBagOpen, updateQty, removeLine, subtotal, cartCount, linePrice } = useStore();
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!bagOpen) return undefined;
    lockScroll();
    const timer = window.setTimeout(() => closeRef.current?.focus(), 200);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setBagOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      unlockScroll();
      window.clearTimeout(timer);
      window.removeEventListener('keydown', onKey);
    };
  }, [bagOpen, setBagOpen]);

  const remaining = Math.max(0, FREE_DELIVERY_AT - subtotal);
  const progress = Math.min(100, (subtotal / FREE_DELIVERY_AT) * 100);

  const lines = cart
    .map((line) => ({ line, product: products.find((p) => p.id === line.productId) }))
    .filter((entry) => Boolean(entry.product));

  return createPortal(
    <AnimatePresence>
      {bagOpen && (
        <div className="bag-root">
          <motion.button
            type="button"
            className="bag-backdrop"
            aria-label="Close bag"
            onClick={() => setBagOpen(false)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          />
          <motion.aside
            className="bag-panel"
            role="dialog"
            aria-modal="true"
            aria-label="Shopping bag"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.6, ease: EASE }}
            data-lenis-prevent
          >
            <div className="bag-panel__head">
              <div>
                <span className="eyebrow">Your selection</span>
                <h2 className="bag-panel__title">
                  The bag <span>({cartCount})</span>
                </h2>
              </div>
              <button ref={closeRef} type="button" className="icon-btn" onClick={() => setBagOpen(false)} aria-label="Close bag">
                <X size={20} strokeWidth={1.4} />
              </button>
            </div>

            {lines.length === 0 ? (
              <div className="bag-empty">
                <span className="bag-empty__icon">
                  <ShoppingBag size={26} strokeWidth={1.1} />
                </span>
                <h3>A little empty in here.</h3>
                <p>Your bag is waiting for something sweet.</p>
                <Link to="/shop" className="btn btn--dark" onClick={() => setBagOpen(false)}>
                  Explore the collection
                  <ArrowUpRight size={16} strokeWidth={1.5} />
                </Link>
              </div>
            ) : (
              <>
                <div className="bag-ship">
                  <div className="bag-ship__text">
                    {remaining > 0 ? (
                      <span>
                        You&rsquo;re <strong>{formatINR(remaining)}</strong> away from complimentary delivery
                      </span>
                    ) : (
                      <span>Complimentary delivery unlocked &#10022;</span>
                    )}
                  </div>
                  <div className="bag-ship__bar">
                    <motion.span
                      initial={false}
                      animate={{ width: `${progress}%` }}
                      transition={{ duration: 0.6, ease: EASE }}
                    />
                  </div>
                </div>

                <div className="bag-lines">
                  {lines.map(({ line, product }) => {
                    if (!product) return null;
                    return (
                      <motion.article
                        className="bag-line"
                        key={line.key}
                        layout
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, x: 30 }}
                        transition={{ duration: 0.4, ease: EASE }}
                      >
                        <Link
                          to={`/shop/${product.slug}`}
                          className="bag-line__media"
                          onClick={() => setBagOpen(false)}
                        >
                          <img src={img(product.image, 240)} alt={product.name} loading="lazy" />
                        </Link>
                        <div className="bag-line__body">
                          <div className="bag-line__top">
                            <div>
                              <Link
                                to={`/shop/${product.slug}`}
                                className="bag-line__name"
                                onClick={() => setBagOpen(false)}
                              >
                                {product.name}
                              </Link>
                              <p className="bag-line__meta">
                                {line.size} · {line.flavour}
                              </p>
                            </div>
                            <span className="bag-line__price">{formatINR(linePrice(line) * line.qty)}</span>
                          </div>
                          <div className="bag-line__bottom">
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
                            <button type="button" className="bag-line__remove" onClick={() => removeLine(line.key)}>
                              Remove
                            </button>
                          </div>
                        </div>
                      </motion.article>
                    );
                  })}
                </div>

                <div className="bag-panel__foot">
                  <div className="bag-total">
                    <span>Subtotal</span>
                    <span>{formatINR(subtotal)}</span>
                  </div>
                  <p className="bag-total__note">Delivery &amp; taxes calculated at checkout.</p>
                  <Link to="/checkout" className="btn btn--dark btn--full" onClick={() => setBagOpen(false)}>
                    Checkout
                    <ArrowUpRight size={16} strokeWidth={1.5} />
                  </Link>
                  <Link to="/cart" className="btn btn--ghost btn--full" onClick={() => setBagOpen(false)}>
                    View full bag
                  </Link>
                </div>
              </>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
