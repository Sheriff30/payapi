import { NextRequest } from 'next/server';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { callApi } from '@/server/api';

import { GET } from './route';

vi.mock('@/server/api', () => ({ callApi: vi.fn() }));

const ask = (product: string, key?: string) =>
  GET(new NextRequest(`https://x.test/api/v1/${product}`, { headers: key ? { authorization: `Bearer ${key}` } : {} }), {
    params: Promise.resolve({ product }),
  });

describe('the API', () => {
  beforeEach(() => vi.mocked(callApi).mockReset());

  it('answers a good key, and says how many requests are left', async () => {
    vi.mocked(callApi).mockResolvedValue({ status: 200, plan: 'free', used: 40 });
    const reply = await ask('auth', 'test_0123456789');
    expect(reply.status).toBe(200);
    expect(reply.headers.get('X-Left')).toBe('60');
    expect(await reply.json()).toHaveProperty('routing');
  });

  it('asks for a key before asking the database', async () => {
    expect((await ask('auth')).status).toBe(401);
    expect(callApi).not.toHaveBeenCalled();
  });

  it('gives nothing away when it refuses', async () => {
    vi.mocked(callApi).mockResolvedValue({ status: 429, plan: 'free', used: 100 });
    const reply = await ask('transactions', 'test_0123456789');
    expect(reply.status).toBe(429);
    expect(await reply.json()).toEqual({ error: { code: 'limit_reached', message: expect.any(String) } });
  });

  it('has no other products', async () => {
    expect((await ask('secrets', 'test_0123456789')).status).toBe(404);
  });
});
