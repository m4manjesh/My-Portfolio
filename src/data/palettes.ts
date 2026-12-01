export type PaletteId = '' | 'ocean' | 'forest' | 'plum' | 'mono';

export interface Palette {
  id: PaletteId;
  name: string;
  /** The two colours shown on the swatch button */
  swatch: [string, string];
}

/** Colour values live in styles/palettes.css. '' is the default Navy & Marigold. */
export const palettes: Palette[] = [
  { id: '', name: 'Navy & Marigold', swatch: ['#142046', '#f2a93b'] },
  { id: 'ocean', name: 'Ocean & Coral', swatch: ['#0f3d3e', '#ff6b57'] },
  { id: 'forest', name: 'Forest & Mint', swatch: ['#1d3b2a', '#2fbf86'] },
  { id: 'plum', name: 'Plum & Rose', swatch: ['#3b1f4a', '#e8638f'] },
  { id: 'mono', name: 'Charcoal & Electric Blue', swatch: ['#121316', '#2f6bff'] },
];

/** Set to false once you have picked a scheme, to hide the picker. */
export const SHOW_PALETTE_PICKER = false;
/** The scheme visitors see by default. */
export const DEFAULT_PALETTE: PaletteId = 'ocean';
