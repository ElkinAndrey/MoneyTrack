export function toMinor(rubles: number): number {
  return Math.round(rubles * 100);
}

export function formatRubles(value: number | null): string {
  if (value === null) return '';
  const formatter = new Intl.NumberFormat('ru-RU', {
    minimumFractionDigits: Number.isInteger(value) ? 0 : 2,
    maximumFractionDigits: 2,
  });
  return formatter.format(value);
}

export function formatAmount(minor: number): string {
  return `${formatRubles(Math.abs(minor) / 100)} ₽`;
}

export function formatSignedAmount(minor: number): string {
  const sign = minor < 0 ? '−' : minor > 0 ? '+' : '';
  return `${sign}${formatAmount(minor)}`;
}

export function formatShare(fraction: number): string {
  const percent = Math.round(fraction * 100);
  return percent === 0 && fraction > 0 ? '<1 %' : `${percent} %`;
}
