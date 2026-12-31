import { PlusOutlined } from '@ant-design/icons';
import { App, Button } from 'antd';

import {
  TransactionItem,
  groupByDate,
  removeTransaction,
  totalByType,
} from '@entities/transaction';
import type { Transaction } from '@entities/transaction';
import { formatDayTitle, formatSignedAmount } from '@shared/lib';

import styles from './TransactionHistory.module.css';

interface TransactionHistoryProps {
  transactions: Transaction[];
  loading: boolean;
  onAdd: () => void;
}

export function TransactionHistory({ transactions, loading, onAdd }: TransactionHistoryProps) {
  const { message } = App.useApp();
  const groups = groupByDate(transactions);

  function handleRemove(id: string) {
    removeTransaction(id).catch(() => {
      message.error('Не удалось удалить операцию');
    });
  }

  if (loading) {
    return (
      <section className={styles.card} aria-busy="true">
        <p className={styles.empty}>Загружаем операции…</p>
      </section>
    );
  }

  if (groups.length === 0) {
    return (
      <section className={styles.card}>
        <p className={styles.emptyTitle}>В этом месяце операций нет</p>
        <p className={styles.emptyText}>Добавьте расход или доход, и они появятся здесь.</p>
        <Button
          type="primary"
          className={styles.emptyButton}
          icon={<PlusOutlined />}
          onClick={onAdd}
        >
          Добавить операцию
        </Button>
      </section>
    );
  }

  return (
    <section className={styles.card}>
      {groups.map((group) => {
        const dayTotal = totalByType(group.items, 'income') - totalByType(group.items, 'expense');
        return (
          <div key={group.date} className={styles.group}>
            <div className={styles.groupHeader}>
              <h3 className={styles.day}>{formatDayTitle(group.date)}</h3>
              <span className={styles.dayTotal}>{formatSignedAmount(dayTotal)}</span>
            </div>
            <ul className={styles.list}>
              {group.items.map((item) => (
                <TransactionItem key={item.id} transaction={item} onRemove={handleRemove} />
              ))}
            </ul>
          </div>
        );
      })}
    </section>
  );
}
