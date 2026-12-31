import type { CSSProperties } from 'react';

import { categoryColors } from '@entities/category';

import styles from './ColorPicker.module.css';

interface ColorPickerProps {
  value: string;
  onChange: (color: string) => void;
}

export function ColorPicker({ value, onChange }: ColorPickerProps) {
  return (
    <div className={styles.grid} role="radiogroup" aria-label="Цвет">
      {categoryColors.map((color) => (
        <button
          key={color}
          type="button"
          role="radio"
          aria-checked={value === color}
          aria-label={color}
          className={`${styles.swatch} ${value === color ? styles.selected : ''}`}
          style={{ '--swatch-color': color } as CSSProperties}
          onClick={() => onChange(color)}
        />
      ))}
    </div>
  );
}
