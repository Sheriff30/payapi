import type { Product } from './plans';

const DAY = 86_400_000;
const START = Date.UTC(2026, 11, 28);
const dayOf = (back: number) => new Date(START - back * DAY).toISOString().slice(0, 10);

const transaction = (id: string, back: number, name: string, amount: number, category: string) => ({
  id,
  date: dayOf(back),
  name,
  amount,
  currency: 'USD',
  category,
});

/** What the sandbox answers for each product. Always the same: a test that passed yesterday passes today. */
const ANSWERS: Record<Product, unknown> = {
  transactions: {
    transactions: [
      transaction('txn_7f3a', 0, 'Corner Bakery', -8.4, 'food'),
      transaction('txn_7f39', 1, 'City Metro', -2.75, 'transport'),
      transaction('txn_7f31', 2, 'Northwind Payroll', 4200, 'income'),
      transaction('txn_7f2c', 4, 'Hardware & Co', -61.2, 'home'),
      transaction('txn_7f18', 6, 'Phone bill', -35, 'bills'),
    ],
    next_cursor: null,
  },
  auth: { account_id: 'acc_0142', routing: '011401533', account: '•••• 0142', type: 'checking', can_debit: true },
  identity: {
    names: ['Sam Porter'],
    emails: ['sam@example.com'],
    phone: '+1 555 0100',
    address: { city: 'Leeds', postcode: 'LS1 4AB' },
    match: 0.98,
  },
  investments: {
    holdings: [
      { symbol: 'WRLD', name: 'World index fund', quantity: 42, price: 118.2, value: 4964.4 },
      { symbol: 'BOND', name: 'Short bonds', quantity: 30, price: 51.4, value: 1542 },
    ],
    total: 6506.4,
  },
  assets: { as_of: dayOf(0), cash: 12_480.55, investments: 6506.4, property: 0, total: 18_986.95 },
  liabilities: {
    loans: [{ kind: 'student', balance: 8200, rate: 0.041, next_payment: { date: dayOf(-12), amount: 190 } }],
    total: 8200,
  },
  income: {
    employer: 'Northwind',
    frequency: 'monthly',
    last_pay: 4200,
    last_twelve_months: 50_400,
    confidence: 'high',
  },
};
export const answerOf = (product: Product) => ANSWERS[product];

/** The same request, written for whoever is asking. */
export const SNIPPETS = {
  curl: (url: string, key: string) => `curl ${url} \\\n  -H "Authorization: Bearer ${key}"`,
  javascript: (url: string, key: string) =>
    `const answer = await fetch('${url}', {\n  headers: { Authorization: 'Bearer ${key}' },\n});\nconst data = await answer.json();`,
  python: (url: string, key: string) =>
    `import requests\n\nanswer = requests.get(\n    '${url}',\n    headers={'Authorization': 'Bearer ${key}'},\n)\ndata = answer.json()`,
};
export type Snippet = keyof typeof SNIPPETS;
