import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, X } from 'lucide-react';
import { EASE } from './Reveal';

const links = [
  { to: '/shop', label: 'Shop all', note: 'Cakes & bakes' },
  { to: '/studio', label: 'Cake Studio', note: 'Design your own' },
  { to: '/story', label: 'Our story', note: 'The atelier' },
  { to: '/gallery', label: 'Gallery', note: 'Real celebrations' },
  { to: '/wishlist', label: 'Wishlist', note: 'Saved for later' },
  { to: '/cart', label: 'Your bag', note: 'Almost there' },
];

export function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <motion.div
      className="mobile-menu"
      initial={{ clipPath: 'inset(0 0 100% 0)' }}
      animate={{ clipPath: 'inset(0 0 0% 0)' }}
      exit={{ clipPath: 'inset(0 0 100% 0)' }}
      transition={{ duration: 0.6, ease: EASE }}
      role="dialog"
      aria-modal="true"
      aria-label="Menu"
    >
      <div className="mobile-menu__top container">
        <span className="eyebrow">Aboli&rsquo;s Tasty Treat</span>
        <button type="button" className="icon-btn" onClick={onClose} aria-label="Close menu">
          <X size={22} strokeWidth={1.4} />
        </button>
      </div>
      <nav className="mobile-menu__nav container" aria-label="Mobile navigation">
        {links.map((link, i) => (
          <motion.div
            key={link.to}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 + i * 0.06, duration: 0.7, ease: EASE }}
          >
            <Link to={link.to} className="mobile-menu__link" onClick={onClose}>
              <span className="mobile-menu__num">0{i + 1}</span>
              <span className="mobile-menu__label">{link.label}</span>
              <span className="mobile-menu__note">{link.note}</span>
              <ArrowUpRight size={22} strokeWidth={1.2} />
            </Link>
          </motion.div>
        ))}
      </nav>
      <div className="mobile-menu__foot container">
        <div>
          <span className="eyebrow">Visit</span>
          <p>Shop 4, Pali Naka, Bandra West<br />Mumbai 400050</p>
        </div>
        <div>
          <span className="eyebrow">Say hello</span>
          <a href="mailto:hello@abolistastytreat.com">hello@abolistastytreat.com</a>
          <a href="tel:+919876543210">+91 98765 43210</a>
        </div>
      </div>
    </motion.div>
  );
}
