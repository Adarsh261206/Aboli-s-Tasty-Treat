import { Hero2 } from '../components/home/Hero2';
import { Marquee } from '../components/Marquee';
import { CuratorsNote } from '../components/home/CuratorsNote';
import { SignatureIndex } from '../components/home/SignatureIndex';
import { MomentsFinder } from '../components/home/MomentsFinder';
import { StudioPlay } from '../components/home/StudioPlay';
import { StickyStory } from '../components/home/StickyStory';
import { Craft } from '../components/home/Craft';
import { GalleryStrip } from '../components/home/GalleryStrip';
import { Testimonials } from '../components/home/Testimonials';
import { Instagram } from '../components/home/Instagram';

const marqueeItems = [
  'Bespoke by design',
  'Baked in small batches',
  'Bandra, Mumbai',
  'No two cakes alike',
  'Made for one moment only',
  'Rose buttercream',
  'Hand-piped florals',
  'Since 2018',
  'Eggless on request',
];

export function Home() {
  return (
    <>
      <Hero2 />
      <Marquee items={marqueeItems} />
      <CuratorsNote />
      <SignatureIndex />
      <MomentsFinder />
      <StudioPlay />
      <StickyStory />
      <Craft />
      <GalleryStrip />
      <Testimonials />
      <Instagram />
    </>
  );
}
