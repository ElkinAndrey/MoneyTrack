const MONTHS = [
  'Январь',
  'Февраль',
  'Март',
  'Апрель',
  'Май',
  'Июнь',
  'Июль',
  'Август',
  'Сентябрь',
  'Октябрь',
  'Ноябрь',
  'Декабрь',
];

const MONTHS_GENITIVE = [
  'января',
  'февраля',
  'марта',
  'апреля',
  'мая',
  'июня',
  'июля',
  'августа',
  'сентября',
  'октября',
  'ноября',
  'декабря',
];

const WEEKDAYS = [
  'воскресенье',
  'понедельник',
  'вторник',
  'среда',
  'четверг',
  'пятница',
  'суббота',
];

export type MonthKey = string;

function pad(value: number): string {
  return String(value).padStart(2, '0');
}

export function currentDate(): string {
  const now = new Date();
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
}

export function currentMonthKey(): MonthKey {
  return currentDate().slice(0, 7);
}

export function shiftMonth(month: MonthKey, delta: number): MonthKey {
  const [year, monthNumber] = month.split('-').map(Number);
  const date = new Date(year, monthNumber - 1 + delta, 1);
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}`;
}

export function monthTitle(month: MonthKey): string {
  const [year, monthNumber] = month.split('-').map(Number);
  return `${MONTHS[monthNumber - 1]} ${year}`;
}

export function formatDayTitle(date: string): string {
  const [year, monthNumber, day] = date.split('-').map(Number);
  const weekday = WEEKDAYS[new Date(year, monthNumber - 1, day).getDay()];
  const hasYear = String(year) !== currentDate().slice(0, 4);
  return `${day} ${MONTHS_GENITIVE[monthNumber - 1]}${hasYear ? ` ${year}` : ''}, ${weekday}`;
}

export function isCurrentMonth(month: MonthKey): boolean {
  return month === currentMonthKey();
}
