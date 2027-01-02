import { useLocalized, type DocsLanguage } from '../../../../shared/docsGlobals';

export const PERIOD = { week: 'week', month: 'month', year: 'year' } as const;

export type Period = (typeof PERIOD)[keyof typeof PERIOD];

export const TOPIC = { food: 'food', travel: 'travel', home: 'home' } as const;

export type Topic = (typeof TOPIC)[keyof typeof TOPIC];

export interface PreviewCopy {
  /** Of the amounts. */
  locale: string;
  greeting: string;
  name: string;
  initials: string;
  goal: string;
  goalState: string;
  savedOf: string;
  progressLabel: string;
  addMoney: string;
  details: string;
  periodLabel: string;
  periods: Record<Period, string>;
  topics: Record<Topic, string>;
  emailLabel: string;
  email: string;
  emailHint: string;
  alerts: string;
  alertsHint: string;
  limit: string;
  notice: string;
  noticeAction: string;
  cancel: string;
  remove: string;
  toast: string;
  toastAction: string;
}

const ENGLISH: PreviewCopy = {
  locale: 'en-IE',
  greeting: 'Good morning',
  name: 'Maya Kowal',
  initials: 'MK',
  goal: 'Trip to Lisbon',
  goalState: 'On track',
  savedOf: 'saved of €2,000',
  progressLabel: 'Saved for the trip',
  addMoney: 'Add money',
  details: 'Details',
  periodLabel: 'Period',
  periods: { week: 'Week', month: 'Month', year: 'Year' },
  topics: { food: 'Food', travel: 'Travel', home: 'Home' },
  emailLabel: 'Email',
  email: 'maya@example.com',
  emailHint: 'Receipts go to this address.',
  alerts: 'Weekly summary',
  alertsHint: 'Every Monday at 9:00',
  limit: 'Monthly limit',
  notice: 'Your card expires next month.',
  noticeAction: 'Order a new one',
  cancel: 'Cancel',
  remove: 'Delete goal',
  toast: 'Goal saved',
  toastAction: 'Undo',
};

const POLISH: PreviewCopy = {
  locale: 'pl-PL',
  greeting: 'Dzień dobry',
  name: 'Maja Kowal',
  initials: 'MK',
  goal: 'Wyjazd do Lizbony',
  goalState: 'W planie',
  savedOf: 'odłożone z 2000 €',
  progressLabel: 'Odłożone na wyjazd',
  addMoney: 'Dodaj środki',
  details: 'Szczegóły',
  periodLabel: 'Okres',
  periods: { week: 'Tydzień', month: 'Miesiąc', year: 'Rok' },
  topics: { food: 'Jedzenie', travel: 'Podróże', home: 'Dom' },
  emailLabel: 'E-mail',
  email: 'maja@example.com',
  emailHint: 'Na ten adres wysyłamy potwierdzenia.',
  alerts: 'Podsumowanie tygodnia',
  alertsHint: 'W każdy poniedziałek o 9:00',
  limit: 'Limit miesięczny',
  notice: 'Twoja karta traci ważność za miesiąc.',
  noticeAction: 'Zamów nową',
  cancel: 'Anuluj',
  remove: 'Usuń cel',
  toast: 'Cel zapisany',
  toastAction: 'Cofnij',
};

const PREVIEW_COPY: Record<DocsLanguage, PreviewCopy> = { en: ENGLISH, pl: POLISH };

export function usePreviewCopy(): PreviewCopy {
  return useLocalized(PREVIEW_COPY);
}
