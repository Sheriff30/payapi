import { type NextRequest, NextResponse } from 'next/server';

import { isProduct, PLANS } from '@/lib/plans';
import { answerOf } from '@/lib/sandbox';
import { callApi } from '@/server/api';

const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'Authorization',
  'Cache-Control': 'no-store',
};

const MESSAGES = {
  401: ['invalid_key', 'Send a key that works: Authorization: Bearer test_…'],
  403: ['not_in_plan', 'This product is not in your plan.'],
  404: ['no_such_product', 'There is no product with that name.'],
  429: ['limit_reached', 'The free plan has 100 requests a month, and these were them.'],
  500: ['try_again', 'That is on our side. Try again in a moment.'],
} as const;
type Refusal = keyof typeof MESSAGES;

const refuse = (status: Refusal, headers: Record<string, string> = {}) => {
  const [code, message] = MESSAGES[status];
  return NextResponse.json({ error: { code, message } }, { status, headers: { ...CORS, ...headers } });
};

export const OPTIONS = () => new NextResponse(null, { status: 204, headers: CORS });

export const GET = async (request: NextRequest, { params }: { params: Promise<{ product: string }> }) => {
  const { product } = await params;
  if (!isProduct(product)) return refuse(404);
  const [, key] = /^Bearer (\S{10,100})$/.exec(request.headers.get('authorization') ?? '') ?? [];
  if (!key) return refuse(401);
  const call = await callApi(key, product);
  if (!call) return refuse(500);
  if (call.status === 401) return refuse(401);

  const limit = call.plan ? PLANS[call.plan].limit : null;
  const headers: Record<string, string> = limit
    ? { 'X-Limit': String(limit), 'X-Left': String(Math.max(0, limit - call.used)) }
    : {};
  if (call.status === 403 || call.status === 429) return refuse(call.status, headers);
  return NextResponse.json(answerOf(product), { headers: { ...CORS, ...headers } });
};
