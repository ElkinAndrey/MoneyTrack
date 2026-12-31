import type { IconKey } from '../config/icons';

export type CategoryType = 'expense' | 'income';

export interface Category {
  id: string;
  type: CategoryType;
  label: string;
  color: string;
  onColor: string;
  icon: IconKey;
  isProtected: boolean;
  order: number;
}

export type CategoryInput = Pick<Category, 'label' | 'color' | 'icon'>;
