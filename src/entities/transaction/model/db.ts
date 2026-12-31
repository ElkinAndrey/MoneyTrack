import { openDatabase } from '@shared/api';

import type { Transaction } from './types';

export async function readTransactions(): Promise<Transaction[]> {
  const db = await openDatabase();
  return (await db.getAll('transactions')) as Transaction[];
}

export async function writeTransaction(transaction: Transaction): Promise<void> {
  const db = await openDatabase();
  await db.put('transactions', transaction);
}

export async function deleteTransaction(id: string): Promise<void> {
  const db = await openDatabase();
  await db.delete('transactions', id);
}

export async function replaceCategory(fromId: string, toId: string): Promise<void> {
  const db = await openDatabase();
  const tx = db.transaction('transactions', 'readwrite');
  const store = tx.store;
  for (const key of await store.getAllKeys()) {
    const item = (await store.get(key)) as Transaction | undefined;
    if (item?.categoryId === fromId) {
      const updated: Transaction = { ...item, categoryId: toId };
      await store.put(updated);
    }
  }
  await tx.done;
}
