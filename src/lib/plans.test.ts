import { readFileSync } from 'node:fs';

import { describe, expect, it } from 'vitest';

import { has, PLAN_NAMES, PLANS, PRODUCTS } from './plans';
import { answerOf, SNIPPETS } from './sandbox';

describe('the plans', () => {
  it('has the same products as the database', () => {
    const sql = readFileSync('supabase/migrations/20270101005000_payapi.sql', 'utf8');
    const lists = [...sql.matchAll(/(?:then|else) array\[([^\]]+)\]/g)].map(([, list = '']) =>
      list.split(', ').map((each) => each.replaceAll("'", '')),
    );
    expect(lists).toEqual(PLAN_NAMES.map((plan) => PRODUCTS.slice(0, PLANS[plan].products)));
  });

  it('keeps income for the premium plan', () => {
    expect(PLAN_NAMES.filter((plan) => has(plan, 'income'))).toEqual(['premium']);
  });
});

describe('the sandbox', () => {
  it.each(PRODUCTS)('answers for %s, the same every time', (product) => {
    expect(answerOf(product)).toBeTruthy();
    expect(answerOf(product)).toEqual(answerOf(product));
  });

  it('writes the key into every snippet', () => {
    for (const write of Object.values(SNIPPETS))
      expect(write('https://x.test/api/v1/auth', 'test_abc')).toContain('Bearer test_abc');
  });
});
