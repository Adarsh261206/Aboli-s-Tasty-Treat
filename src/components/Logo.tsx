import { Link } from 'react-router-dom';

export function Logo({ asLink = true, className = '' }: { asLink?: boolean; className?: string }) {
  const content = (
    <>
      <span className="logo__name">Aboli&rsquo;s</span>
      <span className="logo__sub">Tasty Treat</span>
    </>
  );
  if (!asLink) return <div className={`logo ${className}`}>{content}</div>;
  return (
    <Link to="/" className={`logo ${className}`} aria-label="Aboli's Tasty Treat — home">
      {content}
    </Link>
  );
}
