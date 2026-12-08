import { imageIds } from '../lib/images';

export const occasionTiles = [
  {
    name: 'Birthdays',
    occasion: 'Birthday',
    note: 'Candles, sprinkles, and a little happy chaos.',
    image: imageIds.pinkScoop,
  },
  {
    name: 'Weddings',
    occasion: 'Wedding',
    note: 'Centrepieces made for the vows.',
    image: imageIds.heroCake,
  },
  {
    name: 'Anniversaries',
    occasion: 'Anniversary',
    note: 'For all the years between.',
    image: imageIds.raspberrySlice,
  },
  {
    name: 'Everyday',
    occasion: 'Everyday',
    note: 'Because a Tuesday deserves cake too.',
    image: imageIds.lemonTart,
  },
];

export const testimonials = [
  {
    quote:
      'The cake was so beautiful we almost didn’t cut it. Almost. The pistachio and raspberry is now a family legend.',
    name: 'Meera K.',
    role: 'Birthday cake · Mumbai',
    avatar: '1494790108377-be9c29b29330',
  },
  {
    quote:
      'Aboli understood the brief from one moodboard and a colour. Our wedding cake felt like us — quiet, romantic and completely delicious.',
    name: 'Aditi & Rohan',
    role: 'Wedding cake · Pune',
    avatar: '1534528741775-53994a69daeb',
  },
  {
    quote:
      'We send the brownie box to every client closing now. It has become part of our studio ritual, and nobody has ever complained.',
    name: 'Kabir M.',
    role: 'Corporate gifting · Mumbai',
    avatar: '1500648767791-00dcc994a43e',
  },
  {
    quote:
      'Three birthdays, two anniversaries and one very happy office later — we are still finding reasons to order.',
    name: 'Sana R.',
    role: 'The sweet list regular',
    avatar: '1544005313-94ddf0286df2',
  },
];

export const galleryItems = [
  { image: imageIds.heroCake, caption: 'Blush Bloom · Wedding, Lonavala', ratio: 'tall' },
  { image: imageIds.pinkScoop, caption: 'The Pink Scoop · Sixth birthday', ratio: 'square' },
  { image: imageIds.raspberrySlice, caption: 'Raspberry & Pistachio · An anniversary', ratio: 'tall' },
  { image: imageIds.pinkCupcake, caption: 'Rosewater cupcakes · A baby shower', ratio: 'square' },
  { image: imageIds.berryTier, caption: 'Berry & Bloom · A garden engagement', ratio: 'wide' },
  { image: imageIds.lemonTart, caption: 'Lemon Cloud · Sunday lunch', ratio: 'tall' },
  { image: imageIds.chocolateDrip, caption: 'Midnight Cocoa · Office celebration', ratio: 'square' },
  { image: imageIds.whiteCupcakes, caption: 'Vanilla confetti · A school treat', ratio: 'tall' },
  { image: imageIds.blackForest, caption: 'Black Forest · A milestone birthday', ratio: 'wide' },
  { image: imageIds.redVelvet, caption: 'Red Velvet · Just because', ratio: 'square' },
  { image: imageIds.tiramisu, caption: 'Tiramisu · A quiet dinner', ratio: 'tall' },
  { image: imageIds.brownies, caption: 'Fudge brownies · Thank you, team', ratio: 'square' },
];

export const instagramGrid = [
  imageIds.berryTier,
  imageIds.pinkScoop,
  imageIds.pinkCupcake,
  imageIds.raspberrySlice,
  imageIds.heroCake,
  imageIds.lemonTart,
];

export const storyChapters = [
  {
    number: '01',
    title: 'It began with one cake.',
    body:
      'In 2018, Aboli baked a pistachio cake for a friend’s engagement. It was slightly lopsided, entirely made by hand, and gone before the coffee arrived. The next week brought two more requests. The week after, five. What started as a favour became a quiet, word-of-mouth atelier.',
    image: imageIds.kneading,
  },
  {
    number: '02',
    title: 'A small-batch philosophy.',
    body:
      'We still bake the way we did that first week — in small batches, to order, with no shortcuts. Butter is creamed by hand, compotes are cooked slowly, and every cake is finished by the same pair of hands. Nothing is mass-produced. Nothing leaves the studio unless it feels like a gift.',
    image: imageIds.piping,
  },
  {
    number: '03',
    title: 'Now, your table.',
    body:
      'From a first birthday to a fiftieth anniversary, from a wedding in Lonavala to a Tuesday afternoon in Bandra, our cakes have travelled to thousands of celebrations. Each one begins with a conversation. Tell us the moment, and we will design the cake around it.',
    image: imageIds.heroCake,
  },
];

export const craftSteps = [
  {
    number: '01',
    title: 'Source',
    body: 'We begin with the good stuff — cultured butter, single-origin cocoa, pistachios from the market, and fruit that is actually in season.',
  },
  {
    number: '02',
    title: 'Bake',
    body: 'Small batches, slow creaming, and a watchful eye on the oven. Every sponge is baked to order, never frozen, never rushed.',
  },
  {
    number: '03',
    title: 'Sculpt',
    body: 'Layers are levelled, filled and crumb-coated by hand. The architecture of a cake matters as much as its flavour.',
  },
  {
    number: '04',
    title: 'Finish',
    body: 'Piped florals, a final dust of pistachio, a hand-tied ribbon. We photograph every cake before it leaves, because they rarely come back.',
  },
];

export const journalNotes = [
  { label: 'Made to order', value: 'Every cake, every time' },
  { label: 'Eggless options', value: 'On request, always' },
  { label: 'Atelier', value: 'Bandra West, Mumbai' },
  { label: 'Deliveries', value: 'Across Mumbai & Pune' },
];

export const studioLocations = [
  { id: 'bandra', name: 'Bandra & Western Suburbs', fee: 250 },
  { id: 'south-mumbai', name: 'South Mumbai', fee: 350 },
  { id: 'andheri', name: 'Andheri & Powai', fee: 350 },
  { id: 'thane', name: 'Thane & Mulund', fee: 450 },
  { id: 'navi-mumbai', name: 'Navi Mumbai', fee: 500 },
  { id: 'pune', name: 'Pune (scheduled courier)', fee: 850 },
];
