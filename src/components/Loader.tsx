import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { EASE } from './Reveal';
import { lockScroll, unlockScroll } from '../lib/scroll';

const STAGES = ['Whisking the batter', 'Layering the sponge', 'Piping the buttercream', 'The last petal'];

function CakeScene() {
  const makeFlower = (x: number, y: number, r: number, delay: number, key: string) => (
    <motion.g
      key={key}
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay, type: 'spring', stiffness: 220, damping: 14 }}
      style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
    >
      {[0, 72, 144, 216, 288].map((angle) => (
        <ellipse
          key={angle}
          cx={x + Math.cos((angle * Math.PI) / 180) * r * 0.55}
          cy={y + Math.sin((angle * Math.PI) / 180) * r * 0.55}
          rx={r * 0.5}
          ry={r * 0.4}
          fill="#FBF1E7"
          stroke="#D9A79E"
          strokeWidth="0.7"
          strokeOpacity="0.55"
          transform={`rotate(${angle} ${x + Math.cos((angle * Math.PI) / 180) * r * 0.55} ${y + Math.sin((angle * Math.PI) / 180) * r * 0.55})`}
        />
      ))}
      <circle cx={x} cy={y} r={r * 0.24} fill="#C2A05E" />
    </motion.g>
  );

  return (
    <svg viewBox="0 0 300 330" className="loader__svg" aria-hidden="true">
      <motion.ellipse
        cx="150"
        cy="257"
        rx="116"
        ry="17"
        fill="#FBF4EA"
        stroke="rgba(62,44,37,0.18)"
        initial={{ scaleX: 0.6, opacity: 0 }}
        animate={{ scaleX: 1, opacity: 1 }}
        transition={{ duration: 0.6, ease: EASE }}
        style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
      />
      <motion.g
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.15, duration: 0.5 }}
      >
        <rect x="140" y="260" width="20" height="32" fill="#EAD9C7" />
        <ellipse cx="150" cy="294" rx="58" ry="11" fill="#E3D2C0" />
      </motion.g>

      <motion.g
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.08, duration: 0.55, ease: EASE }}
      >
        <ellipse cx="150" cy="249" rx="94" ry="12" fill="#C58A7C" opacity="0.35" />
        <rect x="56" y="188" width="188" height="58" fill="#E7C8C0" />
        <ellipse cx="150" cy="188" rx="94" ry="14" fill="#F7ECE5" />
        <ellipse cx="150" cy="188" rx="94" ry="14" fill="none" stroke="#C58A7C" strokeOpacity="0.35" />
      </motion.g>

      <motion.g
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.55, ease: EASE }}
      >
        <rect x="76" y="143" width="148" height="48" fill="#E1BDB4" />
        <ellipse cx="150" cy="143" rx="74" ry="12" fill="#F9EFE8" />
        <ellipse cx="150" cy="143" rx="74" ry="12" fill="none" stroke="#C58A7C" strokeOpacity="0.3" />
      </motion.g>

      <motion.g
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.52, duration: 0.55, ease: EASE }}
      >
        <rect x="98" y="105" width="104" height="40" fill="#DDB3AA" />
        <ellipse cx="150" cy="105" rx="52" ry="10" fill="#FBF3EC" />
        <ellipse cx="150" cy="105" rx="52" ry="10" fill="none" stroke="#C58A7C" strokeOpacity="0.35" />
      </motion.g>

      {[0, 1, 2, 3, 4, 5].map((i) => (
        <motion.rect
          key={`drip-${i}`}
          x={108 + i * 15}
          y={104}
          width="6"
          height={12 + ((i * 5) % 10)}
          rx="3"
          fill="#FBF3EC"
          opacity="0.9"
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ delay: 0.4 + i * 0.035, duration: 0.4, ease: EASE }}
          style={{ transformBox: 'fill-box', transformOrigin: 'top' }}
        />
      ))}

      <motion.path
        d="M150 102 c-7 -4 -12 2 -8 8 c4 6 15 3 15 -4 c0 -8 -11 -12 -18 -6"
        fill="none"
        stroke="#FBF3EC"
        strokeWidth="4.6"
        strokeLinecap="round"
        initial={{ opacity: 0, scale: 0.6 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.52, duration: 0.5, ease: EASE }}
        style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
      />

      {makeFlower(70, 186, 11, 0.44, 'f1')}
      {makeFlower(230, 184, 9, 0.54, 'f2')}
      {makeFlower(86, 141, 9, 0.64, 'f3')}
      {makeFlower(214, 139, 8, 0.76, 'f4')}
      {makeFlower(120, 103, 8, 0.86, 'f5')}
      {makeFlower(184, 101, 7, 0.94, 'f6')}

      <motion.g
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.98, type: 'spring', stiffness: 240, damping: 12 }}
      >
        <path
          d="M150 86 l3.2 6.4 7.1 1 -5.2 5 1.2 7 -6.3 -3.3 -6.3 3.3 1.2 -7 -5.2 -5 7.1 -1Z"
          fill="#C2A05E"
        />
        <rect x="148.8" y="86" width="2.4" height="12" fill="#C2A05E" opacity="0.7" />
      </motion.g>

      {[
        [48, 90, 0.8],
        [252, 76, 1],
        [262, 210, 1.1],
        [38, 196, 0.9],
        [210, 58, 1.2],
      ].map(([x, y, d], i) => (
        <motion.path
          key={`spark-${i}`}
          d={`M${x} ${y} c1 4 2.8 5.8 6.8 6.8 -4 1 -5.8 2.8 -6.8 6.8 -1 -4 -2.8 -5.8 -6.8 -6.8 4 -1 5.8 -2.8 6.8 -6.8Z`}
          fill="#C58A7C"
          initial={{ opacity: 0, scale: 0.4 }}
          animate={{ opacity: 0.65, scale: 1 }}
          transition={{ delay: Number(d) + 0.3, duration: 0.6 }}
          style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
        />
      ))}
    </svg>
  );
}

export function Loader() {
  const [visible, setVisible] = useState(
    () => typeof window !== 'undefined' && !window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );
  const [stage, setStage] = useState(0);

  useEffect(() => {
    if (!visible) return undefined;
    lockScroll();

    const stageTimer = window.setInterval(() => {
      setStage((current) => Math.min(STAGES.length - 1, current + 1));
    }, 430);

    const finish = window.setTimeout(() => setVisible(false), 1880);

    const skip = () => setVisible(false);
    window.addEventListener('keydown', skip);
    window.addEventListener('wheel', skip, { passive: true });
    window.addEventListener('touchmove', skip, { passive: true });

    return () => {
      unlockScroll();
      window.clearInterval(stageTimer);
      window.clearTimeout(finish);
      window.removeEventListener('keydown', skip);
      window.removeEventListener('wheel', skip);
      window.removeEventListener('touchmove', skip);
    };
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="loader"
          role="status"
          aria-label="Preparing the atelier"
          onClick={() => setVisible(false)}
          initial={{ opacity: 1 }}
          exit={{ clipPath: 'inset(0 0 100% 0)' }}
          transition={{ duration: 0.85, ease: EASE }}
        >
          <span className="loader__skip-note">Click to skip</span>
          <div className="loader__frame">
            <motion.span
              className="loader__issue"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: EASE }}
            >
              Est. 2018 · Bandra, Mumbai
            </motion.span>

            <div className="loader__scene">
              <span className="loader__ring" aria-hidden="true" />
              <CakeScene />
            </div>

            <motion.div
              className="loader__wordmark"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: EASE, delay: 0.1 }}
            >
              <span className="loader__name">Aboli&rsquo;s</span>
              <span className="loader__sub">Tasty Treat · Cake Atelier</span>
            </motion.div>

            <div className="loader__stage" aria-live="polite">
              <AnimatePresence mode="wait">
                <motion.span
                  key={stage}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.28 }}
                >
                  {STAGES[stage]}
                </motion.span>
              </AnimatePresence>
            </div>

            <div className="loader__bar" aria-hidden="true">
              <motion.span
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 1.75, ease: 'easeInOut' }}
              />
            </div>
          </div>
          <span className="loader__ghost" aria-hidden="true">
            Pâtisserie
          </span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
