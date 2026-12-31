import { useEffect, useState } from 'react';
import { LeftOutlined, PlusOutlined, RightOutlined, SettingOutlined } from '@ant-design/icons';
import { Button } from 'antd';

import { CategoriesDrawer } from '@features/categories';
import { loadCategories } from '@entities/category';
import { AddTransactionDrawer } from '@features/add-transaction';
import {
  loadTransactions,
  totalByType,
  transactionsInMonth,
  useTransactions,
} from '@entities/transaction';
import { CategoryBreakdown } from '@widgets/breakdown';
import { TransactionHistory } from '@widgets/history';
import { MonthSummary } from '@widgets/summary';
import { currentMonthKey, isCurrentMonth, monthTitle, shiftMonth } from '@shared/lib';
import type { MonthKey } from '@shared/lib';

import styles from './HomePage.module.css';

export function HomePage() {
  const [month, setMonth] = useState<MonthKey>(currentMonthKey);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [categoriesOpen, setCategoriesOpen] = useState(false);
  const { items, error } = useTransactions();

  useEffect(() => {
    void loadTransactions();
    void loadCategories();
  }, []);

  const monthTransactions = items ? transactionsInMonth(items, month) : [];
  const income = totalByType(monthTransactions, 'income');
  const expense = totalByType(monthTransactions, 'expense');
  const current = isCurrentMonth(month);

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div className={styles.brand}>
          <img className={styles.logo} src="icons/icon-192.png" alt="" width="36" height="36" />
          <span>MoneyTrack</span>
        </div>
        <div className={styles.actions}>
          <Button
            icon={<SettingOutlined />}
            onClick={() => setCategoriesOpen(true)}
            aria-label="Категории"
          >
            <span className={styles.actionLabel}>Категории</span>
          </Button>
          <Button type="primary" icon={<PlusOutlined />} onClick={() => setDrawerOpen(true)}>
            Добавить операцию
          </Button>
        </div>
      </header>

      <nav className={styles.period} aria-label="Выбор месяца">
        <Button
          type="text"
          aria-label="Предыдущий месяц"
          icon={<LeftOutlined />}
          onClick={() => setMonth((value) => shiftMonth(value, -1))}
        />
        <h1 className={styles.month}>{monthTitle(month)}</h1>
        <Button
          type="text"
          aria-label="Следующий месяц"
          disabled={current}
          icon={<RightOutlined />}
          onClick={() => setMonth((value) => shiftMonth(value, 1))}
        />
        {!current && (
          <Button size="small" onClick={() => setMonth(currentMonthKey)}>
            Вернуться к текущему
          </Button>
        )}
      </nav>

      {error && <p className={styles.error}>{error}</p>}

      <main className={styles.layout}>
        <div className={styles.summary}>
          <MonthSummary income={income} expense={expense} />
        </div>
        <div className={styles.history}>
          <TransactionHistory
            transactions={monthTransactions}
            loading={items === null}
            onAdd={() => setDrawerOpen(true)}
          />
        </div>
        <div className={styles.breakdown}>
          <CategoryBreakdown transactions={monthTransactions} />
        </div>
      </main>

      <AddTransactionDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} />
      <CategoriesDrawer open={categoriesOpen} onClose={() => setCategoriesOpen(false)} />
    </div>
  );
}
