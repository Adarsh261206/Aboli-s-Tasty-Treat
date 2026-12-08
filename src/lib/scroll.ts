import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

let lenis: Lenis | null = null;
let ticker: ((time: number) => void) | null = null;
let lockCount = 0;

export function lockScroll(): void {
  lockCount += 1;
  document.body.classList.add('no-scroll');
  lenis?.stop();
}

export function unlockScroll(): void {
  lockCount = Math.max(0, lockCount - 1);
  if (lockCount === 0) {
    document.body.classList.remove('no-scroll');
    lenis?.start();
  }
}

export function initSmoothScroll(): () => void {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) return () => undefined;

  lenis = new Lenis({
    lerp: 0.09,
    wheelMultiplier: 1,
    touchMultiplier: 1.4,
  });

  if (lockCount > 0) lenis.stop();

  lenis.on('scroll', ScrollTrigger.update);

  ticker = (time: number) => {
    lenis?.raf(time * 1000);
  };
  gsap.ticker.add(ticker);
  gsap.ticker.lagSmoothing(0);

  return () => {
    if (ticker) gsap.ticker.remove(ticker);
    lenis?.destroy();
    lenis = null;
    ticker = null;
  };
}

export function scrollToTop(): void {
  if (lenis) {
    lenis.scrollTo(0, { immediate: true });
  } else {
    window.scrollTo(0, 0);
  }
}

export function scrollToElement(el: HTMLElement | null, offset = -84): void {
  if (!el) return;
  if (lenis) {
    lenis.scrollTo(el, { offset, duration: 0.9 });
  } else {
    const top = el.getBoundingClientRect().top + window.scrollY + offset;
    window.scrollTo({ top, behavior: 'smooth' });
  }
}

export { gsap, ScrollTrigger };
