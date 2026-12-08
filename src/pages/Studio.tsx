import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import type { LucideIcon } from 'lucide-react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Baby,
  Briefcase,
  CakeSlice,
  CalendarDays,
  Check,
  CheckCircle2,
  Gem,
  Heart,
  Mail,
  MapPin,
  MessageCircle,
  Pencil,
  Phone,
  Sparkles,
  Upload,
  User,
  X,
} from 'lucide-react';
import { CakePreview } from '../components/CakePreview';
import { Reveal } from '../components/Reveal';
import { SplitText } from '../components/SplitText';
import { EASE } from '../components/Reveal';
import { formatDate, formatINR, minDeliveryDate, orderRef } from '../lib/format';
import { scrollToElement, lockScroll, unlockScroll } from '../lib/scroll';
import { studioLocations } from '../data/site';
import {
  initialStudioConfig,
  priceBreakdown,
  studioDecorations,
  studioFillings,
  studioFlavours,
  studioFrostings,
  studioOccasions,
  studioPalettes,
  studioShapes,
  studioSizes,
  studioThemes,
  studioTiers,
  studioTimeSlots,
} from '../data/studio';
import type { StudioConfig } from '../data/studio';
import { usePageTitle } from '../lib/usePageTitle';

const OCCASION_ICONS: Record<string, LucideIcon> = {
  birthday: CakeSlice,
  wedding: Gem,
  anniversary: Heart,
  'baby-shower': Baby,
  corporate: Briefcase,
  'just-because': Sparkles,
};

const SHAPES = ['round', 'square', 'heart'] as const;

const stepMeta = [
  {
    title: 'What are we celebrating?',
    text: 'Every cake begins with an occasion. Choose the one closest to your moment.',
  },
  {
    title: 'Shape & tiers',
    text: 'The architecture of your cake. Choose a silhouette, then decide how high we go.',
  },
  {
    title: 'Size & servings',
    text: 'Sizing refers to the base tier. Choose the portion that fits your table.',
  },
  {
    title: 'Flavour & filling',
    text: 'The part everyone remembers. Choose a sponge and something lovely inside.',
  },
  {
    title: 'Finish the look',
    text: 'Frosting, palette and theme — the visual language of your cake.',
  },
  {
    title: 'Decorations',
    text: 'The finishing touches. Choose as many as you like, or keep it beautifully bare.',
  },
  {
    title: 'Details & review',
    text: 'Where it is going, when, and how to reach you. Then check the whole brief.',
  },
];

interface Details {
  message: string;
  date: string;
  slot: string;
  location: string;
  address: string;
  notes: string;
  name: string;
  phone: string;
  email: string;
}

interface UploadFile {
  name: string;
  size: number;
  url: string;
}

const emptyDetails: Details = {
  message: '',
  date: '',
  slot: studioTimeSlots[0],
  location: '',
  address: '',
  notes: '',
  name: '',
  phone: '',
  email: '',
};

function ShapeGlyph({ id }: { id: string }) {
  if (id === 'square') {
    return (
      <svg viewBox="0 0 60 60" className="shape-glyph" aria-hidden="true">
        <rect x="12" y="12" width="36" height="36" rx="4" fill="none" stroke="currentColor" strokeWidth="1.2" />
        <rect x="18" y="18" width="24" height="24" rx="2" fill="none" stroke="currentColor" strokeWidth="0.6" opacity="0.5" />
      </svg>
    );
  }
  if (id === 'heart') {
    return (
      <svg viewBox="0 0 60 60" className="shape-glyph" aria-hidden="true">
        <path
          d="M30 49C16 38 8 29 8 21c0-8 6-13 13-13 4 0 7.4 2 9 5 1.6-3 5-5 9-5 7 0 13 5 13 13 0 8-8 17-22 28Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
        />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 60 60" className="shape-glyph" aria-hidden="true">
      <circle cx="30" cy="30" r="19" fill="none" stroke="currentColor" strokeWidth="1.2" />
      <ellipse cx="30" cy="24" rx="19" ry="6" fill="none" stroke="currentColor" strokeWidth="0.6" opacity="0.5" />
    </svg>
  );
}

function TierGlyph({ count }: { count: number }) {
  return (
    <span className="tier-glyph" aria-hidden="true">
      {Array.from({ length: count }, (_, i) => (
        <span
          key={i}
          style={{
            width: `${46 - i * 9}px`,
            height: '7px',
            background: i === count - 1 ? 'var(--terracotta)' : 'var(--cocoa)',
            opacity: 1 - i * 0.12,
          }}
        />
      ))}
    </span>
  );
}

export function Studio() {
  usePageTitle('Custom Cake Studio');
  const [step, setStep] = useState(0);
  const [direction, setDirection] = useState(1);
  const [config, setConfig] = useState<StudioConfig>({
    ...initialStudioConfig,
    decorations: [...initialStudioConfig.decorations],
  });
  const [details, setDetails] = useState<Details>({ ...emptyDetails, date: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [file, setFile] = useState<UploadFile | null>(null);
  const [fileError, setFileError] = useState('');
  const [dragging, setDragging] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [enquiryId, setEnquiryId] = useState<string | null>(null);
  const [previewOpen, setPreviewOpen] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);
  const wizardRef = useRef<HTMLDivElement>(null);
  const minDate = minDeliveryDate(5);

  useEffect(() => {
    return () => {
      if (file) URL.revokeObjectURL(file.url);
    };
  }, [file]);

  useEffect(() => {
    if (enquiryId) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [enquiryId]);

  useEffect(() => {
    if (!previewOpen) return undefined;
    lockScroll();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setPreviewOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      unlockScroll();
      window.removeEventListener('keydown', onKey);
    };
  }, [previewOpen]);

  const occasion = studioOccasions.find((o) => o.id === config.occasion);
  const shape = studioShapes.find((s) => s.id === config.shape) ?? studioShapes[0];
  const size = studioSizes.find((s) => s.id === config.size) ?? studioSizes[0];
  const flavour = studioFlavours.find((f) => f.id === config.flavour);
  const filling = studioFillings.find((f) => f.id === config.filling);
  const frosting = studioFrostings.find((f) => f.id === config.frosting) ?? studioFrostings[0];
  const palette = studioPalettes.find((p) => p.id === config.palette) ?? studioPalettes[0];
  const theme = studioThemes.find((t) => t.id === config.theme);
  const location = studioLocations.find((l) => l.id === details.location);
  const decorationNames = config.decorations
    .map((id) => studioDecorations.find((d) => d.id === id)?.name)
    .filter(Boolean) as string[];

  const pricing = useMemo(() => priceBreakdown(config, details.location), [config, details.location]);

  const updateConfig = <K extends keyof StudioConfig>(key: K, value: StudioConfig[K]) => {
    setConfig((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => (prev[key] ? { ...prev, [key]: '' } : prev));
  };

  const updateDetails = (key: keyof Details, value: string) => {
    setDetails((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => (prev[key] ? { ...prev, [key]: '' } : prev));
  };

  const toggleDecoration = (id: string) => {
    setConfig((prev) => ({
      ...prev,
      decorations: prev.decorations.includes(id)
        ? prev.decorations.filter((d) => d !== id)
        : [...prev.decorations, id],
    }));
  };

  const validateStep = (index: number): Record<string, string> => {
    const next: Record<string, string> = {};
    if (index === 0 && !config.occasion) next.occasion = 'Choose the occasion for your cake.';
    if (index === 3) {
      if (!config.flavour) next.flavour = 'Choose a flavour for your sponge.';
      if (!config.filling) next.filling = 'Choose a filling.';
    }
    if (index === 4 && !config.theme) next.theme = 'Choose a theme for the finish.';
    if (index === 6) {
      if (!details.date) next.date = 'Choose a delivery date.';
      else if (details.date < minDate) next.date = 'We need at least 5 days’ notice for bespoke cakes.';
      if (!details.slot) next.slot = 'Choose a delivery window.';
      if (!details.location) next.location = 'Choose your delivery area.';
      if (details.address.trim().length < 8) next.address = 'Please add a delivery address.';
      if (details.name.trim().length < 2) next.name = 'Please share your name.';
      if (details.phone.replace(/\D/g, '').length !== 10) next.phone = 'Enter a 10-digit mobile number.';
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(details.email)) next.email = 'Enter a valid email address.';
    }
    return next;
  };

  const hasErrors = Object.values(errors).some(Boolean);

  const bringStepIntoView = () => {
    window.setTimeout(() => scrollToElement(wizardRef.current, -84), 80);
  };

  const goNext = () => {
    const stepErrors = validateStep(step);
    if (Object.keys(stepErrors).length > 0) {
      setErrors(stepErrors);
      return;
    }
    setErrors({});
    setDirection(1);
    setStep((s) => Math.min(6, s + 1));
    bringStepIntoView();
  };

  const goBack = () => {
    setErrors({});
    setDirection(-1);
    setStep((s) => Math.max(0, s - 1));
    bringStepIntoView();
  };

  const goto = (next: number) => {
    setErrors({});
    setDirection(next > step ? 1 : -1);
    setStep(next);
    bringStepIntoView();
  };

  const handleFile = (incoming: File | undefined) => {
    if (!incoming) return;
    if (!incoming.type.startsWith('image/')) {
      setFileError('Please upload an image (JPG, PNG or WebP).');
      return;
    }
    if (incoming.size > 5 * 1024 * 1024) {
      setFileError('That image is over 5MB. Try a smaller one.');
      return;
    }
    setFileError('');
    setFile({ name: incoming.name, size: incoming.size, url: URL.createObjectURL(incoming) });
  };

  const removeFile = () => {
    if (file) URL.revokeObjectURL(file.url);
    setFile(null);
    setFileError('');
    if (fileRef.current) fileRef.current.value = '';
  };

  const submit = () => {
    const all: Record<string, string> = {};
    let firstInvalid = -1;
    for (let i = 0; i < 7; i += 1) {
      const stepErrors = validateStep(i);
      if (Object.keys(stepErrors).length > 0 && firstInvalid === -1) firstInvalid = i;
      Object.assign(all, stepErrors);
    }
    if (firstInvalid !== -1) {
      setErrors(all);
      setDirection(-1);
      setStep(firstInvalid);
      bringStepIntoView();
      return;
    }
    setSubmitting(true);
    window.setTimeout(() => {
      setEnquiryId(orderRef('STD'));
      setSubmitting(false);
    }, 1200);
  };

  const whatsappMessage = useMemo(() => {
    const lines = [
      "Hello Aboli's Tasty Treat! I'd like to enquire about a custom cake.",
      '',
      `Occasion: ${occasion?.name ?? '—'}`,
      `Shape: ${shape.name}`,
      `Tiers: ${config.tiers}`,
      `Size: ${size.name} (approx. ${pricing.servings} servings)`,
      `Flavour: ${flavour?.name ?? '—'}`,
      `Filling: ${filling?.name ?? '—'}`,
      `Frosting: ${frosting.name}`,
      `Palette: ${palette.name}`,
      `Theme: ${theme?.name ?? '—'}`,
      `Decorations: ${decorationNames.length ? decorationNames.join(', ') : 'None'}`,
      `Message on cake: ${details.message || 'None'}`,
      `Delivery: ${formatDate(details.date)} · ${details.slot}`,
      `Location: ${location?.name ?? '—'}`,
      `Address: ${details.address || '—'}`,
      `Reference image: ${file ? `${file.name} (I will share it in this chat)` : 'None'}`,
      `Estimate: ${formatINR(pricing.total)}`,
      '',
      `Name: ${details.name || '—'}`,
      `Phone: ${details.phone || '—'}`,
      `Email: ${details.email || '—'}`,
    ];
    return lines.join('\n');
  }, [occasion, shape, config.tiers, size, pricing, flavour, filling, frosting, palette, theme, decorationNames, details, location, file]);

  const whatsappUrl = useMemo(
    () => `https://wa.me/919876543210?text=${encodeURIComponent(whatsappMessage)}`,
    [whatsappMessage],
  );

  const reset = () => {
    setConfig({ ...initialStudioConfig, decorations: [] });
    setDetails({ ...emptyDetails });
    removeFile();
    setErrors({});
    setStep(0);
    setDirection(1);
    setEnquiryId(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const branchingMap = [
    { label: 'Occasion', value: occasion?.name ?? 'Not chosen', step: 0 },
    { label: 'Shape & tiers', value: `${shape.name} · ${config.tiers} tier${config.tiers > 1 ? 's' : ''}`, step: 1 },
    { label: 'Size', value: `${size.name} · approx. ${pricing.servings} servings`, step: 2 },
    { label: 'Flavour', value: flavour ? `${flavour.name} · ${filling?.name ?? 'filling not chosen'}` : 'Not chosen', step: 3 },
    { label: 'Finish', value: theme ? `${frosting.name} · ${palette.name} · ${theme.name}` : 'Theme not chosen', step: 4 },
    {
      label: 'Decorations',
      value: decorationNames.length ? decorationNames.join(', ') : 'None selected',
      step: 5,
    },
    { label: 'Details', value: details.date ? `${formatDate(details.date)} · ${details.slot}` : 'Not completed', step: 6 },
  ];

  if (enquiryId) {
    return (
      <div className="studio-done">
        <div className="container studio-done__grid">
          <div className="studio-done__stage">
            <CakePreview config={config} message={details.message} />
          </div>
          <div className="studio-done__body">
            <motion.span
              className="studio-done__icon"
              initial={{ scale: 0, rotate: -16 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: 'spring', stiffness: 220, damping: 18 }}
            >
              <CheckCircle2 size={30} strokeWidth={1.3} />
            </motion.span>
            <Reveal>
              <span className="eyebrow">Enquiry sent · {enquiryId}</span>
            </Reveal>
            <SplitText as="h1" className="studio-done__title" text="Your cake is taking *shape*." delay={0.05} />
            <p className="studio-done__lede">
              Thank you, {details.name.split(' ')[0]}. We have your brief and will reply within 24 hours to confirm
              the details, the final quote and the delivery.
            </p>

            <div className="studio-done__summary">
              {branchingMap.map((row) => (
                <div key={row.label}>
                  <span>{row.label}</span>
                  <strong>{row.value}</strong>
                </div>
              ))}
              <div className="studio-done__total">
                <span>Estimated total</span>
                <strong>{formatINR(pricing.total)}</strong>
              </div>
            </div>

            <div className="studio-done__actions">
              <a href={whatsappUrl} target="_blank" rel="noreferrer" className="btn btn--dark">
                <MessageCircle size={16} strokeWidth={1.4} /> Send on WhatsApp
              </a>
              <button type="button" className="btn btn--ghost" onClick={reset}>
                Start another enquiry
              </button>
            </div>
            <p className="studio-done__fine">
              A 50% advance confirms your date. Delivery charges are confirmed in your final quote.
            </p>
            <Link to="/shop" className="link-line studio-done__link">
              Back to the collection <ArrowUpRight size={14} strokeWidth={1.5} />
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="studio-page">
      <section className="studio-hero">
        <div className="container studio-hero__inner">
          <div>
            <Reveal>
              <span className="eyebrow">The custom cake studio · Design your own</span>
            </Reveal>
            <SplitText as="h1" className="studio-hero__title" text="Your imagination, our *creation*." />
            <Reveal delay={0.2}>
              <p className="studio-hero__lede">
                Seven considered steps, a live preview and an instant estimate. Build the cake in your head, watch
                it come to life, then send the whole brief to our atelier.
              </p>
            </Reveal>
          </div>
          <Reveal className="studio-hero__aside" delay={0.3}>
            <div className="studio-hero__badge">
              <span className="studio-hero__badge-label">From</span>
              <span className="studio-hero__badge-value">&#8377;2,200</span>
              <span className="studio-hero__badge-note">5 days&rsquo; notice</span>
            </div>
            <p>No payment needed to enquire. We reply within 24 hours with the final quote.</p>
          </Reveal>
        </div>
      </section>

      <section className="studio-shell container" id="studio-shell">
        <div className="studio-stage">
          <div className="studio-stage__inner">
            <div className="studio-stage__head">
              <span className="eyebrow">Live preview</span>
              <span className="studio-stage__live">
                <i aria-hidden="true" /> Designed by you
              </span>
            </div>

            <div className="studio-stage__preview">
              <CakePreview config={config} message={details.message} />
            </div>

            <div className="studio-stage__estimate">
              <div>
                <span className="studio-stage__estimate-label">Estimated total</span>
                <strong aria-live="polite">{formatINR(pricing.total)}</strong>
              </div>
              <div className="studio-stage__estimate-meta">
                <span>Approx. {pricing.servings} servings</span>
                <span>{config.tiers} tier{config.tiers > 1 ? 's' : ''} · {size.name}</span>
              </div>
            </div>

            <div className="studio-summary">
              <div className="studio-summary__head">
                <span className="eyebrow">Your brief</span>
                <span className="studio-summary__hint">Indicative quote</span>
              </div>
              {branchingMap.slice(0, 6).map((row) => (
                <button
                  key={row.label}
                  type="button"
                  className="studio-summary__row"
                  onClick={() => goto(row.step)}
                >
                  <span className="studio-summary__label">{row.label}</span>
                  <span className="studio-summary__value">{row.value}</span>
                  <Pencil size={11} strokeWidth={1.3} />
                </button>
              ))}
              <p className="studio-summary__note">Final quote confirmed by the atelier on WhatsApp.</p>
            </div>
          </div>
        </div>

        <div className="studio-wizard" ref={wizardRef}>
          <div className="studio-progress">
            <div className="studio-progress__top">
              <span className="eyebrow">Step {String(step + 1).padStart(2, '0')} — {stepMeta[step].title.split('?')[0]}</span>
              <span className="studio-progress__count">
                {step + 1} / 7
              </span>
            </div>
            <div className="studio-progress__bar">
              <motion.span
                initial={false}
                animate={{ width: `${((step + 1) / 7) * 100}%` }}
                transition={{ duration: 0.55, ease: EASE }}
              />
            </div>
            <div className="studio-progress__dots" role="tablist" aria-label="Studio steps">
              {stepMeta.map((meta, i) => (
                <button
                  key={meta.title}
                  type="button"
                  className={`studio-progress__dot ${i === step ? 'is-active' : ''} ${i < step ? 'is-done' : ''}`}
                  onClick={() => goto(i)}
                  aria-label={`Step ${i + 1}: ${meta.title}`}
                  aria-selected={i === step}
                  role="tab"
                >
                  <span>{i + 1}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="studio-panel">
            <header className="studio-panel__head">
              <div>
                <h2>{stepMeta[step].title}</h2>
                <p>{stepMeta[step].text}</p>
              </div>
              <span className="studio-panel__step">{String(step + 1).padStart(2, '0')}</span>
            </header>

            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={step}
                custom={direction}
                initial={{ opacity: 0, x: direction * 32 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: direction * -24 }}
                transition={{ duration: 0.4, ease: EASE }}
                className="studio-step-body"
              >
                {step === 0 && (
                  <div className="studio-options studio-options--occasions">
                    {studioOccasions.map((item) => {
                      const Icon = OCCASION_ICONS[item.id] ?? Sparkles;
                      const active = config.occasion === item.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          className={`studio-option studio-option--occasion ${active ? 'is-active' : ''}`}
                          onClick={() => updateConfig('occasion', item.id)}
                          aria-pressed={active}
                        >
                          <span className="studio-option__icon">
                            <Icon size={22} strokeWidth={1.2} />
                          </span>
                          <span className="studio-option__name">{item.name}</span>
                          <span className="studio-option__note">{item.note}</span>
                          <span className="studio-option__check">
                            <Check size={12} strokeWidth={2} />
                          </span>
                        </button>
                      );
                    })}
                  </div>
                )}

                {step === 1 && (
                  <div className="studio-split">
                    <div className="studio-field">
                      <span className="studio-field__label">Shape</span>
                      <div className="shape-options">
                        {SHAPES.map((id) => {
                          const option = studioShapes.find((s) => s.id === id)!;
                          const active = config.shape === id;
                          return (
                            <button
                              key={id}
                              type="button"
                              className={`shape-option ${active ? 'is-active' : ''}`}
                              onClick={() => updateConfig('shape', id)}
                              aria-pressed={active}
                            >
                              <ShapeGlyph id={id} />
                              <span className="shape-option__name">{option.name}</span>
                              <span className="shape-option__note">
                                {option.price > 0 ? `+${formatINR(option.price)}` : 'Included'}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="studio-field">
                      <span className="studio-field__label">Tiers</span>
                      <div className="tier-options">
                        {studioTiers.map((tier) => {
                          const active = config.tiers === tier.id;
                          return (
                            <button
                              key={tier.id}
                              type="button"
                              className={`tier-option ${active ? 'is-active' : ''}`}
                              onClick={() => updateConfig('tiers', tier.id)}
                              aria-pressed={active}
                            >
                              <TierGlyph count={tier.id} />
                              <span className="tier-option__text">
                                <span className="tier-option__name">{tier.name}</span>
                                <span className="tier-option__note">{tier.note}</span>
                              </span>
                            </button>
                          );
                        })}
                      </div>
                      <p className="studio-field__hint">
                        Each tier adds roughly 56mm of height. Most celebrations land at two or three tiers.
                      </p>
                    </div>
                  </div>
                )}

                {step === 2 && (
                  <div className="size-options studio-options--sizes">
                    {studioSizes.map((option) => {
                      const active = config.size === option.id;
                      return (
                        <button
                          key={option.id}
                          type="button"
                          className={`size-option size-option--studio ${active ? 'is-active' : ''}`}
                          onClick={() => updateConfig('size', option.id)}
                          aria-pressed={active}
                        >
                          <span className="size-option__ring" aria-hidden="true">
                            <span style={{ width: `${Number(option.id) * 3 + 18}px`, height: `${Number(option.id) * 3 + 18}px` }} />
                          </span>
                          <span className="size-option__label">{option.name}</span>
                          <span className="size-option__servings">{option.note}</span>
                          <span className="size-option__price">approx. {option.servings * config.tiers} servings</span>
                        </button>
                      );
                    })}
                    <p className="studio-field__hint studio-field__hint--full">
                      Sizing refers to the base tier. We&rsquo;ll help you get the portions right — and there&rsquo;s
                      always room for a little extra.
                    </p>
                  </div>
                )}

                {step === 3 && (
                  <div className="studio-split">
                    <div className="studio-field">
                      <span className="studio-field__label">Flavour</span>
                      <div className="flavour-grid">
                        {studioFlavours.map((item) => {
                          const active = config.flavour === item.id;
                          return (
                            <button
                              key={item.id}
                              type="button"
                              className={`flavour-card ${active ? 'is-active' : ''}`}
                              onClick={() => updateConfig('flavour', item.id)}
                              aria-pressed={active}
                            >
                              <span className="flavour-card__swatch" style={{ background: item.swatch }} />
                              <span className="flavour-card__name">{item.name}</span>
                              <span className="flavour-card__note">{item.note}</span>
                              <span className="flavour-card__price">
                                {item.price > 0 ? `+${formatINR(item.price)}` : 'Included'}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="studio-field">
                      <span className="studio-field__label">Filling</span>
                      <div className="filling-options">
                        {studioFillings.map((item) => {
                          const active = config.filling === item.id;
                          return (
                            <button
                              key={item.id}
                              type="button"
                              className={`filling-option ${active ? 'is-active' : ''}`}
                              onClick={() => updateConfig('filling', item.id)}
                              aria-pressed={active}
                            >
                              <span className="filling-option__dot" />
                              <span className="filling-option__body">
                                <span className="filling-option__name">{item.name}</span>
                                <span className="filling-option__note">{item.note}</span>
                              </span>
                              <span className="filling-option__price">
                                {item.price > 0 ? `+${formatINR(item.price)}` : 'Included'}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                )}

                {step === 4 && (
                  <div className="studio-finish">
                    <div className="studio-field">
                      <span className="studio-field__label">Frosting finish</span>
                      <div className="frosting-options">
                        {studioFrostings.map((item) => {
                          const active = config.frosting === item.id;
                          return (
                            <button
                              key={item.id}
                              type="button"
                              className={`frosting-option ${active ? 'is-active' : ''}`}
                              onClick={() => updateConfig('frosting', item.id)}
                              aria-pressed={active}
                            >
                              <span className={`frosting-option__swatch frosting-option__swatch--${item.finish}`} />
                              <span className="frosting-option__name">{item.name}</span>
                              <span className="frosting-option__note">{item.note}</span>
                              <span className="frosting-option__price">
                                {item.price > 0 ? `+${formatINR(item.price)}` : 'Included'}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="studio-field">
                      <span className="studio-field__label">Colour palette</span>
                      <div className="palette-options">
                        {studioPalettes.map((item) => {
                          const active = config.palette === item.id;
                          return (
                            <button
                              key={item.id}
                              type="button"
                              className={`palette-option ${active ? 'is-active' : ''}`}
                              onClick={() => updateConfig('palette', item.id)}
                              aria-pressed={active}
                            >
                              <span className="palette-option__swatches">
                                <i style={{ background: item.main }} />
                                <i style={{ background: item.soft }} />
                                <i style={{ background: item.accent }} />
                              </span>
                              <span className="palette-option__name">{item.name}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="studio-field">
                      <span className="studio-field__label">Theme</span>
                      <div className="theme-options">
                        {studioThemes.map((item) => {
                          const active = config.theme === item.id;
                          return (
                            <button
                              key={item.id}
                              type="button"
                              className={`theme-option ${active ? 'is-active' : ''}`}
                              onClick={() => updateConfig('theme', item.id)}
                              aria-pressed={active}
                            >
                              <span className="theme-option__name">{item.name}</span>
                              <span className="theme-option__note">{item.note}</span>
                              <span className="theme-option__price">
                                {item.price > 0 ? `+${formatINR(item.price)}` : 'Included'}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                )}

                {step === 5 && (
                  <div className="studio-field">
                    <div className="studio-field__head">
                      <span className="studio-field__label">Decorations</span>
                      <span className="studio-field__hint">
                        Optional · {config.decorations.length} selected · +
                        {formatINR(
                          studioDecorations
                            .filter((d) => config.decorations.includes(d.id))
                            .reduce((sum, d) => sum + d.price, 0),
                        )}
                      </span>
                    </div>
                    <div className="decor-options">
                      {studioDecorations.map((item) => {
                        const active = config.decorations.includes(item.id);
                        return (
                          <button
                            key={item.id}
                            type="button"
                            className={`decor-option ${active ? 'is-active' : ''}`}
                            onClick={() => toggleDecoration(item.id)}
                            aria-pressed={active}
                          >
                            <span className="decor-option__check">
                              <Check size={12} strokeWidth={2} />
                            </span>
                            <span className="decor-option__body">
                              <span className="decor-option__name">{item.name}</span>
                              <span className="decor-option__note">{item.note}</span>
                            </span>
                            <span className="decor-option__price">+{formatINR(item.price)}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {step === 6 && (
                  <div className="studio-details">
                    <div className="studio-field">
                      <div className="studio-field__head">
                        <span className="studio-field__label">Message on the cake</span>
                        <span className="studio-field__hint">{details.message.length} / 80</span>
                      </div>
                      <input
                        className={`studio-input ${errors.message ? 'has-error' : ''}`}
                        value={details.message}
                        onChange={(e) => updateDetails('message', e.target.value.slice(0, 80))}
                        placeholder="Happy birthday, Aai"
                        aria-label="Message on the cake"
                      />
                      <p className="studio-field__hint">Hand-piped in chocolate or sugar lettering. Keep it short and sweet.</p>
                    </div>

                    <div className="studio-field">
                      <span className="studio-field__label">Reference image <em>(optional)</em></span>
                      {file ? (
                        <div className="upload upload--has-file">
                          <img src={file.url} alt="Your reference" />
                          <div className="upload__info">
                            <span className="upload__name">{file.name}</span>
                            <span className="upload__size">{(file.size / 1024 / 1024).toFixed(2)} MB</span>
                          </div>
                          <button type="button" className="upload__remove" onClick={removeFile} aria-label="Remove reference image">
                            <X size={16} strokeWidth={1.5} />
                          </button>
                        </div>
                      ) : (
                        <label
                          className={`upload ${dragging ? 'is-dragging' : ''}`}
                          onDragOver={(e) => {
                            e.preventDefault();
                            setDragging(true);
                          }}
                          onDragLeave={() => setDragging(false)}
                          onDrop={(e) => {
                            e.preventDefault();
                            setDragging(false);
                            handleFile(e.dataTransfer.files?.[0]);
                          }}
                        >
                          <input
                            ref={fileRef}
                            type="file"
                            accept="image/*"
                            onChange={(e) => handleFile(e.target.files?.[0])}
                          />
                          <span className="upload__icon">
                            <Upload size={20} strokeWidth={1.3} />
                          </span>
                          <span className="upload__title">Drop an inspiration image here</span>
                          <span className="upload__note">or click to browse · JPG, PNG, WebP · max 5MB</span>
                        </label>
                      )}
                      {fileError && <span className="field-error">{fileError}</span>}
                    </div>

                    <div className="studio-field">
                      <span className="studio-field__label">Delivery</span>
                      <div className="field-grid">
                        <div className={`field ${errors.date ? 'has-error' : ''}`}>
                          <label htmlFor="studio-date">
                            <CalendarDays size={12} strokeWidth={1.4} /> Date
                          </label>
                          <input
                            id="studio-date"
                            type="date"
                            min={minDate}
                            value={details.date}
                            onChange={(e) => updateDetails('date', e.target.value)}
                            aria-invalid={Boolean(errors.date)}
                          />
                          {errors.date && <span className="field-error">{errors.date}</span>}
                        </div>
                        <div className={`field ${errors.location ? 'has-error' : ''}`}>
                          <label htmlFor="studio-location">
                            <MapPin size={12} strokeWidth={1.4} /> Delivery area
                          </label>
                          <select
                            id="studio-location"
                            value={details.location}
                            onChange={(e) => updateDetails('location', e.target.value)}
                            aria-invalid={Boolean(errors.location)}
                          >
                            <option value="">Select an area</option>
                            {studioLocations.map((loc) => (
                              <option key={loc.id} value={loc.id}>
                                {loc.name} · {formatINR(loc.fee)}
                              </option>
                            ))}
                          </select>
                          {errors.location && <span className="field-error">{errors.location}</span>}
                        </div>
                        <div className={`field field--full ${errors.address ? 'has-error' : ''}`}>
                          <label htmlFor="studio-address">Delivery address</label>
                          <input
                            id="studio-address"
                            value={details.address}
                            onChange={(e) => updateDetails('address', e.target.value)}
                            aria-invalid={Boolean(errors.address)}
                            placeholder="Flat / house, street, landmark, pincode"
                          />
                          {errors.address && <span className="field-error">{errors.address}</span>}
                        </div>
                      </div>
                      <div className="slot-options">
                        {studioTimeSlots.map((slot) => (
                          <button
                            key={slot}
                            type="button"
                            className={`slot-option ${details.slot === slot ? 'is-active' : ''}`}
                            onClick={() => updateDetails('slot', slot)}
                            aria-pressed={details.slot === slot}
                          >
                            {slot}
                          </button>
                        ))}
                      </div>
                      {errors.slot && <span className="field-error">{errors.slot}</span>}
                    </div>

                    <div className="studio-field">
                      <span className="studio-field__label">Your details</span>
                      <div className="field-grid">
                        <div className={`field ${errors.name ? 'has-error' : ''}`}>
                          <label htmlFor="studio-name">
                            <User size={12} strokeWidth={1.4} /> Name
                          </label>
                          <input
                            id="studio-name"
                            value={details.name}
                            onChange={(e) => updateDetails('name', e.target.value)}
                            aria-invalid={Boolean(errors.name)}
                            autoComplete="name"
                            placeholder="Your name"
                          />
                          {errors.name && <span className="field-error">{errors.name}</span>}
                        </div>
                        <div className={`field ${errors.phone ? 'has-error' : ''}`}>
                          <label htmlFor="studio-phone">
                            <Phone size={12} strokeWidth={1.4} /> Mobile
                          </label>
                          <input
                            id="studio-phone"
                            value={details.phone}
                            onChange={(e) => updateDetails('phone', e.target.value)}
                            aria-invalid={Boolean(errors.phone)}
                            autoComplete="tel"
                            inputMode="tel"
                            placeholder="98765 43210"
                          />
                          {errors.phone && <span className="field-error">{errors.phone}</span>}
                        </div>
                        <div className={`field field--full ${errors.email ? 'has-error' : ''}`}>
                          <label htmlFor="studio-email">
                            <Mail size={12} strokeWidth={1.4} /> Email
                          </label>
                          <input
                            id="studio-email"
                            type="email"
                            value={details.email}
                            onChange={(e) => updateDetails('email', e.target.value)}
                            aria-invalid={Boolean(errors.email)}
                            autoComplete="email"
                            placeholder="you@example.com"
                          />
                          {errors.email && <span className="field-error">{errors.email}</span>}
                        </div>
                      </div>
                    </div>

                    <div className="studio-field">
                      <span className="studio-field__label">Anything else? <em>(optional)</em></span>
                      <textarea
                        className="studio-input studio-input--area"
                        value={details.notes}
                        onChange={(e) => updateDetails('notes', e.target.value)}
                        rows={3}
                        placeholder="Allergies, eggless, a colour to match, a surprise…"
                        aria-label="Additional notes"
                      />
                    </div>

                    <div className="studio-review">
                      <div className="studio-review__head">
                        <span className="eyebrow">Review your brief</span>
                        <span>Ref. will be generated on submit</span>
                      </div>
                      <div className="studio-review__rows">
                        {branchingMap.map((row) => (
                          <div key={row.label} className="studio-review__row">
                            <span>{row.label}</span>
                            <strong>{row.value}</strong>
                            <button type="button" onClick={() => goto(row.step)}>
                              Edit
                            </button>
                          </div>
                        ))}
                      </div>
                      <div className="studio-review__price">
                        <div className="studio-review__price-head">
                          <span>Estimate</span>
                          <strong>{formatINR(pricing.total)}</strong>
                        </div>
                        <div className="studio-review__lines">
                          {pricing.lines.map((line, i) => (
                            <span key={`${line.label}-${i}`}>
                              {line.label}
                              <em>{formatINR(line.value)}</em>
                            </span>
                          ))}
                        </div>
                        <p>Indicative only. Final quote confirmed by the atelier after we speak.</p>
                      </div>
                    </div>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>

            {hasErrors && (
              <p className="studio-error" role="alert">
                Please complete the highlighted choices to continue.
              </p>
            )}

            <footer className="studio-panel__foot">
              <button type="button" className="btn btn--ghost" onClick={goBack} disabled={step === 0}>
                <ArrowLeft size={15} strokeWidth={1.5} /> Back
              </button>

              <div className="studio-panel__foot-mid">
                <span className="studio-panel__estimate">
                  Estimate <strong>{formatINR(pricing.total)}</strong>
                </span>
                <button type="button" className="studio-preview-trigger" onClick={() => setPreviewOpen(true)}>
                  <CakeSlice size={13} strokeWidth={1.4} /> Preview cake
                </button>
                {step === 6 && (
                  <a href={whatsappUrl} target="_blank" rel="noreferrer" className="studio-wa">
                    <MessageCircle size={14} strokeWidth={1.4} /> WhatsApp instead
                  </a>
                )}
              </div>

              {step < 6 ? (
                <button type="button" className="btn btn--dark" onClick={goNext}>
                  Next <ArrowRight size={15} strokeWidth={1.5} />
                </button>
              ) : (
                <button type="button" className="btn btn--dark" onClick={submit} disabled={submitting}>
                  {submitting ? (
                    <>
                      <span className="spinner" aria-hidden="true" /> Sending…
                    </>
                  ) : (
                    <>
                      Submit enquiry <ArrowUpRight size={15} strokeWidth={1.5} />
                    </>
                  )}
                </button>
              )}
            </footer>
          </div>
        </div>
      </section>

      <section className="studio-info">
        <div className="container studio-info__grid">
          <Reveal className="studio-info__item">
            <span className="studio-info__num">01</span>
            <h3>How it works</h3>
            <p>Design your cake here, submit the brief, and we&rsquo;ll reply within 24 hours to refine it and confirm your date.</p>
          </Reveal>
          <Reveal className="studio-info__item" delay={0.08}>
            <span className="studio-info__num">02</span>
            <h3>Lead time</h3>
            <p>Five days for single-tier cakes, ten days for tiered and floral designs. Wedding cakes are best booked a month ahead.</p>
          </Reveal>
          <Reveal className="studio-info__item" delay={0.16}>
            <span className="studio-info__num">03</span>
            <h3>Delivery &amp; pick-up</h3>
            <p>Hand-delivered across Mumbai and Pune in chilled boxes. Tiered cakes are collected from the Bandra atelier.</p>
          </Reveal>
        </div>
      </section>

      {createPortal(
        <AnimatePresence>
          {previewOpen && (
            <motion.div
              className="studio-modal"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <button
                type="button"
                className="studio-modal__backdrop"
                onClick={() => setPreviewOpen(false)}
                aria-label="Close preview"
              />
              <motion.div
                className="studio-modal__panel"
                role="dialog"
                aria-modal="true"
                aria-label="Your cake preview"
                initial={{ opacity: 0, y: 36 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 24 }}
                transition={{ duration: 0.5, ease: EASE }}
                data-lenis-prevent
              >
                <div className="studio-modal__head">
                  <span className="eyebrow">Your creation · Live</span>
                  <button type="button" className="icon-btn" onClick={() => setPreviewOpen(false)} aria-label="Close preview">
                    <X size={18} strokeWidth={1.4} />
                  </button>
                </div>
                <div className="studio-modal__cake">
                  <CakePreview config={config} message={details.message} />
                </div>
                <div className="studio-modal__meta">
                  <div>
                    <span>Estimated total</span>
                    <strong>{formatINR(pricing.total)}</strong>
                  </div>
                  <span>
                    {config.tiers} tier{config.tiers > 1 ? 's' : ''} · approx. {pricing.servings} servings
                  </span>
                </div>
                <div className="studio-modal__rows">
                  {branchingMap.slice(0, 6).map((row) => (
                    <div key={row.label}>
                      <span>{row.label}</span>
                      <strong>{row.value}</strong>
                    </div>
                  ))}
                </div>
                <button type="button" className="btn btn--dark btn--full" onClick={() => setPreviewOpen(false)}>
                  Keep designing <ArrowRight size={15} strokeWidth={1.5} />
                </button>
                <p className="studio-modal__note">Final quote confirmed by the atelier on WhatsApp.</p>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body,
      )}
    </div>
  );
}
