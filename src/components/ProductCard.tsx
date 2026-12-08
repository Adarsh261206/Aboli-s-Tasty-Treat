import { Link } from 'react-router-dom';
import { Heart, Plus } from 'lucide-react';
import type { Product } from '../data/products';
import { img, srcSet } from '../lib/images';
import { formatINR } from '../lib/format';
import { useStore } from '../context/StoreContext';

interface ProductCardProps {
  product: Product;
  className?: string;
  index?: number;
}

export function ProductCard({ product, className = '', index = 0 }: ProductCardProps) {
  const { toggleWishlist, isWishlisted, addToCart } = useStore();
  const wished = isWishlisted(product.id);
  const from = Math.min(...product.sizes.map((s) => s.price));

  return (
    <article className={`p-card ${className}`} style={{ ['--i' as string]: index }}>
      <div className="p-card__media">
        <Link to={`/shop/${product.slug}`} className="p-card__link" aria-label={`View ${product.name}`} />
        <img
          src={img(product.image, 900, 1100)}
          srcSet={srcSet(product.image)}
          sizes="(max-width: 700px) 90vw, (max-width: 1100px) 45vw, 30vw"
          alt={product.name}
          loading="lazy"
          decoding="async"
          className="p-card__img"
        />
        <div className="p-card__badges">
          <span className="p-card__badge">{product.category}</span>
          {product.badge && <span className="p-card__badge p-card__badge--alt">{product.badge}</span>}
        </div>
        <button
          type="button"
          className={`p-card__wish ${wished ? 'is-active' : ''}`}
          onClick={() => toggleWishlist(product.id)}
          aria-label={wished ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
          aria-pressed={wished}
        >
          <Heart size={16} strokeWidth={1.5} fill={wished ? 'currentColor' : 'none'} />
        </button>
        <button
          type="button"
          className="p-card__quick"
          onClick={() => addToCart(product, product.sizes[0].label, product.flavours[0].name)}
        >
          <Plus size={14} strokeWidth={1.8} />
          Quick add
        </button>
      </div>
      <div className="p-card__info">
        <div className="p-card__top">
          <h3 className="p-card__name">
            <Link to={`/shop/${product.slug}`}>{product.name}</Link>
          </h3>
          <span className="p-card__price">from {formatINR(from)}</span>
        </div>
        <p className="p-card__note">{product.notes.split('.')[0]}.</p>
      </div>
    </article>
  );
}
