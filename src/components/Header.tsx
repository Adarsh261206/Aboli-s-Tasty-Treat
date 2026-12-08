import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Heart, Menu, Search, ShoppingBag } from 'lucide-react';
import { Logo } from './Logo';
import { SearchOverlay } from './SearchOverlay';
import { MobileMenu } from './MobileMenu';
import { useStore } from '../context/StoreContext';
import { lockScroll, unlockScroll } from '../lib/scroll';

const navItems = [
  { to: '/shop', label: 'Shop' },
  { to: '/studio', label: 'Cake Studio' },
  { to: '/story', label: 'Our Story' },
  { to: '/gallery', label: 'Gallery' },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { cartCount, wishlist, setBagOpen } = useStore();
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 26);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setSearchOpen(false);
    setMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!searchOpen && !menuOpen) return undefined;
    lockScroll();
    return () => unlockScroll();
  }, [searchOpen, menuOpen]);

  const month = new Intl.DateTimeFormat('en-IN', { month: 'long' }).format(new Date());

  return (
    <>
      <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
        <div className={`announce ${scrolled ? 'is-hidden' : ''}`}>
          <div className="announce__inner container">
            <span>Complimentary delivery above &#8377;2,500</span>
            <span className="announce__star" aria-hidden="true">
              &#10022;
            </span>
            <span>Custom cakes now booking for {month}</span>
            <span className="announce__star" aria-hidden="true">
              &#10022;
            </span>
            <span className="announce__hide-sm">Handcrafted in Bandra, Mumbai</span>
          </div>
        </div>
        <div className="header-inner container">
          <Logo />
          <nav className="nav-desktop" aria-label="Primary">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) => `nav-link ${isActive ? 'is-active' : ''}`}
              >
                <span>{item.label}</span>
              </NavLink>
            ))}
          </nav>
          <div className="header-actions">
            <button type="button" className="icon-btn" onClick={() => setSearchOpen(true)} aria-label="Search">
              <Search size={18} strokeWidth={1.5} />
            </button>
            <Link to="/wishlist" className="icon-btn header-wish" aria-label={`Wishlist, ${wishlist.length} saved`}>
              <Heart size={18} strokeWidth={1.5} />
              <AnimatePresence>
                {wishlist.length > 0 && (
                  <motion.span
                    key={wishlist.length}
                    className="icon-badge"
                    initial={{ scale: 0.4, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.4, opacity: 0 }}
                  >
                    {wishlist.length}
                  </motion.span>
                )}
              </AnimatePresence>
            </Link>
            <button
              type="button"
              className="icon-btn header-bag"
              onClick={() => setBagOpen(true)}
              aria-label={`Shopping bag, ${cartCount} items`}
            >
              <ShoppingBag size={18} strokeWidth={1.5} />
              <AnimatePresence>
                {cartCount > 0 && (
                  <motion.span
                    key={cartCount}
                    className="icon-badge"
                    initial={{ scale: 0.4, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.4, opacity: 0 }}
                    transition={{ type: 'spring', stiffness: 500, damping: 24 }}
                  >
                    {cartCount}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
            <button
              type="button"
              className="icon-btn header-menu"
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
            >
              <Menu size={20} strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </header>

      {createPortal(
        <AnimatePresence>
          {searchOpen && <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />}
        </AnimatePresence>,
        document.body,
      )}

      {createPortal(
        <AnimatePresence>
          {menuOpen && <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />}
        </AnimatePresence>,
        document.body,
      )}
    </>
  );
}
