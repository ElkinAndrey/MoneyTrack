import { openDB } from 'idb';
import type { DBSchema, IDBPDatabase } from 'idb';

interface AppDB extends DBSchema {
  transactions: {
    key: string;
    value: { id: string };
  };
  categories: {
    key: string;
    value: { id: string };
  };
}

const DB_NAME = 'money-track';
const DB_VERSION = 2;

let dbPromise: Promise<IDBPDatabase<AppDB>> | null = null;

export function openDatabase(): Promise<IDBPDatabase<AppDB>> {
  dbPromise ??= openDB<AppDB>(DB_NAME, DB_VERSION, {
    upgrade(db, oldVersion) {
      if (oldVersion < 1) {
        db.createObjectStore('transactions', { keyPath: 'id' });
      }
      if (oldVersion < 2) {
        db.createObjectStore('categories', { keyPath: 'id' });
      }
    },
  });
  return dbPromise;
}
