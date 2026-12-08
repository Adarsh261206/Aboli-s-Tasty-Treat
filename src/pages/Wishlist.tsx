import { Link } from 'react-router-dom';
import { ArrowUpRight, Heart } from 'lucide-react';
import { products } from '../data/products';
import { useStore } from '../context/StoreContext';
import { ProductCard } from '../components/ProductCard';
import { Reveal } from '../components/Reveal';
import { SplitText } from '../components/SplitText';
import { usePageTitle } from '../lib/usePageTitle';

export function Wishlist() {
  usePageTitle('Wishlist');
  const { wishlist } = useStore();
  const saved = products.filter((product) => wishlist.includes(product.id));

  return (
    <div className="wishlist-page">
      <section className="page-head page-head--compact">
        <div className="container">
          <Reveal>
            <span className="eyebrow">Saved for later</span>
          </Reveal>
          <SplitText as="h1" className="page-head__title page-head__title--sm" text="Your *wishlist*." />
          <Reveal delay={0.15}>
            <p className="page-head__lede">
              {saved.length === 0
                ? 'A quiet place for the cakes you’re thinking about.'
                : `${saved.length} ${saved.length === 1 ? 'cake' : 'cakes'} saved for your next celebration.`}
            </p>
          </Reveal>
        </div>
      </section>

      <section className="container wishlist-body">
        {saved.length === 0 ? (
          <div className="wishlist-empty">
            <span className="wishlist-empty__icon">
              <Heart size={28} strokeWidth={1.1} />
            </span>
            <h2>Nothing saved yet.</h2>
            <p>Tap the heart on any cake to keep it here for later.</p>
            <Link to="/shop" className="btn btn--dark">
              Explore the collection <ArrowUpRight size={16} strokeWidth={1.5} />
            </Link>
          </div>
        ) : (
          <div className="shop-grid">
            {saved.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
