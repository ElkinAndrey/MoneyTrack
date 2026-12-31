import type { CategoryType } from '@entities/category';
import type { MonthKey } from '@shared/lib';

import type { Transaction } from './types';

export interface CategoryTotal {
  categoryId: string;
  total: number;
  count: number;
}

export interface DayGroup {
  date: string;
  items: Transaction[];
}

function byDateDesc(a: Transaction, b: Transaction): number {
  return b.date.localeCompare(a.date) || b.createdAt - a.createdAt;
}

export function transactionsInMonth(items: Transaction[], month: MonthKey): Transaction[] {
  return items.filter((item) => item.date.startsWith(`${month}-`)).sort(byDateDesc);
}

export function totalByType(items: Transaction[], type: CategoryType): number {
  return items.reduce((sum, item) => (item.type === type ? sum + item.amountMinor : sum), 0);
}

export function totalsByCategory(items: Transaction[], type: CategoryType): CategoryTotal[] {
  const totals = new Map<string, CategoryTotal>();
  for (const item of items) {
    if (item.type !== type) continue;
    const current = totals.get(item.categoryId) ?? {
      categoryId: item.categoryId,
      total: 0,
      count: 0,
    };
    totals.set(item.categoryId, {
      ...current,
      total: current.total + item.amountMinor,
      count: current.count + 1,
    });
  }
  return [...totals.values()].sort((a, b) => b.total - a.total);
}

export function groupByDate(items: Transaction[]): DayGroup[] {
  const groups = new Map<string, Transaction[]>();
  for (const item of items) {
    const group = groups.get(item.date) ?? [];
    group.push(item);
    groups.set(item.date, group);
  }
  return [...groups].map(([date, groupItems]) => ({ date, items: groupItems }));
}
