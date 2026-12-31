import type { CategoryType } from '../model/types';
import type { Category } from '../model/types';
import type { IconKey } from './icons';

export const categoryColors = [
  '#D4380D',
  '#FA8C16',
  '#D4A017',
  '#389E0D',
  '#08979C',
  '#1677FF',
  '#2F54EB',
  '#722ED1',
  '#C41D7F',
  '#EB2F96',
  '#13C2C2',
  '#8C8C8C',
] as const;

const INK = '#14213D';

export function colorInk(color: string): string {
  const [red, green, blue] = [1, 3, 5].map((offset) =>
    parseInt(color.slice(offset, offset + 2), 16),
  );
  const luminance = (0.2126 * red + 0.7152 * green + 0.0722 * blue) / 255;
  return luminance > 0.6 ? INK : '#fff';
}

interface DefaultCategory {
  id: string;
  type: CategoryType;
  label: string;
  color: string;
  icon: IconKey;
  isProtected?: boolean;
}

const defaults: DefaultCategory[] = [
  { id: 'food', type: 'expense', label: 'Еда', color: '#D4380D', icon: 'coffee' },
  { id: 'transport', type: 'expense', label: 'Транспорт', color: '#1677FF', icon: 'car' },
  { id: 'home', type: 'expense', label: 'Жильё и коммуналка', color: '#722ED1', icon: 'home' },
  { id: 'health', type: 'expense', label: 'Здоровье', color: '#C41D7F', icon: 'heart' },
  { id: 'fun', type: 'expense', label: 'Развлечения', color: '#D4A017', icon: 'smile' },
  { id: 'shopping', type: 'expense', label: 'Покупки', color: '#08979C', icon: 'shopping' },
  { id: 'telecom', type: 'expense', label: 'Связь и интернет', color: '#389E0D', icon: 'wifi' },
  { id: 'education', type: 'expense', label: 'Образование', color: '#2F54EB', icon: 'read' },
  {
    id: 'other-expense',
    type: 'expense',
    label: 'Другое',
    color: '#8C8C8C',
    icon: 'app',
    isProtected: true,
  },
  { id: 'salary', type: 'income', label: 'Зарплата', color: '#389E0D', icon: 'wallet' },
  { id: 'freelance', type: 'income', label: 'Фриланс', color: '#08979C', icon: 'laptop' },
  { id: 'gift', type: 'income', label: 'Подарок', color: '#C41D7F', icon: 'gift' },
  { id: 'investment', type: 'income', label: 'Инвестиции', color: '#722ED1', icon: 'rise' },
  {
    id: 'other-income',
    type: 'income',
    label: 'Другое',
    color: '#8C8C8C',
    icon: 'app',
    isProtected: true,
  },
];

export function createDefaultCategories(): Category[] {
  return defaults.map((item, index) => ({
    ...item,
    order: index,
    onColor: colorInk(item.color),
    isProtected: item.isProtected ?? false,
  }));
}
