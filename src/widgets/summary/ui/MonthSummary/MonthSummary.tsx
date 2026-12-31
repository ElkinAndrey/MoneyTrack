import { formatAmount, formatShare } from '@shared/lib';

import styles from './MonthSummary.module.css';

interface MonthSummaryProps {
  income: number;
  expense: number;
}

export function MonthSummary({ income, expense }: MonthSummaryProps) {
  const balance = income - expense;
  const spentShare = income > 0 ? expense / income : null;

  let shareText: string;
  if (spentShare === null) {
    shareText = 'Доходов в этом месяце не было';
  } else if (spentShare > 1) {
    shareText = `Расходы превысили доходы на ${formatAmount(expense - income)}`;
  } else {
    shareText = `Потрачено ${formatShare(spentShare)} от доходов`;
  }

  return (
    <section className={styles.card} aria-label="Итоги за месяц">
      <h2 className={styles.caption}>Баланс за месяц</h2>
      <p className={styles.balance}>
        {balance < 0 ? '−' : ''}
        {formatAmount(balance)}
      </p>
      <dl className={styles.totals}>
        <div>
          <dt>Доходы</dt>
          <dd>+{formatAmount(income)}</dd>
        </div>
        <div>
          <dt>Расходы</dt>
          <dd>−{formatAmount(expense)}</dd>
        </div>
      </dl>
      <div
        className={styles.track}
        role="img"
        aria-label={`Расходы: ${formatAmount(expense)}, доходы: ${formatAmount(income)}`}
      >
        <div
          className={styles.fill}
          style={{ width: spentShare === null ? 0 : `${Math.min(spentShare, 1) * 100}%` }}
        />
      </div>
      <p className={styles.share}>{shareText}</p>
    </section>
  );
}
