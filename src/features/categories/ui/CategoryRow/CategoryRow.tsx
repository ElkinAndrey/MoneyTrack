import { DeleteOutlined, EditOutlined, QuestionCircleOutlined } from '@ant-design/icons';
import { CategoryIcon } from '@entities/category';
import type { Category } from '@entities/category';
import { Button, Popconfirm, Tooltip } from 'antd';
import { operationsLabel, plural } from '@shared/lib';

import { deleteCategory } from '../../model/actions';

import styles from './CategoryRow.module.css';

interface CategoryRowProps {
  category: Category;
  transactionCount: number;
  fallbackLabel: string;
  onEdit: (category: Category) => void;
  onRemoveError: () => void;
}

export function CategoryRow({
  category,
  transactionCount,
  fallbackLabel,
  onEdit,
  onRemoveError,
}: CategoryRowProps) {
  const operationsText =
    transactionCount === 0 ? 'Операций нет' : operationsLabel(transactionCount);

  const confirmDescription =
    transactionCount > 0
      ? `${operationsLabel(transactionCount)} ${plural(transactionCount, ['перейдёт', 'перейдут', 'перейдут'])} в «${fallbackLabel}».`
      : undefined;

  return (
    <li className={styles.row}>
      <CategoryIcon category={category} size="small" />
      <div className={styles.text}>
        <span className={styles.label}>{category.label}</span>
        <span className={styles.meta}>{operationsText}</span>
      </div>
      {category.isProtected && (
        <Tooltip title="Нельзя удалить: сюда попадают операции из удалённых категорий">
          <span className={styles.protected} tabIndex={0}>
            <QuestionCircleOutlined aria-label="Нельзя удалить" />
          </span>
        </Tooltip>
      )}
      <Button
        type="text"
        aria-label={`Изменить категорию ${category.label}`}
        icon={<EditOutlined />}
        onClick={() => onEdit(category)}
      />
      {!category.isProtected && (
        <Popconfirm
          title="Удалить категорию?"
          description={confirmDescription}
          okText="Удалить"
          cancelText="Отмена"
          okButtonProps={{ danger: true }}
          onConfirm={() => {
            deleteCategory(category, transactionCount).catch(onRemoveError);
          }}
        >
          <Button
            type="text"
            danger
            aria-label={`Удалить категорию ${category.label}`}
            icon={<DeleteOutlined />}
          />
        </Popconfirm>
      )}
    </li>
  );
}
