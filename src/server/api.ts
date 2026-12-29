import 'server-only';

import { cache } from 'react';
import { z } from 'zod';

import { isPlan, type Plan, type Product } from '@/lib/plans';

import { supabase } from './supabase';
import { getUser } from './user';

const answer = z.object({ status: z.number(), plan: z.string().optional(), used: z.number().default(0) });

/** Whether a key may have a product, noted down; null when the database didn't answer. */
export const callApi = async (key: string, product: Product) => {
  const { data, error } = await (await supabase()).rpc('call_api', { p_key: key, p_product: product });
  if (error) return null;
  const { status, plan, used } = answer.parse(data);
  return { status, used, plan: isPlan(plan) ? plan : null };
};

/** The plan of whoever this is, or null for somebody who hasn't started. */
export const getPlan = cache(async (): Promise<Plan | null> => {
  if (!(await getUser())) return null;
  const { data, error } = await (await supabase()).from('accounts').select('plan').maybeSingle();
  if (error) throw error;
  return isPlan(data?.plan) ? data.plan : null;
});

export const getDashboard = async () => {
  const client = await supabase();
  const [keys, calls, usage, used] = await Promise.all([
    client
      .from('keys')
      .select('id, name, hint, created_at, used_at')
      .is('revoked_at', null)
      .order('created_at', { ascending: false }),
    client.from('calls').select('id, product, status, at, keys(name)').order('at', { ascending: false }).limit(12),
    client.rpc('usage'),
    client.rpc('used_this_month'),
  ]);
  const failed = keys.error ?? calls.error ?? usage.error ?? used.error;
  if (failed) throw failed;
  return { keys: keys.data ?? [], calls: calls.data ?? [], usage: usage.data ?? [], used: used.data ?? 0 };
};
export type Dashboard = Awaited<ReturnType<typeof getDashboard>>;
