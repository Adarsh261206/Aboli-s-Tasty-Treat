import { studioLocations } from './site';

export interface StudioOption {
  id: string;
  name: string;
  note?: string;
  price?: number;
}

export const studioOccasions = [
  { id: 'birthday', name: 'Birthday', note: 'Another trip around the sun', icon: 'balloon' },
  { id: 'wedding', name: 'Wedding', note: 'A centrepiece for the vows', icon: 'rings' },
  { id: 'anniversary', name: 'Anniversary', note: 'For the years between', icon: 'heart' },
  { id: 'baby-shower', name: 'Baby Shower', note: 'A soft, sweet welcome', icon: 'star' },
  { id: 'corporate', name: 'Corporate', note: 'Celebrations with a logo', icon: 'briefcase' },
  { id: 'just-because', name: 'Just Because', note: 'No reason required', icon: 'sparkle' },
];

export const studioShapes = [
  { id: 'round', name: 'Round', note: 'Classic, generous', price: 0 },
  { id: 'square', name: 'Square', note: 'Modern, architectural', price: 250 },
  { id: 'heart', name: 'Heart', note: 'Unapologetically romantic', price: 450 },
];

export const studioTiers = [
  { id: 1, name: 'Single tier', note: 'A quiet statement' },
  { id: 2, name: 'Two tiers', note: 'For a crowd' },
  { id: 3, name: 'Three tiers', note: 'The full occasion' },
  { id: 4, name: 'Four tiers', note: 'A grand celebration' },
];

export const studioSizes = [
  { id: '6', name: '6 inch', note: 'Petite', servings: 8, multiplier: 1 },
  { id: '8', name: '8 inch', note: 'Medium', servings: 14, multiplier: 1.35 },
  { id: '10', name: '10 inch', note: 'Large', servings: 22, multiplier: 1.7 },
];

export const studioFlavours = [
  { id: 'vanilla', name: 'Vanilla Bean', note: 'Madagascar vanilla, cloud-soft crumb', swatch: '#F3E8D3', price: 0 },
  { id: 'chocolate', name: 'Belgian Chocolate', note: 'Deep 64% cocoa, fudgy', swatch: '#7A4E3B', price: 220 },
  { id: 'pistachio', name: 'Pistachio', note: 'Slow-roasted, gently nutty', swatch: '#B9C6A4', price: 380 },
  { id: 'rose', name: 'Rose & Cardamom', note: 'Floral with a warm spice', swatch: '#E4C2BC', price: 320 },
  { id: 'lemon', name: 'Lemon Curd', note: 'Bright, sharp, sunny', swatch: '#EFDFA8', price: 250 },
  { id: 'red-velvet', name: 'Red Velvet', note: 'Velvet crumb, cocoa notes', swatch: '#A5544C', price: 300 },
  { id: 'butterscotch', name: 'Butterscotch', note: 'Caramel, brown butter', swatch: '#D6B183', price: 240 },
  { id: 'coffee', name: 'Coffee & Mascarpone', note: 'Espresso, grown-up', swatch: '#9C7B63', price: 280 },
];

export const studioFillings = [
  { id: 'vanilla-cream', name: 'Vanilla Swiss buttercream', note: 'Silky, classic', price: 0 },
  { id: 'raspberry', name: 'Raspberry compote', note: 'Tart and bright', price: 180 },
  { id: 'caramel', name: 'Salted caramel', note: 'A little sea salt', price: 200 },
  { id: 'ganache', name: 'Dark chocolate ganache', note: 'Rich and glossy', price: 220 },
  { id: 'lemon', name: 'Lemon curd', note: 'Citrus sharp', price: 160 },
  { id: 'praline', name: 'Pistachio praline', note: 'Nutty crunch', price: 280 },
];

export const studioFrostings = [
  { id: 'buttercream', name: 'Swiss buttercream', note: 'Smooth, hand-piped', price: 0, finish: 'smooth' },
  { id: 'cream-cheese', name: 'Cream cheese', note: 'Tangy, soft-set', price: 150, finish: 'rustic' },
  { id: 'ganache', name: 'Dark ganache', note: 'Glossy and dramatic', price: 250, finish: 'glossy' },
  { id: 'fondant', name: 'Rolled fondant', note: 'Sculptural, precise', price: 400, finish: 'smooth' },
  { id: 'semi-naked', name: 'Semi-naked', note: 'Rustic, exposed crumb', price: 0, finish: 'semi' },
];

export const studioPalettes = [
  { id: 'blush', name: 'Blush & Cream', main: '#E7C8C0', soft: '#F7ECE5', accent: '#C58A7C', ink: '#6B463C' },
  { id: 'pistachio', name: 'Pistachio & Ivory', main: '#BCC8AB', soft: '#F1EDDF', accent: '#8E9C78', ink: '#4F5A42' },
  { id: 'cocoa', name: 'Cocoa & Champagne', main: '#B99580', soft: '#F1E3D5', accent: '#7C5844', ink: '#4A3227' },
  { id: 'butter', name: 'Butter & Terracotta', main: '#EAD3A2', soft: '#F8F0E2', accent: '#C07A5A', ink: '#6B4335' },
  { id: 'sage', name: 'Sage & Blush', main: '#B7C4B2', soft: '#F5E7E1', accent: '#D2A198', ink: '#55604F' },
  { id: 'rose-gold', name: 'Rose & Gold', main: '#E3BDB6', soft: '#F9EFE9', accent: '#C19A5B', ink: '#6D4B41' },
];

export const studioThemes = [
  { id: 'minimal', name: 'Minimal', note: 'Clean lines, quiet details', price: 0 },
  { id: 'floral', name: 'Romantic Florals', note: 'Garden roses, soft greenery', price: 450 },
  { id: 'vintage', name: 'Vintage', note: 'Piped borders, old-world charm', price: 350 },
  { id: 'modern', name: 'Modern Art', note: 'Sculptural, gallery-like', price: 400 },
  { id: 'whimsical', name: 'Whimsical', note: 'Playful, colourful, fun', price: 300 },
  { id: 'elegant', name: 'Timeless Elegance', note: 'Pearls, gold, restraint', price: 500 },
];

export const studioDecorations = [
  { id: 'florals', name: 'Fresh florals', note: 'Seasonal garden roses', price: 450 },
  { id: 'gold-leaf', name: 'Gold leaf', note: 'Hand-applied 24k flakes', price: 600 },
  { id: 'drip', name: 'Drip glaze', note: 'A slow, glossy drip', price: 300 },
  { id: 'piping', name: 'Hand-piped details', note: 'Borders, pearls, scrolls', price: 350 },
  { id: 'topper', name: 'Custom topper', note: 'Acrylic or sugar lettering', price: 250 },
  { id: 'fruit', name: 'Fruit crown', note: 'Berries and figs', price: 400 },
  { id: 'pearls', name: 'Edible pearls', note: 'A scatter of shimmer', price: 280 },
  { id: 'macarons', name: 'Macaron crown', note: 'Pastel French macarons', price: 500 },
];

export const studioTimeSlots = ['10:00 – 1:00', '2:00 – 5:00', '6:00 – 8:00'];

export const studioSteps = [
  { id: 0, label: 'Occasion', short: 'Occasion' },
  { id: 1, label: 'Shape & tiers', short: 'Shape' },
  { id: 2, label: 'Size', short: 'Size' },
  { id: 3, label: 'Flavour', short: 'Flavour' },
  { id: 4, label: 'Finish', short: 'Finish' },
  { id: 5, label: 'Decorations', short: 'Decor' },
  { id: 6, label: 'Details', short: 'Details' },
];

export interface StudioConfig {
  occasion: string;
  shape: string;
  tiers: number;
  size: string;
  flavour: string;
  filling: string;
  frosting: string;
  palette: string;
  theme: string;
  decorations: string[];
}

export const initialStudioConfig: StudioConfig = {
  occasion: '',
  shape: 'round',
  tiers: 2,
  size: '6',
  flavour: '',
  filling: '',
  frosting: 'buttercream',
  palette: 'blush',
  theme: '',
  decorations: [],
};

export const TIER_BASE: Record<number, number> = { 1: 2200, 2: 4400, 3: 6800, 4: 9200 };

export function priceBreakdown(config: StudioConfig, locationId: string) {
  const size = studioSizes.find((s) => s.id === config.size) ?? studioSizes[0];
  const shape = studioShapes.find((s) => s.id === config.shape) ?? studioShapes[0];
  const flavour = studioFlavours.find((f) => f.id === config.flavour);
  const filling = studioFillings.find((f) => f.id === config.filling);
  const frosting = studioFrostings.find((f) => f.id === config.frosting) ?? studioFrostings[0];
  const theme = studioThemes.find((t) => t.id === config.theme);
  const decorations = config.decorations
    .map((id) => studioDecorations.find((d) => d.id === id))
    .filter(Boolean) as typeof studioDecorations;

  const base = Math.round(TIER_BASE[config.tiers] * size.multiplier);
  const shapeCost = shape.price ?? 0;
  const flavourCost = flavour?.price ?? 0;
  const fillingCost = filling?.price ?? 0;
  const frostingCost = frosting.price ?? 0;
  const themeCost = theme?.price ?? 0;
  const decorCost = decorations.reduce((sum, d) => sum + (d.price ?? 0), 0);
  const location = studioLocations.find((l) => l.id === locationId);
  const delivery = location?.fee ?? 0;

  const lines = [
    { label: `${config.tiers} tier${config.tiers > 1 ? 's' : ''} · ${size.name}`, value: base },
    { label: `${shape.name} shape`, value: shapeCost },
    { label: flavour?.name ?? 'Flavour', value: flavourCost },
    { label: filling?.name ?? 'Filling', value: fillingCost },
    { label: frosting.name, value: frostingCost },
    { label: theme?.name ?? 'Theme', value: themeCost },
    ...decorations.map((d) => ({ label: d.name, value: d.price ?? 0 })),
    { label: 'Delivery', value: delivery },
  ].filter((line) => line.value > 0);

  const total = lines.reduce((sum, line) => sum + line.value, 0);
  const servings = size.servings * config.tiers;

  return { lines, total, servings, delivery };
}
