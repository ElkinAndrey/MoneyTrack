import { CategoryGlyph, iconKeys } from '@entities/category';
import type { IconKey } from '@entities/category';

import styles from './IconPicker.module.css';

interface IconPickerProps {
  value: IconKey;
  onChange: (icon: IconKey) => void;
}

const iconLabels: Record<IconKey, string> = {
  coffee: 'Кофе',
  car: 'Машина',
  home: 'Дом',
  heart: 'Сердце',
  smile: 'Улыбка',
  shopping: 'Пакет',
  wifi: 'Связь',
  read: 'Книга',
  app: 'Квадраты',
  wallet: 'Кошелёк',
  laptop: 'Ноутбук',
  gift: 'Подарок',
  rise: 'Рост',
  star: 'Звезда',
  rocket: 'Ракета',
  medicine: 'Аптечка',
  tool: 'Инструменты',
  crown: 'Корона',
  camera: 'Камера',
  thunderbolt: 'Молния',
};

export function IconPicker({ value, onChange }: IconPickerProps) {
  return (
    <div className={styles.grid} role="radiogroup" aria-label="Значок">
      {iconKeys.map((key) => (
        <button
          key={key}
          type="button"
          role="radio"
          aria-checked={value === key}
          aria-label={iconLabels[key]}
          title={iconLabels[key]}
          className={`${styles.option} ${value === key ? styles.selected : ''}`}
          onClick={() => onChange(key)}
        >
          <CategoryGlyph icon={key} className={styles.glyph} />
        </button>
      ))}
    </div>
  );
}
