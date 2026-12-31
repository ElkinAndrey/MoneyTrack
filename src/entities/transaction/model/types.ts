import type { CategoryType } from '@entities/category';

export interface Transaction {
  id: string;
  type: CategoryType;
  amountMinor: number;
  categoryId: string;
  date: string;
  comment?: string;
  createdAt: number;
}

export type TransactionInput = Omit<Transaction, 'id' | 'createdAt'>;
