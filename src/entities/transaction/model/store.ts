import { useSyncExternalStore } from 'react';

import { deleteTransaction, readTransactions, replaceCategory, writeTransaction } from './db';
import type { Transaction, TransactionInput } from './types';

interface TransactionsState {
  items: Transaction[] | null;
  error: string | null;
}

let state: TransactionsState = { items: null, error: null };
const listeners = new Set<() => void>();

function setState(next: TransactionsState) {
  state = next;
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function getSnapshot(): TransactionsState {
  return state;
}

export function useTransactions(): TransactionsState {
  return useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
}

export async function loadTransactions(): Promise<void> {
  try {
    setState({ items: await readTransactions(), error: null });
  } catch {
    setState({ items: [], error: 'Не удалось прочитать сохранённые операции' });
  }
}

export async function addTransaction(input: TransactionInput): Promise<void> {
  const transaction: Transaction = {
    ...input,
    id: crypto.randomUUID(),
    createdAt: Date.now(),
  };
  try {
    await writeTransaction(transaction);
  } catch {
    throw new Error('Не удалось сохранить операцию');
  }
  if (state.items) {
    setState({ ...state, items: [...state.items, transaction] });
  }
}

export async function reassignCategory(fromId: string, toId: string): Promise<void> {
  const previous = state;
  if (previous.items) {
    setState({
      ...previous,
      items: previous.items.map((item) =>
        item.categoryId === fromId ? { ...item, categoryId: toId } : item,
      ),
    });
  }
  try {
    await replaceCategory(fromId, toId);
  } catch {
    setState(previous);
    throw new Error('Не удалось перенести операции');
  }
}

export async function removeTransaction(id: string): Promise<void> {
  const previous = state;
  if (previous.items) {
    setState({ ...previous, items: previous.items.filter((item) => item.id !== id) });
  }
  try {
    await deleteTransaction(id);
  } catch {
    setState(previous);
    throw new Error('Не удалось удалить операцию');
  }
}
