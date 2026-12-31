import { useSyncExternalStore } from 'react';

import { openDatabase } from '@shared/api';

import { colorInk, createDefaultCategories } from '../config/defaults';

import type { Category, CategoryInput } from './types';

interface CategoriesState {
  items: Category[] | null;
}

let state: CategoriesState = { items: null };
const listeners = new Set<() => void>();

function setState(next: CategoriesState) {
  state = next;
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function getSnapshot(): CategoriesState {
  return state;
}

export function useCategories(): CategoriesState {
  return useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
}

function useItems(): Category[] | null {
  return useSyncExternalStore(subscribe, () => getSnapshot().items);
}

export function useCategoryMap(): Map<string, Category> {
  return new Map((useItems() ?? []).map((item) => [item.id, item]));
}

export function useCategoryList(type: Category['type']): Category[] {
  return (useItems() ?? []).filter((item) => item.type === type);
}

export async function loadCategories(): Promise<void> {
  try {
    const db = await openDatabase();
    const stored = (await db.getAll('categories')) as Category[];
    if (stored.length > 0) {
      setState({ items: sortByOrder(stored) });
      return;
    }
    const defaults = createDefaultCategories();
    const tx = db.transaction('categories', 'readwrite');
    defaults.forEach((item) => tx.store.put(item));
    await tx.done;
    setState({ items: defaults });
  } catch {
    setState({ items: [] });
  }
}

export async function saveCategory(
  input: CategoryInput,
  target: { id: string; type: Category['type'] },
): Promise<void> {
  const current = getSnapshot().items ?? [];
  const existing = current.find((item) => item.id === target.id);
  const category: Category = {
    ...input,
    id: target.id,
    type: target.type,
    onColor: colorInk(input.color),
    isProtected: existing?.isProtected ?? false,
    order: existing?.order ?? Math.max(-1, ...current.map((item) => item.order)) + 1,
  };
  try {
    const db = await openDatabase();
    await db.put('categories', category);
  } catch {
    throw new Error('Не удалось сохранить категорию');
  }
  setState({
    items: sortByOrder(
      existing
        ? current.map((item) => (item.id === category.id ? category : item))
        : [...current, category],
    ),
  });
}

function sortByOrder(items: Category[]): Category[] {
  return [...items].sort((a, b) => a.order - b.order);
}

export async function removeCategoryFromStore(id: string): Promise<void> {
  const previous = getSnapshot();
  if (previous.items) {
    setState({ items: previous.items.filter((item) => item.id !== id) });
  }
  try {
    const db = await openDatabase();
    await db.delete('categories', id);
  } catch {
    setState(previous);
    throw new Error('Не удалось удалить категорию');
  }
}
