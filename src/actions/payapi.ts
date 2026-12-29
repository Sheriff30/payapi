'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { z } from 'zod';

import { type FormAction, type FormState, readForm, typedIn } from '@/lib/form';
import { DEFAULT_LANG, isLang, to } from '@/lib/lang';
import { isPlan } from '@/lib/plans';
import { supabase } from '@/server/supabase';
import { ensureUser } from '@/server/user';

const text = (longest: number) => z.string().trim().min(1, 'errors.required').max(longest, 'errors.long');
const email = text(120).pipe(z.email('errors.email'));
const langOf = (form: FormData) => {
  const lang = form.get('lang');
  return typeof lang === 'string' && isLang(lang) ? lang : DEFAULT_LANG;
};

export const requestDemo: FormAction = async (_state, form) => {
  const { data, failed } = readForm(z.object({ email }), form);
  if (failed) return failed;
  const { error } = await (await supabase()).rpc('request_demo', { p_email: data.email });
  return error ? { problem: 'errors.connection', values: typedIn(form) } : { done: 'demo.done' };
};

export const askForHelp: FormAction = async (_state, form) => {
  const optional = z.string().trim().max(80, 'errors.long');
  const schema = z.object({
    name: text(80),
    email,
    company: optional,
    title: optional,
    message: text(2000),
    news: z.literal('on').optional(),
  });
  const { data, failed } = readForm(schema, form);
  if (failed) return failed;
  const { error } = await (
    await supabase()
  ).rpc('ask_for_help', {
    p_name: data.name,
    p_email: data.email,
    p_company: data.company,
    p_title: data.title,
    p_message: data.message,
    p_news: !!data.news,
  });
  if (error)
    return { problem: error.code === 'P0001' ? 'errors.tooManyRequests' : 'errors.connection', values: typedIn(form) };
  return { done: 'contact.done' };
};

/** Starts on a plan, or moves to another. Nothing is paid: it is a sandbox. */
export const choosePlan = async (form: FormData) => {
  const plan = form.get('plan');
  if (!isPlan(plan)) return;
  await ensureUser();
  const { error } = await (await supabase()).rpc('choose_plan', { p_plan: plan });
  if (error) throw error;
  redirect(to(langOf(form), '/dashboard'));
};

export type NewKey = FormState & { key?: string };
export const createKey = async (_state: NewKey, form: FormData): Promise<NewKey> => {
  const { data, failed } = readForm(z.object({ name: text(40) }), form);
  if (failed) return failed;
  await ensureUser();
  const { data: key, error } = await (await supabase()).rpc('create_key', { p_name: data.name });
  if (error)
    return { problem: error.code === 'P0001' ? 'errors.tooManyKeys' : 'errors.connection', values: typedIn(form) };
  revalidatePath('/[lang]/dashboard', 'page');
  return { key };
};

export const revokeKey: FormAction = async (_state, form) => {
  const { data, failed } = readForm(z.object({ id: z.uuid() }), form);
  if (failed) return failed;
  const { error } = await (await supabase()).rpc('revoke_key', { p_id: data.id });
  if (error) return { problem: 'errors.connection' };
  revalidatePath('/[lang]/dashboard', 'page');
  return { done: 'keys.revoked' };
};
