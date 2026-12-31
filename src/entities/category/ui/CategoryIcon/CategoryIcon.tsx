import type { CSSProperties } from 'react';

import { CategoryGlyph } from '../CategoryGlyph';
import type { Category } from '../../model/types';

import styles from './CategoryIcon.module.css';

interface CategoryIconProps {
  category: Pick<Category, 'color' | 'icon'>;
  size?: 'small' | 'medium';
}

export function CategoryIcon({ category, size = 'medium' }: CategoryIconProps) {
  return (
    <span
      className={`${styles.icon} ${styles[size]}`}
      style={{ '--category-color': category.color } as CSSProperties}
    >
      <CategoryGlyph icon={category.icon} />
    </span>
  );
}
