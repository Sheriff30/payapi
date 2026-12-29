'use client';

import { useId } from 'react';
import { Check } from 'lucide-react';

import { askForHelp } from '@/actions/payapi';
import { cn } from '@/lib/cn';
import { useLanguage } from '@/lib/words-context';
import { ActionForm, SubmitButton, useFormState } from '@/ui';

import { pill } from './pill';

type LineProps = { name: string; label: string; type?: string; autoComplete?: string; isLong?: boolean };

/** A line to write on, with its name on it until there is something else. */
function Line({ name, label, type = 'text', autoComplete, isLong }: LineProps) {
  const id = useId();
  const { t } = useLanguage();
  const { errors, values } = useFormState();
  const error = errors?.[name];
  const shared = {
    name,
    autoComplete,
    defaultValue: values?.[name],
    placeholder: label,
    'aria-label': label,
    'aria-invalid': error ? true : undefined,
    'aria-describedby': error ? id : undefined,
    className: cn(
      'block w-full border-b border-line bg-transparent px-6 pb-4 text-[15px] leading-7 text-fg outline-none placeholder:text-fg-muted focus-visible:border-b-2 focus-visible:border-fg focus-visible:pb-3.75',
      error && 'border-danger placeholder:text-danger',
      isLong ? 'h-23.25 resize-none' : 'h-11.25',
    ),
  };
  return (
    <div>
      {isLong ? <textarea key={values?.[name]} {...shared} /> : <input key={values?.[name]} type={type} {...shared} />}
      {error && (
        <p id={id} className="px-6 pt-1.5 text-xs text-danger">
          {t(error)}
        </p>
      )}
    </div>
  );
}

export function HelpForm() {
  const { t } = useLanguage();
  return (
    <ActionForm action={askForHelp} isDoneInside className="flex w-full max-w-111.25 flex-col gap-6">
      <Line name="name" label={t('contact.name')} autoComplete="name" />
      <Line name="email" type="email" label={t('contact.email')} autoComplete="email" />
      <Line name="company" label={t('contact.company')} autoComplete="organization" />
      <Line name="title" label={t('contact.title')} autoComplete="organization-title" />
      <Line name="message" label={t('contact.message')} isLong />
      <label className="flex cursor-pointer items-center gap-6 text-[15px] leading-7 text-fg">
        <span className="relative flex size-6 shrink-0">
          <input
            type="checkbox"
            name="news"
            className="peer size-6 cursor-pointer appearance-none bg-line/50 focus-ring checked:bg-accent hover:bg-line"
          />
          <Check
            aria-hidden="true"
            strokeWidth={3}
            className="pointer-events-none absolute inset-0 m-auto size-4 text-accent-fg opacity-0 peer-checked:opacity-100"
          />
        </span>
        {t('contact.news')}
      </label>
      <SubmitButton className={cn(pill({ look: 'line' }), 'w-38 self-start')}>{t('contact.send')}</SubmitButton>
    </ActionForm>
  );
}
