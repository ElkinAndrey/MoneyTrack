import { useState } from 'react';

import { CategoryIcon, useCategoryMap } from '@entities/category';
import type { CategoryType } from '@entities/category';
import { totalsByCategory } from '@entities/transaction';
import type { Transaction } from '@entities/transaction';
import { Segmented } from 'antd';
import { formatAmount, formatShare, operationsLabel } from '@shared/lib';

import styles from './CategoryBreakdown.module.css';

interface CategoryBreakdownProps {
  transactions: Transaction[];
}

export function CategoryBreakdown({ transactions }: CategoryBreakdownProps) {
  const [type, setType] = useState<CategoryType>('expense');
  const categories = useCategoryMap();
  const totals = totalsByCategory(transactions, type);
  const sum = totals.reduce((acc, item) => acc + item.total, 0);
  const emptyText =
    type === 'expense' ? 'В этом месяце расходов ещё нет' : 'В этом месяце доходов ещё нет';

  return (
    <section className={styles.card} aria-label="По категориям">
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
      {totals.length === 0 ? (
        <p className={styles.empty}>{emptyText}</p>
      ) : (
        <ul className={styles.list}>
          {totals.map((item) => {
            const category = categories.get(item.categoryId);
            const share = sum > 0 ? item.total / sum : 0;
            return (
              <li key={item.categoryId} className={styles.row}>
                {category && <CategoryIcon category={category} size="small" />}
                <div className={styles.info}>
                  <div className={styles.line}>
                    <span className={styles.label}>{category?.label}</span>
                    <span className={styles.value}>{formatAmount(item.total)}</span>
                  </div>
                  <div className={styles.track}>
                    <div
                      className={styles.fill}
                      style={{ width: `${share * 100}%`, background: category?.color }}
                    />
                  </div>
                  <span className={styles.meta}>
                    {formatShare(share)}, {operationsLabel(item.count)}
                  </span>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
