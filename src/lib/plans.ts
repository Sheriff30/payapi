export const PRODUCTS = ['transactions', 'auth', 'identity', 'investments', 'assets', 'liabilities', 'income'] as const;
export type Product = (typeof PRODUCTS)[number];
export const isProduct = (value: string): value is Product => PRODUCTS.includes(value as Product);

/** Each plan has the first few products. The database holds the same line: payapi.products_of(). */
export const PLANS = {
  free: { price: 0, products: 3, limit: 100 },
  basic: { price: 24_900, products: 5, limit: null },
  premium: { price: 49_900, products: 7, limit: null },
} as const;
export type Plan = keyof typeof PLANS;
export const PLAN_NAMES = Object.keys(PLANS) as Plan[];
export const isPlan = (value: unknown): value is Plan => typeof value === 'string' && value in PLANS;

export const has = (plan: Plan, product: Product) => PRODUCTS.indexOf(product) < PLANS[plan].products;
