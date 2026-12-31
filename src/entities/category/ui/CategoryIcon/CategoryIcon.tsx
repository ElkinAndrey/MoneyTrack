import type { CSSProperties } from 'react';

import type { Category } from '../../config/categories';

import styles from './CategoryIcon.module.css';

interface CategoryIconProps {
  category: Category;
  size?: 'small' | 'medium';
}

export function CategoryIcon({ category, size = 'medium' }: CategoryIconProps) {
  const Icon = category.icon;
  return (
    <span
      className={`${styles.icon} ${styles[size]}`}
      style={{ '--category-color': category.color } as CSSProperties}
    >
      <Icon />
    </span>
  );
}
