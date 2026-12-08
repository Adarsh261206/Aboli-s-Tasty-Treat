import { imageIds } from '../lib/images';

export type Category = 'Signature' | 'Celebration' | 'Wedding' | 'Cupcakes' | 'Petite';

export interface SizeOption {
  label: string;
  price: number;
  servings: string;
}

export interface FlavourOption {
  name: string;
  delta: number;
  note: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: Category;
  occasions: string[];
  price: number;
  image: string;
  gallery: string[];
  description: string;
  notes: string;
  ingredients: string;
  badge?: string;
  rating: number;
  reviews: number;
  sizes: SizeOption[];
  flavours: FlavourOption[];
}

const cakeFlavours: FlavourOption[] = [
  { name: 'Vanilla Bean', delta: 0, note: 'Madagascar vanilla, soft crumb' },
  { name: 'Belgian Chocolate', delta: 220, note: 'Deep 64% cocoa' },
  { name: 'Pistachio', delta: 380, note: 'Slow-roasted, nutty' },
  { name: 'Rose & Cardamom', delta: 320, note: 'Floral, gently spiced' },
];

const cupcakeFlavours: FlavourOption[] = [
  { name: 'Vanilla Bean', delta: 0, note: 'Classic, cloud-soft' },
  { name: 'Belgian Chocolate', delta: 20, note: 'Rich cocoa crumb' },
  { name: 'Red Velvet', delta: 30, note: 'Cream cheese swirl' },
  { name: 'Rosewater', delta: 40, note: 'Delicate and floral' },
];

function cakeSizes(base: number): SizeOption[] {
  return [
    { label: '6 inch', price: base, servings: '8–10 guests' },
    { label: '8 inch', price: Math.round((base * 1.42) / 50) * 50, servings: '14–18 guests' },
    { label: '10 inch', price: Math.round((base * 1.92) / 50) * 50, servings: '22–28 guests' },
  ];
}

function cupcakeSizes(each: number): SizeOption[] {
  return [
    { label: 'Box of 6', price: each * 6, servings: '6 cupcakes' },
    { label: 'Box of 12', price: each * 11, servings: '12 cupcakes' },
    { label: 'Box of 24', price: each * 21, servings: '24 cupcakes' },
  ];
}

export const products: Product[] = [
  {
    id: 'raspberry-pistachio',
    slug: 'raspberry-pistachio',
    name: 'Raspberry & Pistachio',
    category: 'Signature',
    occasions: ['Birthday', 'Anniversary', 'Everyday'],
    price: 2400,
    image: imageIds.raspberrySlice,
    gallery: [imageIds.raspberrySlice, imageIds.berryTier, imageIds.pinkCupcake],
    description:
      'Our most-requested cake — a pistachio sponge layered with tart raspberry compote and a whisper of mascarpone cream. Finished with fresh berries and a scatter of crushed pistachio.',
    notes: 'Nutty, bright, softly floral. Best enjoyed at room temperature with a pot of tea.',
    ingredients: 'Pistachio, wheat flour, free-range eggs, raspberry, mascarpone, cane sugar, butter. Eggless option available.',
    badge: 'Bestseller',
    rating: 4.9,
    reviews: 214,
    sizes: cakeSizes(2400),
    flavours: cakeFlavours,
  },
  {
    id: 'blush-bloom',
    slug: 'blush-bloom',
    name: 'Blush Bloom',
    category: 'Wedding',
    occasions: ['Wedding', 'Anniversary'],
    price: 12500,
    image: imageIds.heroCake,
    gallery: [imageIds.heroCake, imageIds.berryTier, imageIds.piping],
    description:
      'A three-tier wedding centrepiece dressed in hand-piped buttercream and garden roses. Vanilla bean sponge, rose-scented cream and a thin veil of raspberry preserve in every tier.',
    notes: 'Romantic, delicate, made for photographs. Choose your own rose palette at consultation.',
    ingredients: 'Vanilla bean, wheat flour, free-range eggs, butter, rose water, raspberry preserve, seasonal roses.',
    badge: 'Atelier signature',
    rating: 5.0,
    reviews: 68,
    sizes: [
      { label: '2 tiers', price: 12500, servings: '40–50 guests' },
      { label: '3 tiers', price: 18500, servings: '80–100 guests' },
      { label: '4 tiers', price: 24900, servings: '120–150 guests' },
    ],
    flavours: cakeFlavours,
  },
  {
    id: 'berry-bloom',
    slug: 'berry-bloom',
    name: 'Berry & Bloom',
    category: 'Celebration',
    occasions: ['Birthday', 'Anniversary', 'Wedding'],
    price: 5800,
    image: imageIds.berryTier,
    gallery: [imageIds.berryTier, imageIds.heroCake, imageIds.raspberrySlice],
    description:
      'A two-tier celebration cake with softly whipped vanilla cream, market berries and a handful of edible blooms. Generous, romantic and quietly spectacular.',
    notes: 'Light vanilla sponge with berry compote. Add fresh flowers for a garden-party feel.',
    ingredients: 'Wheat flour, free-range eggs, vanilla, cream, strawberry, blueberry, seasonal edible flowers.',
    rating: 4.8,
    reviews: 96,
    sizes: cakeSizes(5800),
    flavours: cakeFlavours,
  },
  {
    id: 'pink-scoop',
    slug: 'pink-scoop',
    name: 'The Pink Scoop',
    category: 'Celebration',
    occasions: ['Birthday', 'Baby Shower'],
    price: 3200,
    image: imageIds.pinkScoop,
    gallery: [imageIds.pinkScoop, imageIds.whiteCupcakes, imageIds.pinkCupcake],
    description:
      'Strawberry confetti sponge, blush-pink drip and a waffle-cone crown, made for the guest of honour. Playful on the outside, properly delicious on the inside.',
    notes: 'A birthday favourite. Choose your sprinkles and drip colour in the studio.',
    ingredients: 'Wheat flour, free-range eggs, strawberry, white chocolate, butter, natural colour, sprinkles.',
    badge: 'New',
    rating: 4.8,
    reviews: 42,
    sizes: cakeSizes(3200),
    flavours: cakeFlavours,
  },
  {
    id: 'lemon-cloud-tart',
    slug: 'lemon-cloud-tart',
    name: 'Lemon Cloud Tart',
    category: 'Petite',
    occasions: ['Everyday', 'Anniversary'],
    price: 1450,
    image: imageIds.lemonTart,
    gallery: [imageIds.lemonTart, imageIds.bakery, imageIds.mintCupcakes],
    description:
      'A crisp almond sablé filled with bright lemon curd and finished with clouds of torched meringue. Sharp, sweet and impossible to share politely.',
    notes: 'Citrus-forward with a toasted marshmallow finish. Serves 6–8 as a generous dessert.',
    ingredients: 'Almond, wheat flour, butter, lemon, free-range eggs, cane sugar.',
    rating: 4.9,
    reviews: 73,
    sizes: [
      { label: '6 inch', price: 1450, servings: '6–8 guests' },
      { label: '9 inch', price: 2200, servings: '10–12 guests' },
      { label: 'Tartlets ×6', price: 1200, servings: '6 tartlets' },
    ],
    flavours: [
      { name: 'Classic Lemon', delta: 0, note: 'Bright Amalfi lemon' },
      { name: 'Lemon & Basil', delta: 80, note: 'Herbaceous, fresh' },
      { name: 'Grapefruit', delta: 100, note: 'Pink, bittersweet' },
    ],
  },
  {
    id: 'rosewater-cupcake',
    slug: 'rosewater-cupcake',
    name: 'Rosewater Cupcake',
    category: 'Cupcakes',
    occasions: ['Birthday', 'Everyday', 'Baby Shower'],
    price: 180,
    image: imageIds.pinkCupcake,
    gallery: [imageIds.pinkCupcake, imageIds.whiteCupcakes, imageIds.redVelvet],
    description:
      'A soft vanilla-rose cupcake under a swirl of blush buttercream, a glacé cherry and a confetti of sugar pearls. The sweetest little thing on our counter.',
    notes: 'Delicate rosewater crumb with vanilla buttercream. Sold in boxes of six and above.',
    ingredients: 'Wheat flour, free-range eggs, butter, rosewater, vanilla, cane sugar, natural colour.',
    badge: 'Bestseller',
    rating: 4.9,
    reviews: 188,
    sizes: cupcakeSizes(180),
    flavours: cupcakeFlavours,
  },
  {
    id: 'vanilla-confetti-cupcakes',
    slug: 'vanilla-confetti-cupcakes',
    name: 'Vanilla Confetti Cupcakes',
    category: 'Cupcakes',
    occasions: ['Birthday', 'Baby Shower', 'Corporate'],
    price: 160,
    image: imageIds.whiteCupcakes,
    gallery: [imageIds.whiteCupcakes, imageIds.pinkCupcake, imageIds.mintCupcakes],
    description:
      'Featherlight vanilla cupcakes with vanilla bean frosting and a joyful shower of rainbow confetti. For office birthdays, school treats and small wins.',
    notes: 'Baked fresh each morning. Custom colour frosting available for orders of 12+.',
    ingredients: 'Wheat flour, free-range eggs, butter, vanilla, cane sugar, natural sprinkles.',
    rating: 4.7,
    reviews: 121,
    sizes: cupcakeSizes(160),
    flavours: cupcakeFlavours,
  },
  {
    id: 'red-velvet-cupcake',
    slug: 'red-velvet-cupcake',
    name: 'Red Velvet Cupcake',
    category: 'Cupcakes',
    occasions: ['Birthday', 'Everyday', 'Anniversary'],
    price: 190,
    image: imageIds.redVelvet,
    gallery: [imageIds.redVelvet, imageIds.pinkCupcake, imageIds.whiteCupcakes],
    description:
      'Deep red velvet crumb under a generous crown of cream cheese frosting and a dusting of velvet crumbs. Slightly tangy, deeply comforting.',
    notes: 'Cream cheese frosting made fresh daily. Best eaten the day it arrives.',
    ingredients: 'Wheat flour, cocoa, buttermilk, free-range eggs, cream cheese, butter, beetroot colour.',
    rating: 4.8,
    reviews: 143,
    sizes: cupcakeSizes(190),
    flavours: [
      { name: 'Classic Cream Cheese', delta: 0, note: 'Tangy, silky' },
      { name: 'Mascarpone', delta: 30, note: 'Lighter, richer' },
      { name: 'Chocolate', delta: 20, note: 'Cocoa cream' },
    ],
  },
  {
    id: 'midnight-cocoa',
    slug: 'midnight-cocoa',
    name: 'Midnight Cocoa',
    category: 'Signature',
    occasions: ['Birthday', 'Anniversary', 'Corporate'],
    price: 2600,
    image: imageIds.chocolateDrip,
    gallery: [imageIds.chocolateDrip, imageIds.blackForest, imageIds.brownies],
    description:
      'Our dark, elegant chocolate cake — Belgian cocoa sponge, salted ganache, a slow drip of chocolate and hand-piped rosettes. For the serious chocolate people.',
    notes: 'Rich 64% Belgian chocolate with a salted finish. Serve slightly warm for a molten crumb.',
    ingredients: 'Belgian dark chocolate, cocoa, wheat flour, free-range eggs, butter, cream, sea salt.',
    badge: 'Bestseller',
    rating: 4.9,
    reviews: 201,
    sizes: cakeSizes(2600),
    flavours: [
      { name: 'Dark Chocolate', delta: 0, note: '64% Belgian cocoa' },
      { name: 'Milk Chocolate', delta: 0, note: 'Softer, sweeter' },
      { name: 'Chocolate & Hazelnut', delta: 240, note: 'Praline crunch' },
      { name: 'Mocha', delta: 160, note: 'Espresso depth' },
    ],
  },
  {
    id: 'black-forest',
    slug: 'black-forest',
    name: 'Black Forest',
    category: 'Celebration',
    occasions: ['Birthday', 'Everyday'],
    price: 2800,
    image: imageIds.blackForest,
    gallery: [imageIds.blackForest, imageIds.chocolateDrip, imageIds.raspberrySlice],
    description:
      'A nostalgic favourite done properly — dark cocoa sponge, morello cherries soaked in kirsch syrup, vanilla chantilly and a tumble of cherries on top.',
    notes: 'Boozy cherry syrup can be omitted for an alcohol-free version. Just ask.',
    ingredients: 'Cocoa, wheat flour, free-range eggs, morello cherry, cream, kirsch, cane sugar.',
    rating: 4.7,
    reviews: 89,
    sizes: cakeSizes(2800),
    flavours: cakeFlavours,
  },
  {
    id: 'tiramisu',
    slug: 'tiramisu',
    name: 'Tiramisu',
    category: 'Signature',
    occasions: ['Everyday', 'Anniversary'],
    price: 2500,
    image: imageIds.tiramisu,
    gallery: [imageIds.tiramisu, imageIds.brownies, imageIds.bakery],
    description:
      'Espresso-soaked savoiardi, clouds of mascarpone cream and a bitter cocoa veil. Our take on the classic — restrained, creamy and grown-up.',
    notes: 'Contains coffee and a small amount of marsala. Alcohol-free version available.',
    ingredients: 'Mascarpone, savoiardi, espresso, cocoa, free-range eggs, marsala, cane sugar.',
    rating: 4.8,
    reviews: 64,
    sizes: [
      { label: '6 inch', price: 2500, servings: '8–10 guests' },
      { label: '8 inch', price: 3400, servings: '14–18 guests' },
      { label: 'Petite cups ×6', price: 1500, servings: '6 servings' },
    ],
    flavours: [
      { name: 'Classic Espresso', delta: 0, note: 'Marsala-soaked' },
      { name: 'Alcohol-free', delta: 0, note: 'Coffee only' },
      { name: 'Salted Caramel', delta: 200, note: 'A sweeter finish' },
    ],
  },
  {
    id: 'fudge-brownie-box',
    slug: 'fudge-brownie-box',
    name: 'Fudge Brownie Box',
    category: 'Petite',
    occasions: ['Everyday', 'Corporate'],
    price: 950,
    image: imageIds.brownies,
    gallery: [imageIds.brownies, imageIds.chocolateDrip, imageIds.tiramisu],
    description:
      'Dense, dark and fudgy brownies with pools of melted chocolate and a crackled top. Boxed with a hand-tied ribbon — the easiest way to say thank you.',
    notes: 'Contains 70% dark chocolate. Keeps beautifully for five days in an airtight box.',
    ingredients: 'Dark chocolate, cocoa, butter, free-range eggs, cane sugar, wheat flour, sea salt.',
    rating: 4.9,
    reviews: 157,
    sizes: [
      { label: 'Box of 6', price: 950, servings: '6 squares' },
      { label: 'Box of 12', price: 1750, servings: '12 squares' },
      { label: 'Box of 24', price: 3300, servings: '24 squares' },
    ],
    flavours: [
      { name: 'Classic Fudge', delta: 0, note: 'Sea salt finish' },
      { name: 'Walnut', delta: 80, note: 'Toasted walnut' },
      { name: 'Salted Caramel', delta: 100, note: 'Caramel pockets' },
    ],
  },
];

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export const categories: Category[] = ['Signature', 'Celebration', 'Wedding', 'Cupcakes', 'Petite'];

export const occasions = ['Birthday', 'Wedding', 'Anniversary', 'Everyday', 'Baby Shower', 'Corporate'];

export const featuredProducts = [
  'raspberry-pistachio',
  'blush-bloom',
  'midnight-cocoa',
  'pink-scoop',
].map((slug) => products.find((p) => p.slug === slug)!);
