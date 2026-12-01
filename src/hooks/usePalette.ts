import { useEffect } from 'react';
import { DEFAULT_PALETTE, SHOW_PALETTE_PICKER, type PaletteId } from '../data/palettes';
import { useStoredState } from './useStoredState';

export function usePalette() {
  const [stored, setPalette] = useStoredState<PaletteId>('portfolio-palette', DEFAULT_PALETTE);
  // Once the picker is hidden, everyone sees the default scheme.
  const palette = SHOW_PALETTE_PICKER ? stored : DEFAULT_PALETTE;

  useEffect(() => {
    const root = document.documentElement;
    if (palette) root.setAttribute('data-palette', palette);
    else root.removeAttribute('data-palette');
  }, [palette]);

  return { palette, setPalette };
}
