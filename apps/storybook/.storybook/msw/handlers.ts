import { http, HttpResponse, delay } from 'msw';
import { numberField, stringField } from './json';

const BASE = 'https://api.example.com';

/** Passwords that the sign-in endpoint refuses, so one page can show every outcome. */
export const REJECTED_PASSWORD = 'wrong';
export const OUTAGE_PASSWORD = 'outage';

export const DEMO_ENTRIES = [
  { id: 'e1', title: 'Groceries', amount: 47.8, date: '2026-04-20', category: 'food' },
  { id: 'e2', title: 'Gym', amount: 120, date: '2026-04-19', category: 'health' },
  { id: 'e3', title: 'Netflix', amount: 55, date: '2026-04-18', category: 'entertainment' },
  { id: 'e4', title: 'Espresso', amount: 14.5, date: '2026-04-18', category: 'food' },
  { id: 'e5', title: 'Metro', amount: 22, date: '2026-04-17', category: 'transport' },
];

export const DEMO_CATEGORIES = [
  { value: 'food', label: 'Food' },
  { value: 'health', label: 'Health' },
  { value: 'entertainment', label: 'Entertainment' },
  { value: 'transport', label: 'Transport' },
  { value: 'utilities', label: 'Utilities' },
];

export const defaultHandlers = [
  http.get(`${BASE}/entries`, async () => {
    await delay(600);

    return HttpResponse.json(DEMO_ENTRIES);
  }),

  http.get(`${BASE}/categories`, async () => {
    await delay(200);

    return HttpResponse.json(DEMO_CATEGORIES);
  }),

  http.post(`${BASE}/entries`, async ({ request }) => {
    const body: unknown = await request.json();
    const title = stringField(body, 'title');
    const amount = numberField(body, 'amount');

    if (!title || amount === undefined) {
      return HttpResponse.json({ message: 'title and amount are required' }, { status: 422 });
    }

    await delay(800);

    return HttpResponse.json(
      { id: `e-${Date.now()}`, title, amount, date: new Date().toISOString().slice(0, 10) },
      { status: 201 },
    );
  }),

  http.post(`${BASE}/auth/login`, async ({ request }) => {
    const body: unknown = await request.json();
    const email = stringField(body, 'email');
    const password = stringField(body, 'password');
    await delay(900);

    if (password === REJECTED_PASSWORD) {
      return HttpResponse.json({ message: 'Invalid credentials' }, { status: 401 });
    }

    if (password === OUTAGE_PASSWORD) {
      return HttpResponse.json({ message: 'Service unavailable' }, { status: 503 });
    }

    if (!email || !password) {
      return HttpResponse.json({ message: 'Missing credentials' }, { status: 400 });
    }

    return HttpResponse.json({ user: { email } });
  }),
];

export const mockEndpoints = {
  entriesEmpty: () =>
    http.get(`${BASE}/entries`, async () => {
      await delay(500);

      return HttpResponse.json([]);
    }),

  entriesError: () =>
    http.get(`${BASE}/entries`, async () => {
      await delay(500);

      return HttpResponse.json({ message: 'Upstream unavailable' }, { status: 500 });
    }),

  entriesPending: () =>
    http.get(`${BASE}/entries`, async () => {
      await delay('infinite');

      return HttpResponse.json([]);
    }),

  entriesSlow: (ms = 3000) =>
    http.get(`${BASE}/entries`, async () => {
      await delay(ms);

      return HttpResponse.json(DEMO_ENTRIES);
    }),
};
