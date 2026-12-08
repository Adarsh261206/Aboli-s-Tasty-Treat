import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Header } from './Header';
import { Footer } from './Footer';
import { BagDrawer } from './BagDrawer';
import { Toast } from './Toast';
import { ScrollProgress } from './ScrollProgress';
import { Loader } from './Loader';
import { initSmoothScroll, scrollToTop, ScrollTrigger } from '../lib/scroll';
import { EASE } from './Reveal';

export function Layout() {
  const location = useLocation();

  useEffect(() => initSmoothScroll(), []);

  useEffect(() => {
    scrollToTop();
    const timer = window.setTimeout(() => ScrollTrigger.refresh(), 220);
    return () => window.clearTimeout(timer);
  }, [location.pathname]);

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Loader />
      <ScrollProgress />
      <Header />
      <main id="main">
        <motion.div
          key={location.pathname}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: EASE }}
        >
          <Outlet />
        </motion.div>
      </main>
      <Footer />
      <BagDrawer />
      <Toast />
    </>
  );
}
