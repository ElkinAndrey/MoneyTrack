import type { ComponentType } from 'react';

import {
  AppstoreOutlined,
  CarOutlined,
  CoffeeOutlined,
  GiftOutlined,
  HeartOutlined,
  HomeOutlined,
  LaptopOutlined,
  ReadOutlined,
  RiseOutlined,
  ShoppingOutlined,
  SmileOutlined,
  WalletOutlined,
  WifiOutlined,
} from '@ant-design/icons';

export type CategoryType = 'expense' | 'income';

export interface Category {
  id: string;
  type: CategoryType;
  label: string;
  color: string;
  icon: ComponentType<{ className?: string }>;
  onColor: string;
}

const INK = '#14213D';

function onColor(color: string): string {
  const [red, green, blue] = [1, 3, 5].map((offset) =>
    parseInt(color.slice(offset, offset + 2), 16),
  );
  const luminance = (0.2126 * red + 0.7152 * green + 0.0722 * blue) / 255;
  return luminance > 0.6 ? INK : '#fff';
}

function category(
  id: string,
  type: CategoryType,
  label: string,
  color: string,
  icon: ComponentType,
): Category {
  return { id, type, label, color, icon, onColor: onColor(color) };
}

export const categories: Category[] = [
  category('food', 'expense', 'Еда', '#D4380D', CoffeeOutlined),
  category('transport', 'expense', 'Транспорт', '#1677FF', CarOutlined),
  category('home', 'expense', 'Жильё и коммуналка', '#722ED1', HomeOutlined),
  category('health', 'expense', 'Здоровье', '#C41D7F', HeartOutlined),
  category('fun', 'expense', 'Развлечения', '#D4A017', SmileOutlined),
  category('shopping', 'expense', 'Покупки', '#08979C', ShoppingOutlined),
  category('telecom', 'expense', 'Связь и интернет', '#389E0D', WifiOutlined),
  category('education', 'expense', 'Образование', '#2F54EB', ReadOutlined),
  category('other-expense', 'expense', 'Другое', '#8C8C8C', AppstoreOutlined),
  category('salary', 'income', 'Зарплата', '#389E0D', WalletOutlined),
  category('freelance', 'income', 'Фриланс', '#08979C', LaptopOutlined),
  category('gift', 'income', 'Подарок', '#C41D7F', GiftOutlined),
  category('investment', 'income', 'Инвестиции', '#722ED1', RiseOutlined),
  category('other-income', 'income', 'Другое', '#8C8C8C', AppstoreOutlined),
];

export function categoriesFor(type: CategoryType): Category[] {
  return categories.filter((item) => item.type === type);
}

export function getCategory(id: string): Category | undefined {
  return categories.find((item) => item.id === id);
}
