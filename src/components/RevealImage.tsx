import { motion, useReducedMotion } from 'framer-motion';
import { EASE } from './Reveal';

interface RevealImageProps {
  src: string;
  srcSet?: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  sizes?: string;
  priority?: boolean;
  delay?: number;
}

export function RevealImage({
  src,
  srcSet,
  alt,
  className = '',
  imgClassName = '',
  sizes = '(max-width: 768px) 100vw, 50vw',
  priority = false,
  delay = 0,
}: RevealImageProps) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={`reveal-img ${className}`}
      initial={reduce ? false : { clipPath: 'inset(0 0 100% 0)' }}
      whileInView={{ clipPath: 'inset(0 0 0% 0)' }}
      viewport={{ once: true, margin: '-5% 0px' }}
      transition={{ duration: 1.15, ease: EASE, delay }}
    >
      <motion.img
        src={src}
        srcSet={srcSet}
        sizes={sizes}
        alt={alt}
        className={imgClassName}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        initial={reduce ? false : { scale: 1.12 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true, margin: '-5% 0px' }}
        transition={{ duration: 1.5, ease: EASE, delay }}
      />
    </motion.div>
  );
}
