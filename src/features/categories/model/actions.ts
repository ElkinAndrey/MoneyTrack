import { removeCategoryFromStore, saveCategory as saveCategoryToStore } from '@entities/category';
import type { Category, CategoryInput, CategoryType } from '@entities/category';
import { reassignCategory } from '@entities/transaction';

const FALLBACK_CATEGORY: Record<CategoryType, string> = {
  expense: 'other-expense',
  income: 'other-income',
};

export function findDuplicateLabel(
  label: string,
  type: CategoryType,
  exceptId: string | null,
  categories: Category[],
): boolean {
  const normalized = label.trim().toLowerCase();
  return categories.some(
    (item) =>
      item.type === type && item.id !== exceptId && item.label.trim().toLowerCase() === normalized,
  );
}

export async function saveCategory(
  input: CategoryInput,
  target: { id: string | null; type: CategoryType },
): Promise<void> {
  await saveCategoryToStore(input, {
    id: target.id ?? `custom-${crypto.randomUUID()}`,
    type: target.type,
  });
}

export async function deleteCategory(category: Category, transactionCount: number): Promise<void> {
  if (transactionCount > 0) {
    await reassignCategory(category.id, FALLBACK_CATEGORY[category.type]);
  }
  await removeCategoryFromStore(category.id);
}
