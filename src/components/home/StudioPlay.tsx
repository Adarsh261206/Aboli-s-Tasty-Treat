import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Minus, Plus } from 'lucide-react';
import { CakePreview } from '../CakePreview';
import { Stamp } from '../Stamp';
import { SplitText } from '../SplitText';
import { Reveal } from '../Reveal';
import { priceBreakdown, studioPalettes } from '../../data/studio';
import type { StudioConfig } from '../../data/studio';
import { formatINR } from '../../lib/format';

const palettes = [studioPalettes[0], studioPalettes[1], studioPalettes[2], studioPalettes[3]];

export function StudioPlay() {
  const [paletteIndex, setPaletteIndex] = useState(0);
  const [tiers, setTiers] = useState(3);

  const config: StudioConfig = useMemo(
    () => ({
      occasion: 'wedding',
      shape: 'round',
      tiers,
      size: '8',
      flavour: 'pistachio',
      filling: 'raspberry',
      frosting: 'buttercream',
      palette: palettes[paletteIndex].id,
      theme: 'floral',
      decorations: ['florals', 'gold-leaf'],
    }),
    [tiers, paletteIndex],
  );

  const pricing = useMemo(() => priceBreakdown(config, ''), [config]);

  return (
    <section className="studio-play">
      <div className="container studio-play__grid">
        <div className="studio-play__copy">
          <Reveal>
            <span className="eyebrow">03 — The cake studio</span>
          </Reveal>
          <SplitText
            as="h2"
            className="studio-play__title"
            text="A cake should begin with a little *play*."
          />
          <Reveal delay={0.1}>
            <p>
              Move a palette. Add a tier. Watch the cake change. This is a small taste of the studio — the full
              version has seven considered steps and a brief we can bake from.
            </p>
          </Reveal>
          <Reveal delay={0.18} className="studio-play__list">
            <span>Occasion, shape &amp; tiers</span>
            <span>Flavour &amp; filling</span>
            <span>Palette, frosting &amp; theme</span>
            <span>Florals, pearls &amp; toppers</span>
          </Reveal>
          <Reveal delay={0.24} className="studio-play__cta">
            <Link to="/studio" className="btn btn--dark">
              Open the full studio <ArrowUpRight size={15} strokeWidth={1.5} />
            </Link>
            <span className="chero__hand">seven steps · one of a kind</span>
          </Reveal>
        </div>

        <div className="studio-play__bench">
          <span className="studio-play__paper" aria-hidden="true" />
          <Reveal className="studio-play__card" delay={0.1}>
            <div className="studio-play__card-head">
              <span>Test kitchen</span>
              <span className="studio-play__live">
                <i aria-hidden="true" /> Live preview
              </span>
            </div>

            <div className="studio-play__cake">
              <CakePreview config={config} />
            </div>

            <div className="studio-play__controls">
              <div className="studio-play__control">
                <span>Palette</span>
                <div className="studio-play__swatches">
                  {palettes.map((palette, index) => (
                    <button
                      key={palette.id}
                      type="button"
                      className={`studio-play__swatch ${paletteIndex === index ? 'is-active' : ''}`}
                      style={{ background: palette.main }}
                      onClick={() => setPaletteIndex(index)}
                      aria-label={`Try ${palette.name}`}
                      aria-pressed={paletteIndex === index}
                    />
                  ))}
                </div>
              </div>

              <div className="studio-play__control">
                <span>Tiers</span>
                <div className="studio-play__tiers">
                  <button
                    type="button"
                    onClick={() => setTiers((value) => Math.max(1, value - 1))}
                    aria-label="Remove a tier"
                    disabled={tiers === 1}
                  >
                    <Minus size={11} strokeWidth={1.8} />
                  </button>
                  <strong aria-live="polite">{tiers}</strong>
                  <button
                    type="button"
                    onClick={() => setTiers((value) => Math.min(3, value + 1))}
                    aria-label="Add a tier"
                    disabled={tiers === 3}
                  >
                    <Plus size={11} strokeWidth={1.8} />
                  </button>
                </div>
              </div>
            </div>

            <div className="studio-play__meta">
              <span>
                {palettes[paletteIndex].name} · {tiers} tier{tiers > 1 ? 's' : ''} · approx. {pricing.servings}{' '}
                servings
              </span>
              <strong>{formatINR(pricing.total)}</strong>
            </div>
          </Reveal>

          <span className="studio-play__note" aria-hidden="true">
            try a palette — it&rsquo;s the fun part
          </span>
          <Stamp className="studio-play__stamp" text="Design your own · Your imagination, our creation · " />
        </div>
      </div>
    </section>
  );
}
