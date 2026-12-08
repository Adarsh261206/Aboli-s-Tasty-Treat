import { Fragment } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { EASE } from './Reveal';

interface SplitTextProps {
  text: string;
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span';
  className?: string;
  delay?: number;
  stagger?: number;
  once?: boolean;
}

export function SplitText({
  text,
  as = 'h2',
  className = '',
  delay = 0,
  stagger = 0.055,
  once = true,
}: SplitTextProps) {
  const reduce = useReducedMotion();
  const Tag = motion[as];
  const plain = text.replace(/\*/g, '');
  const words = text.split(' ');

  return (
    <Tag
      className={className}
      aria-label={plain}
      initial={reduce ? false : 'hidden'}
      whileInView="show"
      viewport={{ once, margin: '-10% 0px -10% 0px' }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: stagger, delayChildren: delay } } }}
    >
      {words.map((word, i) => {
        const italic = word.startsWith('*') && word.indexOf('*', 1) !== -1;
        const clean = word.replace(/\*/g, '');
        return (
          <Fragment key={`${clean}-${i}`}>
            <span className="split-word" aria-hidden="true">
              <motion.span
                className={italic ? 'split-word__inner is-italic' : 'split-word__inner'}
                variants={{
                  hidden: { y: '115%', rotate: 2 },
                  show: { y: '0%', rotate: 0, transition: { duration: 0.95, ease: EASE } },
                }}
              >
                {clean}
              </motion.span>
            </span>
            {i < words.length - 1 ? ' ' : ''}
          </Fragment>
        );
      })}
    </Tag>
  );
}
