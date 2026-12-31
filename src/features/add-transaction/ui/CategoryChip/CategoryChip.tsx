import type { CSSProperties } from 'react';

import type { Category } from '@entities/category';

import styles from './CategoryChip.module.css';

interface CategoryChipProps {
  category: Category;
  selected: boolean;
  onSelect: (id: string) => void;
}

export function CategoryChip({ category, selected, onSelect }: CategoryChipProps) {
  const Icon = category.icon;

  return (
    <button
      type="button"
      className={`${styles.chip} ${selected ? styles.selected : ''}`}
      style={
        {
          '--category-color': category.color,
          '--category-on-color': category.onColor,
        } as CSSProperties
      }
      aria-pressed={selected}
      onClick={() => onSelect(category.id)}
    >
      <Icon className={styles.icon} />
      <span>{category.label}</span>
    </button>
  );
}
