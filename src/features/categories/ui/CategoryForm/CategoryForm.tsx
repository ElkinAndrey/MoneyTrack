import { useState } from 'react';
import { ArrowLeftOutlined } from '@ant-design/icons';

import { CategoryIcon } from '@entities/category';
import type { Category, CategoryType, IconKey } from '@entities/category';
import { useCategoryList } from '@entities/category';
import { Alert, App, Button, Input } from 'antd';

import { findDuplicateLabel, saveCategory } from '../../model/actions';
import { ColorPicker } from '../ColorPicker';
import { IconPicker } from '../IconPicker';

import styles from './CategoryForm.module.css';

const MAX_LABEL_LENGTH = 30;

interface CategoryFormProps {
  type: CategoryType;
  category?: Category;
  onBack: () => void;
}

export function CategoryForm({ type, category, onBack }: CategoryFormProps) {
  const { message } = App.useApp();
  const categories = useCategoryList(type);
  const [label, setLabel] = useState(category?.label ?? '');
  const [color, setColor] = useState(category?.color ?? '#1677FF');
  const [icon, setIcon] = useState<IconKey>(category?.icon ?? 'app');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const trimmedLabel = label.trim();
  const isDuplicate = findDuplicateLabel(trimmedLabel, type, category?.id ?? null, categories);
  const canSave = trimmedLabel.length > 0 && !isDuplicate && !saving;

  async function submit() {
    if (!canSave) return;
    setSaving(true);
    try {
      await saveCategory({ label: trimmedLabel, color, icon }, { id: category?.id ?? null, type });
      message.success(category ? 'Категория изменена' : 'Категория добавлена');
      onBack();
    } catch {
      setError('Не удалось сохранить категорию. Попробуйте ещё раз.');
    } finally {
      setSaving(false);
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
      <Button type="text" icon={<ArrowLeftOutlined />} className={styles.back} onClick={onBack}>
        К категориям
      </Button>

      <div className={styles.preview}>
        <CategoryIcon category={{ color, icon }} />
        <span className={styles.previewLabel}>{trimmedLabel || 'Название категории'}</span>
      </div>

      <label className={styles.label}>
        <span className={styles.labelText}>Название</span>
        <Input
          autoFocus
          maxLength={MAX_LABEL_LENGTH}
          showCount
          placeholder="Например, «Питомец»"
          value={label}
          status={isDuplicate ? 'error' : undefined}
          onChange={(event) => setLabel(event.target.value)}
        />
      </label>
      {isDuplicate && (
        <span
          className={styles.hint}
        >{`В ${type === 'expense' ? 'расходах' : 'доходах'} уже есть категория с таким названием`}</span>
      )}

      <div className={styles.label}>
        <span className={styles.labelText}>Цвет</span>
        <ColorPicker value={color} onChange={setColor} />
      </div>

      <div className={styles.label}>
        <span className={styles.labelText}>Значок</span>
        <IconPicker value={icon} onChange={setIcon} />
      </div>

      {error && <Alert type="error" showIcon message={error} />}

      <Button type="primary" size="large" block htmlType="submit" disabled={!canSave}>
        {category ? 'Сохранить изменения' : 'Добавить категорию'}
      </Button>
    </form>
  );
}
