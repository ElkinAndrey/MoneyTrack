import { DeleteOutlined } from '@ant-design/icons';
import { Button, Popconfirm, Tooltip } from 'antd';

import { CategoryIcon, useCategoryMap } from '@entities/category';
import { formatAmount } from '@shared/lib';

import type { Transaction } from '../../model/types';

import styles from './TransactionItem.module.css';

interface TransactionItemProps {
  transaction: Transaction;
  onRemove: (id: string) => void;
}

export function TransactionItem({ transaction, onRemove }: TransactionItemProps) {
  const categories = useCategoryMap();
  const category = categories.get(transaction.categoryId);
  const isIncome = transaction.type === 'income';

  return (
    <li className={styles.item}>
      {category && <CategoryIcon category={category} size="small" />}
      <div className={styles.text}>
        <span className={styles.title}>{category?.label}</span>
        {transaction.comment && <span className={styles.comment}>{transaction.comment}</span>}
      </div>
      <span className={isIncome ? styles.income : styles.amount}>
        {isIncome ? '+' : '−'}
        {formatAmount(transaction.amountMinor)}
      </span>
      <Popconfirm
        title="Удалить операцию?"
        okText="Удалить"
        cancelText="Отмена"
        okButtonProps={{ danger: true }}
        onConfirm={() => onRemove(transaction.id)}
      >
        <Tooltip title="Удалить">
          <Button
            type="text"
            aria-label="Удалить операцию"
            icon={<DeleteOutlined />}
            className={styles.remove}
          />
        </Tooltip>
      </Popconfirm>
    </li>
  );
}
