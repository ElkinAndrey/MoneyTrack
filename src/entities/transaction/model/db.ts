import { openDB } from 'idb';
import type { DBSchema, IDBPDatabase } from 'idb';

import type { Transaction } from './types';

interface MoneyTrackDB extends DBSchema {
  transactions: {
    key: string;
    value: Transaction;
  };
}

let dbPromise: Promise<IDBPDatabase<MoneyTrackDB>> | null = null;

function openDatabase(): Promise<IDBPDatabase<MoneyTrackDB>> {
  dbPromise ??= openDB<MoneyTrackDB>('money-track', 1, {
    upgrade(db) {
      db.createObjectStore('transactions', { keyPath: 'id' });
    },
  });
  return dbPromise;
}

export function readTransactions(): Promise<Transaction[]> {
  return openDatabase().then((db) => db.getAll('transactions'));
}

export async function writeTransaction(transaction: Transaction): Promise<void> {
  const db = await openDatabase();
  await db.put('transactions', transaction);
}

export async function deleteTransaction(id: string): Promise<void> {
  const db = await openDatabase();
  await db.delete('transactions', id);
}
