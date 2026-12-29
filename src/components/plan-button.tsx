'use client';

import { choosePlan } from '@/actions/payapi';
import type { Plan } from '@/lib/plans';
import { useLanguage } from '@/lib/words-context';
import { SubmitButton } from '@/ui';

import { pill } from './pill';

/** Starts on a plan. No account is needed for it: a visitor becomes a guest. */
export function PlanButton({ plan, label, name }: { plan: Plan; label: string; name: string }) {
  const { lang } = useLanguage();
  return (
    <form action={choosePlan}>
      <input type="hidden" name="lang" value={lang} />
      <input type="hidden" name="plan" value={plan} />
      <SubmitButton aria-label={`${label}, ${name}`} className={pill({ look: 'line' })}>
        {label}
      </SubmitButton>
    </form>
  );
}
