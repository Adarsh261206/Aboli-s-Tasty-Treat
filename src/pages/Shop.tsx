import { useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Search, SlidersHorizontal, X } from 'lucide-react';
import { categories, occasions, products } from '../data/products';
import { ProductCard } from '../components/ProductCard';
import { SplitText } from '../components/SplitText';
import { Reveal } from '../components/Reveal';
import { EASE } from '../components/Reveal';
import { usePageTitle } from '../lib/usePageTitle';

const sortOptions = [
  { id: 'featured', label: 'Featured' },
  { id: 'price-asc', label: 'Price: low to high' },
  { id: 'price-desc', label: 'Price: high to low' },
  { id: 'rating', label: 'Top rated' },
  { id: 'name', label: 'A – Z' },
];

export function Shop() {
  usePageTitle('Shop the collection');
  const [params, setParams] = useSearchParams();
  const query = params.get('q') ?? '';
  const category = params.get('category') ?? 'All';
  const occasion = params.get('occasion') ?? 'All';
  const sort = params.get('sort') ?? 'featured';

  const setParam = (key: string, value: string) => {
    const next = new URLSearchParams(params);
    if (!value || value === 'All' || (key === 'sort' && value === 'featured')) next.delete(key);
    else next.set(key, value);
    setParams(next, { replace: true });
  };

  const clearAll = () => {
    const next = new URLSearchParams();
    if (query) next.delete('q');
    setParams(next, { replace: true });
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = products.filter((product) => {
      const matchesCategory = category === 'All' || product.category === category;
      const matchesOccasion = occasion === 'All' || product.occasions.includes(occasion);
      const matchesQuery =
        !q ||
        [product.name, product.category, product.description, product.notes, ...product.occasions, ...product.flavours.map((f) => f.name)]
          .join(' ')
          .toLowerCase()
          .includes(q);
      return matchesCategory && matchesOccasion && matchesQuery;
    });

    switch (sort) {
      case 'price-asc':
        return [...list].sort((a, b) => a.price - b.price);
      case 'price-desc':
        return [...list].sort((a, b) => b.price - a.price);
      case 'rating':
        return [...list].sort((a, b) => b.rating - a.rating);
      case 'name':
        return [...list].sort((a, b) => a.name.localeCompare(b.name));
      default:
        return list;
    }
  }, [query, category, occasion, sort]);

  const activeFilters = [
    query ? `“${query}”` : null,
    category !== 'All' ? category : null,
    occasion !== 'All' ? occasion : null,
  ].filter(Boolean);

  return (
    <div className="shop-page">
      <section className="page-head">
        <div className="container page-head__inner">
          <Reveal>
            <span className="eyebrow">The collection · Baked to order</span>
          </Reveal>
          <SplitText as="h1" className="page-head__title" text="Cakes & bakes, made *to order*." />
          <div className="page-head__bottom">
            <Reveal delay={0.15}>
              <p>
                Every cake is baked in small batches and finished by hand. Choose a house favourite below, or
                begin something entirely your own in the cake studio.
              </p>
            </Reveal>
            <Reveal delay={0.25} className="page-head__meta">
              <span>{products.length} cakes & bakes</span>
              <span>·</span>
              <span>3–5 days&rsquo; notice</span>
            </Reveal>
          </div>
        </div>
      </section>

      <div className="shop-filters">
        <div className="container shop-filters__inner">
          <div className="shop-search">
            <Search size={16} strokeWidth={1.4} />
            <input
              type="search"
              value={query}
              onChange={(e) => setParam('q', e.target.value)}
              placeholder="Search cakes, flavours, occasions"
              aria-label="Search cakes"
            />
            {query && (
              <button type="button" onClick={() => setParam('q', '')} aria-label="Clear search">
                <X size={14} strokeWidth={1.6} />
              </button>
            )}
          </div>

          <div className="shop-chips" role="group" aria-label="Filter by category">
            {['All', ...categories].map((cat) => (
              <button
                key={cat}
                type="button"
                className={`chip ${category === cat ? 'is-active' : ''}`}
                onClick={() => setParam('category', cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="shop-selects">
            <label className="shop-select">
              <span className="sr-only">Filter by occasion</span>
              <select value={occasion} onChange={(e) => setParam('occasion', e.target.value)}>
                <option value="All">All occasions</option>
                {occasions.map((occ) => (
                  <option key={occ} value={occ}>
                    {occ}
                  </option>
                ))}
              </select>
            </label>
            <label className="shop-select">
              <span className="sr-only">Sort cakes</span>
              <SlidersHorizontal size={14} strokeWidth={1.4} />
              <select value={sort} onChange={(e) => setParam('sort', e.target.value)}>
                {sortOptions.map((option) => (
                  <option key={option.id} value={option.id}>
                    {option.label}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </div>
        {activeFilters.length > 0 && (
          <div className="container shop-active">
            <span className="shop-active__label">Filtered by</span>
            {activeFilters.map((filter) => (
              <span key={filter} className="shop-active__tag">
                {filter}
              </span>
            ))}
            <button type="button" onClick={clearAll} className="shop-active__clear">
              Clear all
            </button>
          </div>
        )}
      </div>

      <section className="shop-grid-section">
        <div className="container">
          <div className="shop-count">
            <span>
              {filtered.length} {filtered.length === 1 ? 'cake' : 'cakes'}
            </span>
            <span className="shop-count__line" />
            <span>Small batch · Made to order</span>
          </div>

          {filtered.length === 0 ? (
            <div className="shop-empty">
              <h2>Nothing here just yet.</h2>
              <p>We couldn&rsquo;t find a cake matching those filters. Try clearing them, or design your own.</p>
              <div className="shop-empty__actions">
                <button type="button" className="btn btn--dark" onClick={clearAll}>
                  Clear filters
                </button>
                <Link to="/studio" className="btn btn--ghost">
                  Open the cake studio <ArrowUpRight size={15} strokeWidth={1.5} />
                </Link>
              </div>
            </div>
          ) : (
            <motion.div layout className="shop-grid">
              <AnimatePresence mode="popLayout">
                {filtered.map((product, i) => (
                  <motion.div
                    key={product.id}
                    layout
                    initial={{ opacity: 0, y: 22 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.97 }}
                    transition={{ duration: 0.55, ease: EASE, delay: Math.min(i * 0.03, 0.3) }}
                  >
                    <ProductCard product={product} index={i} />
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          )}
        </div>
      </section>

      <section className="shop-cta">
        <div className="container shop-cta__inner">
          <div>
            <span className="eyebrow">Something specific in mind?</span>
            <h2>
              Design it in the <em>studio.</em>
            </h2>
            <p>Occasion, tiers, palette, florals — build your cake step by step and get an instant estimate.</p>
          </div>
          <Link to="/studio" className="btn btn--dark">
            Start designing <ArrowUpRight size={16} strokeWidth={1.5} />
          </Link>
        </div>
      </section>
    </div>
  );
}
