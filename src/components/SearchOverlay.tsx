import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, Search, X } from 'lucide-react';
import { products } from '../data/products';
import { img, srcSet } from '../lib/images';
import { formatINR } from '../lib/format';
import { EASE } from './Reveal';

interface SearchOverlayProps {
  open: boolean;
  onClose: () => void;
}

export function SearchOverlay({ open, onClose }: SearchOverlayProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (open) {
      const timer = window.setTimeout(() => inputRef.current?.focus(), 250);
      return () => window.clearTimeout(timer);
    }
    setQuery('');
    return undefined;
  }, [open]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return products.slice(0, 4);
    return products
      .filter((p) =>
        [p.name, p.category, p.description, ...p.occasions, ...p.flavours.map((f) => f.name)]
          .join(' ')
          .toLowerCase()
          .includes(q),
      )
      .slice(0, 4);
  }, [query]);

  const submit = (value: string) => {
    onClose();
    navigate(`/shop?q=${encodeURIComponent(value.trim())}`);
  };

  return (
    <motion.div
      className="search-overlay"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      role="dialog"
      aria-modal="true"
      aria-label="Search the collection"
    >
      <div className="search-overlay__top container">
        <span className="eyebrow">Search the atelier</span>
        <button type="button" className="icon-btn" onClick={onClose} aria-label="Close search">
          <X size={20} strokeWidth={1.4} />
        </button>
      </div>

      <div className="search-overlay__body container">
        <form
          className="search-form"
          onSubmit={(e) => {
            e.preventDefault();
            submit(query);
          }}
        >
          <Search size={26} strokeWidth={1.2} className="search-form__icon" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cakes, flavours, occasions…"
            aria-label="Search cakes"
          />
          <button type="submit" className="search-form__submit" aria-label="Search">
            <ArrowUpRight size={26} strokeWidth={1.2} />
          </button>
        </form>

        <div className="search-quick">
          <span className="search-quick__label">Try</span>
          {['Pistachio', 'Wedding', 'Chocolate', 'Cupcakes'].map((term) => (
            <button key={term} type="button" onClick={() => setQuery(term)} className="search-quick__chip">
              {term}
            </button>
          ))}
        </div>

        <div className="search-results">
          <div className="search-results__head">
            <span>{query ? 'Matching cakes' : 'Popular right now'}</span>
            <span className="search-results__count">{results.length} shown</span>
          </div>
          <div className="search-results__grid">
            {results.map((product, i) => (
              <motion.button
                key={product.id}
                type="button"
                className="search-result"
                onClick={() => {
                  onClose();
                  navigate(`/shop/${product.slug}`);
                }}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.08 + i * 0.06, ease: EASE }}
              >
                <span className="search-result__media">
                  <img src={img(product.image, 300)} srcSet={srcSet(product.image, [240, 400])} sizes="120px" alt={product.name} />
                </span>
                <span className="search-result__info">
                  <span className="search-result__cat">{product.category}</span>
                  <span className="search-result__name">{product.name}</span>
                  <span className="search-result__price">from {formatINR(Math.min(...product.sizes.map((s) => s.price)))}</span>
                </span>
              </motion.button>
            ))}
          </div>
          {query && results.length === 0 && (
            <p className="search-empty">
              Nothing matches &ldquo;{query}&rdquo; just yet. Try &ldquo;chocolate&rdquo; or{' '}
              <button type="button" onClick={() => submit('')}>
                browse everything
              </button>
              .
            </p>
          )}
        </div>

        {query && (
          <button type="button" className="search-all" onClick={() => submit(query)}>
            View all results for &ldquo;{query}&rdquo; <ArrowUpRight size={16} strokeWidth={1.5} />
          </button>
        )}
      </div>
    </motion.div>
  );
}
