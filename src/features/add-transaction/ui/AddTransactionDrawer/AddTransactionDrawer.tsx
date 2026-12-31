import { useRef, useState } from 'react';
import type { ComponentRef, RefObject } from 'react';
import dayjs from 'dayjs';

import { addTransaction } from '@entities/transaction';
import { useCategoryList } from '@entities/category';
import type { CategoryType } from '@entities/category';
import { Alert, App, Button, DatePicker, Drawer, Input, InputNumber, Segmented } from 'antd';
import { currentDate, formatAmount, formatRubles, toMinor } from '@shared/lib';

import { CategoryChip } from '../CategoryChip';

import styles from './AddTransactionDrawer.module.css';

interface AddTransactionDrawerProps {
  open: boolean;
  onClose: () => void;
}

const typeLabels: Record<CategoryType, string> = {
  expense: 'Расход',
  income: 'Доход',
};

export function AddTransactionDrawer({ open, onClose }: AddTransactionDrawerProps) {
  const amountRef = useRef<ComponentRef<typeof InputNumber>>(null);

  return (
    <Drawer
      open={open}
      onClose={onClose}
      title="Новая операция"
      width="min(440px, 100vw)"
      destroyOnHidden
      afterOpenChange={(isOpen) => {
        if (isOpen) amountRef.current?.focus();
      }}
    >
      {open && <AddTransactionForm onClose={onClose} amountRef={amountRef} />}
    </Drawer>
  );
}

interface AddTransactionFormProps {
  onClose: () => void;
  amountRef: RefObject<ComponentRef<typeof InputNumber> | null>;
}

function AddTransactionForm({ onClose, amountRef }: AddTransactionFormProps) {
  const { message } = App.useApp();
  const [type, setType] = useState<CategoryType>('expense');
  const [amount, setAmount] = useState<number | null>(null);
  const categoryList = useCategoryList(type);
  const [chosenCategoryId, setChosenCategoryId] = useState<string | null>(null);
  const categoryId =
    categoryList.find((item) => item.id === chosenCategoryId)?.id ?? categoryList[0]?.id;
  const [date, setDate] = useState(currentDate());
  const [comment, setComment] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const canSubmit = amount !== null && amount > 0 && date !== '' && !!categoryId && !submitting;

  function selectType(next: CategoryType) {
    setType(next);
    setChosenCategoryId(null);
  }

  async function submit() {
    if (!canSubmit || !categoryId) return;
    setSubmitting(true);
    try {
      await addTransaction({
        type,
        amountMinor: toMinor(amount),
        categoryId,
        date,
        comment: comment.trim() || undefined,
      });
      const savedAmount = formatAmount(toMinor(amount));
      message.success(
        type === 'expense' ? `Расход на ${savedAmount} добавлен` : `Доход +${savedAmount} добавлен`,
      );
      onClose();
    } catch {
      setError(`Не удалось сохранить ${typeLabels[type].toLowerCase()}. Попробуйте ещё раз.`);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form
      className={styles.form}
      onSubmit={(event) => {
        event.preventDefault();
        void submit();
      }}
    >
      <Segmented<CategoryType>
        block
        size="large"
        value={type}
        onChange={selectType}
        options={[
          { label: 'Расход', value: 'expense' },
          { label: 'Доход', value: 'income' },
        ]}
      />

      <label className={styles.label}>
        <span className={styles.labelText}>Сумма</span>
        <InputNumber
          className={styles.amount}
          size="large"
          min={0.01}
          controls={false}
          suffix="₽"
          placeholder="0"
          ref={amountRef}
          formatter={(value, info) =>
            info.userTyping ? info.input : formatRubles(value ? Number(value) : null)
          }
          parser={(value) => {
            const cleaned = value?.replace(/\s/g, '').replace(',', '.');
            return cleaned ? Number(cleaned) : NaN;
          }}
          value={amount}
          onChange={(value) => setAmount(typeof value === 'number' ? value : null)}
        />
      </label>

      <fieldset className={styles.categories}>
        <legend className={styles.labelText}>Категория</legend>
        <div className={styles.chipGrid}>
          {categoryList.map((categoryItem) => (
            <CategoryChip
              key={categoryItem.id}
              category={categoryItem}
              selected={categoryItem.id === categoryId}
              onSelect={setChosenCategoryId}
            />
          ))}
        </div>
      </fieldset>

      <label className={styles.label}>
        <span className={styles.labelText}>Дата</span>
        <DatePicker
          format="DD.MM.YYYY"
          allowClear={false}
          value={date ? dayjs(date) : null}
          onChange={(value) => setDate(value ? value.format('YYYY-MM-DD') : '')}
        />
      </label>

      <label className={styles.label}>
        <span className={styles.labelText}>Комментарий</span>
        <Input
          maxLength={80}
          placeholder="Например, продукты в «Пятёрочке»"
          value={comment}
          onChange={(event) => setComment(event.target.value)}
        />
      </label>

      {error && <Alert type="error" showIcon message={error} />}

      <Button type="primary" size="large" block htmlType="submit" disabled={!canSubmit}>
        Добавить {type === 'expense' ? 'расход' : 'доход'}
      </Button>
    </form>
  );
}
