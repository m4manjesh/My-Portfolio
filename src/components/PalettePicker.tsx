import type { CSSProperties } from 'react';
import { palettes, type PaletteId } from '../data/palettes';

interface PalettePickerProps {
  value: PaletteId;
  onChange: (id: PaletteId) => void;
}

export function PalettePicker({ value, onChange }: PalettePickerProps) {
  return (
    <div className="palette-picker" role="group" aria-label="Colour scheme">
      <span>Colours</span>
      {palettes.map((p) => (
        <button
          key={p.id || 'default'}
          type="button"
          title={p.name}
          aria-label={p.name}
          aria-pressed={p.id === value}
          style={{ '--a': p.swatch[0], '--b': p.swatch[1] } as CSSProperties}
          onClick={() => onChange(p.id)}
        />
      ))}
    </div>
  );
}
