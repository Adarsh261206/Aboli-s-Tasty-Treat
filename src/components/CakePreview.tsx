import { useId } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  studioDecorations,
  studioFlavours,
  studioFrostings,
  studioPalettes,
  studioShapes,
  studioThemes,
} from '../data/studio';
import type { StudioConfig } from '../data/studio';

interface CakePreviewProps {
  config: StudioConfig;
  message?: string;
  className?: string;
}

interface TierGeom {
  index: number;
  width: number;
  x0: number;
  x1: number;
  top: number;
  bottom: number;
  height: number;
}

const CX = 230;
const BOTTOM_Y = 394;
const TIER_H = 56;
const BASE_W = 238;

function lighten(hex: string, amount: number): string {
  const value = hex.replace('#', '');
  const num = parseInt(value, 16);
  const r = Math.min(255, Math.max(0, (num >> 16) + amount));
  const g = Math.min(255, Math.max(0, ((num >> 8) & 0xff) + amount));
  const b = Math.min(255, Math.max(0, (num & 0xff) + amount));
  return `#${((r << 16) | (g << 8) | b).toString(16).padStart(6, '0')}`;
}

function Flower({ x, y, r, soft, accent, gold }: { x: number; y: number; r: number; soft: string; accent: string; gold: string }) {
  return (
    <g>
      {[0, 72, 144, 216, 288].map((angle) => (
        <ellipse
          key={angle}
          cx={x + Math.cos((angle * Math.PI) / 180) * r * 0.62}
          cy={y + Math.sin((angle * Math.PI) / 180) * r * 0.62}
          rx={r * 0.5}
          ry={r * 0.42}
          fill={soft}
          stroke={accent}
          strokeOpacity={0.35}
          strokeWidth={0.6}
          transform={`rotate(${angle} ${x + Math.cos((angle * Math.PI) / 180) * r * 0.62} ${y + Math.sin((angle * Math.PI) / 180) * r * 0.62})`}
        />
      ))}
      <circle cx={x} cy={y} r={r * 0.26} fill={gold} />
    </g>
  );
}

export function CakePreview({ config, message = '', className = '' }: CakePreviewProps) {
  const uid = useId().replace(/:/g, '');
  const reduce = useReducedMotion();

  const palette = studioPalettes.find((p) => p.id === config.palette) ?? studioPalettes[0];
  const frosting = studioFrostings.find((f) => f.id === config.frosting) ?? studioFrostings[0];
  const shape = studioShapes.find((s) => s.id === config.shape) ?? studioShapes[0];
  const theme = studioThemes.find((t) => t.id === config.theme);
  const flavour = studioFlavours.find((f) => f.id === config.flavour);
  const has = (id: string) => config.decorations.includes(id);

  const isGanache = frosting.id === 'ganache';
  const body = isGanache ? '#6C4A3A' : palette.main;
  const topColor = isGanache ? '#7C5847' : palette.soft;
  const accent = palette.accent;
  const gold = '#C2A05E';
  const sponge = '#E5C9A1';
  const tiers: TierGeom[] = Array.from({ length: config.tiers }, (_, index) => {
    const width = BASE_W * Math.pow(0.78, index);
    const top = BOTTOM_Y - TIER_H * (index + 1);
    return { index, width, x0: CX - width / 2, x1: CX + width / 2, top, bottom: top + TIER_H, height: TIER_H };
  });
  const topTier = tiers[tiers.length - 1];
  const bottomTier = tiers[0];

  const floral = has('florals') || theme?.id === 'floral';
  const piped = has('piping') || theme?.id === 'vintage';
  const goldLeaf = has('gold-leaf') || theme?.id === 'elegant';
  const pearls = has('pearls');
  const fruit = has('fruit');
  const macarons = has('macarons');
  const drip = has('drip') || isGanache;
  const topper = has('topper');
  const birthday = config.occasion === 'birthday';
  const hasCrown = topper || (birthday && !topper);
  const viewTop = Math.max(24, topTier.top - (hasCrown ? 72 : 46));
  const viewBox = `50 ${viewTop} 360 ${478 - viewTop}`;

  const displayMessage = message.trim().slice(0, 22);
  const fontSize = Math.max(10, 17 - Math.max(0, displayMessage.length - 11) * 0.55);

  const renderTier = (tier: TierGeom) => {
    const gradId = `${uid}-tier-${tier.index}`;
    if (shape.id === 'heart') {
      const path =
        'M50 88 C20 64 4 46 4 28 C4 10 22 4 38 10 C44 12 48 16 50 20 C52 16 56 12 62 10 C78 4 96 10 96 28 C96 46 80 64 50 88 Z';
      return (
        <g key={tier.index}>
          <g transform={`translate(${tier.x0}, ${tier.top}) scale(${tier.width / 100}, ${tier.height / 100})`}>
            <defs>
              <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor={lighten(body, 10)} />
                <stop offset="60%" stopColor={body} />
                <stop offset="100%" stopColor={accent} stopOpacity="0.55" />
              </linearGradient>
            </defs>
            <path d={path} fill={`url(#${gradId})`} />
            <path d={path} fill={topColor} opacity="0.28" transform="translate(4 3) scale(0.92)" />
            <path d={path} fill="none" stroke={accent} strokeOpacity="0.35" strokeWidth="0.8" />
          </g>
        </g>
      );
    }
    if (shape.id === 'square') {
      return (
        <g key={tier.index}>
          <defs>
            <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor={lighten(body, 12)} />
              <stop offset="62%" stopColor={body} />
              <stop offset="100%" stopColor={accent} stopOpacity="0.5" />
            </linearGradient>
          </defs>
          <rect x={tier.x0} y={tier.top} width={tier.width} height={tier.height} rx={5} fill={`url(#${gradId})`} />
          <rect x={tier.x0} y={tier.top} width={tier.width} height={10} rx={5} fill={topColor} opacity={0.95} />
          <line x1={tier.x0} y1={tier.top + 10} x2={tier.x1} y2={tier.top + 10} stroke={accent} strokeOpacity={0.25} />
          <line x1={tier.x0 + 4} y1={tier.bottom - 3} x2={tier.x1 - 4} y2={tier.bottom - 3} stroke={accent} strokeOpacity={0.18} />
        </g>
      );
    }
    const rx = tier.width / 2;
    const ry = 9;
    return (
      <g key={tier.index}>
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor={lighten(body, 14)} />
            <stop offset="58%" stopColor={body} />
            <stop offset="100%" stopColor={accent} stopOpacity="0.55" />
          </linearGradient>
        </defs>
        <ellipse cx={CX} cy={tier.bottom} rx={rx} ry={ry} fill={body} />
        <rect x={tier.x0} y={tier.top + ry} width={tier.width} height={tier.height - ry} fill={`url(#${gradId})`} />
        <ellipse cx={CX} cy={tier.top + ry} rx={rx} ry={ry} fill={topColor} />
        <ellipse cx={CX} cy={tier.top + ry} rx={rx} ry={ry} fill="none" stroke={accent} strokeOpacity={0.28} />
      </g>
    );
  };

  return (
    <div className={`cake-preview ${className}`}>
      <svg viewBox={viewBox} role="img" aria-label={`Preview of a ${config.tiers} tier ${shape.name.toLowerCase()} cake in ${palette.name}`}>
        <defs>
          <linearGradient id={`${uid}-plate`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FBF3E8" />
            <stop offset="100%" stopColor="#EBDCCC" />
          </linearGradient>
          <radialGradient id={`${uid}-halo`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </radialGradient>
        </defs>

        <ellipse cx={CX} cy={310} rx={190} ry={170} fill={`url(#${uid}-halo)`} />
        <path
          d="M92 400 L92 236 A138 138 0 0 1 368 236 L368 400"
          fill="none"
          stroke="rgba(62,44,37,0.16)"
          strokeDasharray="2 7"
        />
        <circle cx="70" cy="140" r="3" fill={accent} opacity="0.55" />
        <circle cx="396" cy="196" r="2.4" fill={accent} opacity="0.5" />
        <circle cx="118" cy="88" r="2" fill={accent} opacity="0.4" />
        <path d="M388 116c1.1 4.7 3.2 6.8 7.9 7.9-4.7 1.1-6.8 3.2-7.9 7.9-1.1-4.7-3.2-6.8-7.9-7.9 4.7-1.1 6.8-3.2 7.9-7.9Z" fill={accent} opacity="0.5" />

        <ellipse cx={CX} cy={446} rx={72} ry={13} fill="#E3D2C0" />
        <rect x={CX - 12} y={404} width={24} height={44} fill="#EADBCB" />
        <ellipse cx={CX} cy={402} rx={162} ry={19} fill={`url(#${uid}-plate)`} stroke="rgba(62,44,37,0.18)" />
        <ellipse cx={CX} cy={398} rx={162} ry={19} fill={`url(#${uid}-plate)`} stroke="rgba(62,44,37,0.16)" />
        <ellipse cx={CX} cy={398} rx={140} ry={13} fill="none" stroke="rgba(62,44,37,0.08)" />

        <motion.g
          key={`${config.tiers}-${shape.id}`}
          initial={reduce ? false : { opacity: 0, y: 14, scale: 0.985 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          style={{ transformOrigin: '230px 394px' }}
          className="cake-stack"
        >
          {tiers.map((tier) => renderTier(tier))}

          {frosting.finish === 'semi' &&
            tiers.map((tier) => (
              <rect
                key={`semi-${tier.index}`}
                x={tier.x0 + 2}
                y={tier.bottom - 13}
                width={tier.width - 4}
                height={11}
                fill={sponge}
                opacity={0.85}
              />
            ))}

          {frosting.finish === 'rustic' &&
            tiers.map((tier) =>
              Array.from({ length: Math.round(tier.width / 22) }, (_, i) => {
                const step = tier.width / Math.max(1, Math.round(tier.width / 22) - 1);
                return (
                  <circle
                    key={`scallop-${tier.index}-${i}`}
                    cx={tier.x0 + 8 + i * (step - 2)}
                    cy={tier.top + 10}
                    r={5}
                    fill={topColor}
                    stroke={accent}
                    strokeOpacity={0.18}
                  />
                );
              }),
            )}

          {piped &&
            tiers.map((tier) =>
              Array.from({ length: Math.round(tier.width / 13) }, (_, i) => (
                <circle
                  key={`pipe-${tier.index}-${i}`}
                  cx={tier.x0 + 8 + i * 13}
                  cy={tier.bottom - 2}
                  r={2.4}
                  fill={topColor}
                  stroke={accent}
                  strokeOpacity={0.3}
                  strokeWidth={0.5}
                />
              )),
            )}

          {pearls &&
            tiers.map((tier) =>
              Array.from({ length: Math.round(tier.width / 24) }, (_, i) => (
                <circle
                  key={`pearl-${tier.index}-${i}`}
                  cx={tier.x0 + 12 + i * 24}
                  cy={tier.top + 18 + (i % 2) * 9}
                  r={2.6}
                  fill="#FBF4EA"
                  stroke={gold}
                  strokeWidth={0.5}
                />
              )),
            )}

          {drip && (
            <g fill={accent} opacity={0.78}>
              {Array.from({ length: 7 }, (_, i) => {
                const width = topTier.width - 26;
                const x = topTier.x0 + 13 + (i * width) / 6;
                const length = 12 + ((i * 7) % 3) * 6;
                return <rect key={`drip-${i}`} x={x - 3} y={topTier.top + 8} width={6} height={length} rx={3} />;
              })}
            </g>
          )}

          {floral && (
            <g>
              <Flower x={topTier.x0 + 12} y={topTier.top + 6} r={11} soft={palette.soft} accent={accent} gold={gold} />
              <Flower x={topTier.x1 - 10} y={topTier.top + 12} r={9} soft={palette.soft} accent={accent} gold={gold} />
              <Flower x={CX + 4} y={topTier.top + 2} r={8} soft={lighten(palette.soft, 6)} accent={accent} gold={gold} />
              {tiers.slice(0, Math.max(1, tiers.length - 1)).map((tier) => (
                <g key={`flower-tier-${tier.index}`}>
                  <Flower x={tier.x0 + 14} y={tier.top + 10} r={10} soft={palette.soft} accent={accent} gold={gold} />
                  <Flower x={tier.x1 - 16} y={tier.top + 16} r={8} soft={lighten(palette.soft, 8)} accent={accent} gold={gold} />
                  <ellipse cx={tier.x0 + 28} cy={tier.top + 16} rx={7} ry={3} fill="#9BAA8C" opacity={0.7} transform={`rotate(-25 ${tier.x0 + 28} ${tier.top + 16})`} />
                </g>
              ))}
            </g>
          )}

          {goldLeaf &&
            [
              [0.22, 0.45],
              [0.7, 0.3],
              [0.42, 0.7],
              [0.8, 0.6],
              [0.33, 0.25],
            ].map(([px, py], i) => {
              const tier = tiers[i % tiers.length];
              return (
                <rect
                  key={`gold-${i}`}
                  x={tier.x0 + tier.width * px}
                  y={tier.top + tier.height * py}
                  width={7}
                  height={4}
                  fill={gold}
                  opacity={0.9}
                  transform={`rotate(${i * 24 - 20} ${tier.x0 + tier.width * px} ${tier.top + tier.height * py})`}
                />
              );
            })}

          {fruit && (
            <g>
              <circle cx={topTier.x0 + 26} cy={topTier.top + 4} r={7} fill="#B4574F" />
              <circle cx={topTier.x0 + 38} cy={topTier.top + 9} r={5.5} fill="#8E3E3E" />
              <circle cx={topTier.x1 - 26} cy={topTier.top + 5} r={6.5} fill="#B4574F" />
              <path d={`M${CX - 4} ${topTier.top + 4} q10 -10 20 -2`} stroke="#8B9A75" strokeWidth="2" fill="none" />
              <path d={`M${CX + 6} ${topTier.top + 3} q-6 -12 -16 -8`} stroke="#8B9A75" strokeWidth="2" fill="none" />
            </g>
          )}

          {macarons && (
            <g>
              {[0, 1, 2].map((i) => {
                const x = topTier.x0 + topTier.width * 0.36 + i * 22;
                const y = topTier.top - 6;
                return (
                  <g key={`mac-${i}`}>
                    <ellipse cx={x} cy={y} rx={9} ry={5} fill={i === 1 ? palette.accent : palette.soft} />
                    <ellipse cx={x} cy={y + 4} rx={8} ry={3.4} fill={lighten(palette.soft, 10)} />
                    <rect x={x - 8} y={y + 2} width={16} height={2} rx={1} fill={accent} opacity={0.7} />
                  </g>
                );
              })}
            </g>
          )}

          {topper && (
            <g>
              <line x1={CX} y1={topTier.top} x2={CX} y2={topTier.top - 34} stroke={gold} strokeWidth={2} />
              <path
                d={`M${CX} ${topTier.top - 52} l4.2 8.5 9.4 1.4 -6.8 6.6 1.6 9.3 -8.4 -4.4 -8.4 4.4 1.6 -9.3 -6.8 -6.6 9.4 -1.4Z`}
                fill={gold}
              />
            </g>
          )}

          {birthday && !topper && (
            <g>
              {[0, 1, 2].map((i) => {
                const x = CX - 18 + i * 18;
                return (
                  <g key={`candle-${i}`}>
                    <rect x={x - 1.6} y={topTier.top - 20} width={3.2} height={20} rx={1.5} fill={i === 1 ? accent : palette.soft} stroke={accent} strokeOpacity={0.3} />
                    <ellipse cx={x} cy={topTier.top - 25} rx={2.6} ry={5} fill="#E6B26B" />
                    <ellipse cx={x} cy={topTier.top - 25} rx={1.2} ry={2.6} fill="#FBF0D8" />
                  </g>
                );
              })}
            </g>
          )}

          {theme?.id === 'whimsical' && (
            <g opacity={0.85}>
              {[
                [0.2, 0.6, '#D9A79E'],
                [0.35, 0.35, '#B9C6A4'],
                [0.55, 0.75, '#EAD3A2'],
                [0.72, 0.4, '#C58A7C'],
                [0.48, 0.2, '#AFC0B2'],
              ].map(([px, py, color], i) => {
                const tier = tiers[i % tiers.length];
                return <circle key={`confetti-${i}`} cx={tier.x0 + Number(px) * tier.width} cy={tier.top + Number(py) * tier.height} r={2.2} fill={String(color)} />;
              })}
            </g>
          )}

          {displayMessage && (
            <text
              x={CX}
              y={bottomTier.bottom - bottomTier.height / 2 + fontSize * 0.35}
              textAnchor="middle"
              fontFamily="'Cormorant Garamond', Georgia, serif"
              fontStyle="italic"
              fontSize={fontSize}
              fill={isGanache ? '#F7EDE2' : palette.ink}
              opacity={0.92}
            >
              {displayMessage}
            </text>
          )}
        </motion.g>
      </svg>

      <div className="cake-preview__chips" aria-hidden="true">
        <span className="cake-chip">
          <i style={{ background: palette.main }} />
          {palette.name}
        </span>
        <span className="cake-chip">{config.tiers} tier{config.tiers > 1 ? 's' : ''}</span>
        {flavour && <span className="cake-chip">{flavour.name}</span>}
      </div>
    </div>
  );
}
