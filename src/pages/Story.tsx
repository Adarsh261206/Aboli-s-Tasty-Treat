import { Link } from 'react-router-dom';
import { ArrowUpRight, Heart, Sprout, Wheat } from 'lucide-react';
import { SplitText } from '../components/SplitText';
import { Reveal } from '../components/Reveal';
import { RevealImage as ImageReveal } from '../components/RevealImage';
import { imageIds, img, srcSet } from '../lib/images';
import { journalNotes } from '../data/site';
import { usePageTitle } from '../lib/usePageTitle';

const timeline = [
  {
    year: '2018',
    title: 'One pistachio cake',
    body: 'A cake for a friend’s engagement, baked in a home kitchen in Bandra. Slightly lopsided, completely hand-made, and the beginning of everything.',
  },
  {
    year: '2020',
    title: 'Doorstep deliveries',
    body: 'When the world stayed home, celebrations became smaller and more important. We delivered cakes on scooters, wrapped in ribbons and hope.',
  },
  {
    year: '2022',
    title: 'The atelier opens',
    body: 'A tiny studio of our own at Pali Naka — one oven, one marble counter, and a small window that smells of butter every morning.',
  },
  {
    year: '2025',
    title: 'A studio for you',
    body: 'The Custom Cake Studio launches: a place to design your cake step by step, with a real-time preview and an instant estimate.',
  },
];

const values = [
  {
    icon: Sprout,
    title: 'Small batch, always',
    body: 'We bake to order, never in advance. It means fewer cakes, better cakes, and a kitchen that still smells like a kitchen.',
  },
  {
    icon: Wheat,
    title: 'Honest ingredients',
    body: 'Cultured butter, single-origin cocoa, seasonal fruit and eggs from a farm we know. If we wouldn’t eat it, it doesn’t go in.',
  },
  {
    icon: Heart,
    title: 'Finished by hand',
    body: 'Every edge, petal and pearl is placed by a person. The small imperfections are the signature — and the proof.',
  },
];

export function Story() {
  usePageTitle('Our story');
  return (
    <div className="story-page">
      <section className="story-hero">
        <div className="container story-hero__grid">
          <div className="story-hero__copy">
            <Reveal>
              <span className="eyebrow">Our story · Est. 2018</span>
            </Reveal>
            <SplitText as="h1" className="story-hero__title" text="A small kitchen, a lot of *butter*." />
            <Reveal delay={0.2}>
              <p className="story-hero__lede">
                Aboli&rsquo;s Tasty Treat began with one cake for a friend. Today it is a two-person atelier in
                Bandra, baking celebration cakes for tables across Mumbai — slowly, by hand, and with an
                unreasonable amount of care.
              </p>
            </Reveal>
            <Reveal delay={0.3} className="story-hero__meta">
              <span>Bandra West, Mumbai</span>
              <span>·</span>
              <span>5,000+ celebrations</span>
              <span>·</span>
              <span>30 signature flavours</span>
            </Reveal>
          </div>
          <Reveal className="story-hero__visual" delay={0.15}>
            <div className="story-hero__image arch">
              <ImageReveal
                src={img(imageIds.piping, 900, 1100)}
                srcSet={srcSet(imageIds.piping, [500, 800, 1100])}
                sizes="(max-width: 900px) 90vw, 40vw"
                alt="A hand piping buttercream onto a celebration cake"
                priority
              />
            </div>
            <span className="story-hero__caption">Aboli, piping a cake at the Pali Naka studio.</span>
          </Reveal>
        </div>
      </section>

      <section className="story-manifesto section">
        <div className="container">
          <Reveal>
            <span className="eyebrow">What we believe</span>
          </Reveal>
          <SplitText
            as="p"
            className="story-manifesto__text"
            text="A cake is not a product. It is a small, edible piece of *occasion* — and it deserves the same care as the moment it sits in."
            stagger={0.03}
          />
          <Reveal delay={0.2}>
            <p className="story-manifesto__sig">— Aboli</p>
          </Reveal>
        </div>
      </section>

      <section className="story-timeline section">
        <div className="container">
          <header className="story-timeline__head">
            <Reveal>
              <span className="eyebrow">The years, briefly</span>
            </Reveal>
            <SplitText as="h2" className="story-timeline__title" text="How we *grew*." />
          </header>
          <div className="timeline">
            {timeline.map((item, i) => (
              <Reveal key={item.year} delay={i * 0.06} className="timeline__item">
                <span className="timeline__year">{item.year}</span>
                <div className="timeline__body">
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="story-values section">
        <div className="container">
          <header className="story-values__head">
            <Reveal>
              <span className="eyebrow">The house rules</span>
            </Reveal>
            <SplitText as="h2" className="story-values__title" text="Three things we *won't* rush." />
          </header>
          <div className="values-grid">
            {values.map((value, i) => (
              <Reveal key={value.title} delay={i * 0.08} className="value-card">
                <span className="value-card__icon">
                  <value.icon size={22} strokeWidth={1.2} />
                </span>
                <span className="value-card__num">0{i + 1}</span>
                <h3>{value.title}</h3>
                <p>{value.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="story-quote">
        <div className="container story-quote__grid">
          <Reveal className="story-quote__visual">
            <div className="story-quote__image">
              <img
                src={img(imageIds.kneading, 900, 1000)}
                srcSet={srcSet(imageIds.kneading, [500, 800, 1100])}
                sizes="(max-width: 900px) 90vw, 42vw"
                alt="Hands kneading dough in the atelier"
                loading="lazy"
              />
            </div>
          </Reveal>
          <div className="story-quote__copy">
            <span className="story-quote__mark" aria-hidden="true">
              &ldquo;
            </span>
            <Reveal delay={0.1}>
              <blockquote>
                We are not trying to be the biggest bakery. We are trying to be the one you call when it really
                matters.
              </blockquote>
            </Reveal>
            <Reveal delay={0.2}>
              <span className="story-quote__by">Aboli · Founder &amp; baker</span>
            </Reveal>
            <Reveal delay={0.3} className="story-quote__stats">
              {journalNotes.map((note) => (
                <span key={note.label}>
                  <strong>{note.value}</strong>
                  <em>{note.label}</em>
                </span>
              ))}
            </Reveal>
          </div>
        </div>
      </section>

      <section className="story-cta">
        <div className="container story-cta__inner">
          <div>
            <span className="eyebrow">Come make something with us</span>
            <h2>
              Tell us the moment. <em>We&rsquo;ll design the cake.</em>
            </h2>
          </div>
          <Link to="/studio" className="btn btn--dark">
            Open the cake studio <ArrowUpRight size={16} strokeWidth={1.5} />
          </Link>
        </div>
      </section>
    </div>
  );
}
