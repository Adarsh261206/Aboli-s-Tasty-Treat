import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { usePageTitle } from '../lib/usePageTitle';

export function NotFound() {
  usePageTitle('Page not found');
  return (
    <div className="notfound">
      <div className="container notfound__inner">
        <Reveal>
          <span className="eyebrow">404 — Crumbs everywhere</span>
        </Reveal>
        <Reveal delay={0.05}>
          <span className="notfound__num" aria-hidden="true">
            404
          </span>
        </Reveal>
        <h1>This page has crumbled.</h1>
        <p>The address doesn&rsquo;t lead anywhere, but there is always cake.</p>
        <div className="notfound__actions">
          <Link to="/" className="btn btn--dark">
            Back to the atelier <ArrowUpRight size={16} strokeWidth={1.5} />
          </Link>
          <Link to="/shop" className="btn btn--ghost">
            Shop the collection
          </Link>
        </div>
      </div>
    </div>
  );
}
