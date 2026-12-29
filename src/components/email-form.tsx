'use client';

import { useId } from 'react';

import { requestDemo } from '@/actions/payapi';
import { cn } from '@/lib/cn';
import { useLanguage } from '@/lib/words-context';
import { ActionForm, SubmitButton, useFormState } from '@/ui';

import { pill } from './pill';

function EmailBox() {
  const id = useId();
  const { t } = useLanguage();
  const { errors, values } = useFormState();
  return (
    <>
      <div className="flex flex-col gap-4 md:relative">
        <input
          key={values?.email}
          type="email"
          name="email"
          autoComplete="email"
          defaultValue={values?.email}
          placeholder={t('demo.email')}
          aria-label={t('demo.email')}
          aria-invalid={errors?.email ? true : undefined}
          aria-describedby={errors?.email ? id : undefined}
          className="h-12 w-full rounded-full border border-transparent bg-surface px-7 text-[15px] font-bold text-fg shadow-float focus-ring placeholder:text-fg-muted aria-invalid:border-danger md:h-12.5 md:pe-46"
        />
        <SubmitButton className={cn(pill(), 'md:absolute md:end-0 md:top-0')}>{t('demo.go')}</SubmitButton>
      </div>
      {errors?.email && (
        <p id={id} className="ps-7 pt-3 text-start text-sm text-danger">
          {t(errors.email)}
        </p>
      )}
    </>
  );
}

/** An address, and someone calls back. */
export const EmailForm = ({ className }: { className?: string }) => (
  <ActionForm action={requestDemo} isDoneInside className={cn('w-full max-w-111.25', className)}>
    <EmailBox />
  </ActionForm>
);
