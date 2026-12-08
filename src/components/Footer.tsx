import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Instagram, Mail, MessageCircle } from 'lucide-react';
import { Logo } from './Logo';

const shopLinks = [
  { to: '/shop', label: 'All cakes' },
  { to: '/shop?category=Signature', label: 'Signature collection' },
  { to: '/shop?category=Wedding', label: 'Wedding cakes' },
  { to: '/shop?category=Cupcakes', label: 'Cupcakes & bakes' },
  { to: '/studio', label: 'Custom cake studio' },
];

const houseLinks = [
  { to: '/story', label: 'Our story' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/wishlist', label: 'Wishlist' },
  { to: '/cart', label: 'Your bag' },
];

export function Footer() {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSent(true);
    setEmail('');
  };

  return (
    <footer className="footer">
      <div className="footer-news">
        <div className="container footer-news__inner">
          <div className="footer-news__copy">
            <span className="eyebrow">The sweet list</span>
            <h2>
              A little note, <em>once a month.</em>
            </h2>
            <p>New flavours, studio dates and first access to seasonal cakes. No noise, just sugar.</p>
          </div>
          <form className="footer-news__form" onSubmit={submit} noValidate>
            {sent ? (
              <p className="footer-news__success" role="status">
                You&rsquo;re on the list. Something sweet is on its way. &#10022;
              </p>
            ) : (
              <>
                <div className="footer-news__field">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      setError('');
                    }}
                    placeholder="Your email address"
                    aria-label="Email address for the newsletter"
                    aria-invalid={Boolean(error)}
                  />
                  <button type="submit" aria-label="Join the sweet list">
                    <ArrowUpRight size={20} strokeWidth={1.4} />
                  </button>
                </div>
                {error && <p className="field-error">{error}</p>}
                <p className="footer-news__note">By joining you agree to our privacy policy. Unsubscribe anytime.</p>
              </>
            )}
          </form>
        </div>
      </div>

      <div className="footer-main">
        <div className="container footer-grid">
          <div className="footer-brand">
            <Logo asLink={false} />
            <p>
              An artisan cake atelier in Bandra, Mumbai. Small-batch cakes, sculpted by hand and made for the
              moments that matter.
            </p>
            <div className="footer-socials">
              <a href="https://www.instagram.com/" target="_blank" rel="noreferrer" aria-label="Instagram">
                <Instagram size={17} strokeWidth={1.4} />
              </a>
              <a href="https://wa.me/919876543210" target="_blank" rel="noreferrer" aria-label="WhatsApp">
                <MessageCircle size={17} strokeWidth={1.4} />
              </a>
              <a href="mailto:hello@abolistastytreat.com" aria-label="Email">
                <Mail size={17} strokeWidth={1.4} />
              </a>
            </div>
          </div>

          <nav className="footer-col" aria-label="Shop links">
            <span className="footer-col__title">Shop</span>
            {shopLinks.map((link) => (
              <Link key={link.label} to={link.to} className="footer-link">
                {link.label}
              </Link>
            ))}
          </nav>

          <nav className="footer-col" aria-label="Atelier links">
            <span className="footer-col__title">Atelier</span>
            {houseLinks.map((link) => (
              <Link key={link.label} to={link.to} className="footer-link">
                {link.label}
              </Link>
            ))}
            <a
              href="https://www.facebook.com/p/Abolis-Tasty-Treat-100063470666901/"
              target="_blank"
              rel="noreferrer"
              className="footer-link"
            >
              Facebook
            </a>
          </nav>

          <div className="footer-col footer-col--visit">
            <span className="footer-col__title">Visit</span>
            <p>
              Shop 4, Pali Naka
              <br />
              Bandra West, Mumbai 400050
            </p>
            <p className="footer-hours">Tue – Sun · 10am – 8pm</p>
            <a href="tel:+919876543210" className="footer-link">
              +91 98765 43210
            </a>
            <a href="mailto:hello@abolistastytreat.com" className="footer-link">
              hello@abolistastytreat.com
            </a>
          </div>
        </div>

        <div className="container footer-wordmark" aria-hidden="true">
          <span>Aboli&rsquo;s Tasty Treat</span>
        </div>

        <div className="container footer-bottom">
          <span>© {new Date().getFullYear()} Aboli&rsquo;s Tasty Treat. All rights reserved.</span>
          <span className="footer-bottom__mid">Crafted with butter &amp; patience.</span>
          <span className="footer-bottom__links">
            <Link to="/story">Our story</Link>
            <Link to="/studio">Cake studio</Link>
          </span>
        </div>
      </div>
    </footer>
  );
}
