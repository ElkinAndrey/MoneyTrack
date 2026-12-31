import { useState } from 'react';
import { PlusOutlined } from '@ant-design/icons';

import type { Category, CategoryType } from '@entities/category';
import { useCategoryList } from '@entities/category';
import { useTransactions } from '@entities/transaction';
import { App, Button, Drawer, Segmented } from 'antd';

import { CategoryForm } from '../CategoryForm';
import { CategoryRow } from '../CategoryRow';

import styles from './CategoriesDrawer.module.css';

interface CategoriesDrawerProps {
  open: boolean;
  onClose: () => void;
}

const fallbackIds: Record<CategoryType, string> = {
  expense: 'other-expense',
  income: 'other-income',
};

export function CategoriesDrawer({ open, onClose }: CategoriesDrawerProps) {
  const [type, setType] = useState<CategoryType>('expense');
  const [editing, setEditing] = useState<Category | 'new' | null>(null);

  const allOfType = useCategoryList(type);
  const fallback = allOfType.find((item) => item.id === fallbackIds[type]) ?? allOfType[0];
  const { items: transactions } = useTransactions();
  const { message } = App.useApp();

  const countByCategory = new Map<string, number>();
  for (const item of transactions ?? []) {
    countByCategory.set(item.categoryId, (countByCategory.get(item.categoryId) ?? 0) + 1);
  }

  const isEditing = editing !== null;
  const title =
    editing === 'new' ? 'Новая категория' : editing ? 'Изменение категории' : 'Категории';

  return (
    <Drawer open={open} onClose={onClose} title={title} width="min(440px, 100vw)" destroyOnHidden>
      {open &&
        (isEditing ? (
          <CategoryForm
            key={editing === 'new' ? 'new' : editing.id}
            type={type}
            category={editing === 'new' ? undefined : editing}
            onBack={() => setEditing(null)}
          />
        ) : (
          <div className={styles.content}>
            <Segmented<CategoryType>
              block
              size="large"
              value={type}
              onChange={setType}
              options={[
                { label: 'Расходы', value: 'expense' },
                { label: 'Доходы', value: 'income' },
              ]}
            />
            <ul className={styles.list}>
              {allOfType.map((category) => (
                <CategoryRow
                  key={category.id}
                  category={category}
                  transactionCount={countByCategory.get(category.id) ?? 0}
                  fallbackLabel={fallback?.label ?? 'Другое'}
                  onEdit={setEditing}
                  onRemoveError={() => message.error('Не удалось удалить категорию')}
                />
              ))}
            </ul>
            <Button block type="dashed" icon={<PlusOutlined />} onClick={() => setEditing('new')}>
              Добавить категорию
            </Button>
          </div>
        ))}
    </Drawer>
  );
}
