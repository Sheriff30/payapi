import { screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { askForHelp, requestDemo } from '@/actions/payapi';
import { renderWith } from '@/testing/render';

import { EmailForm } from './email-form';
import { HelpForm } from './help-form';

vi.mock('@/actions/payapi', () => ({ askForHelp: vi.fn(), requestDemo: vi.fn() }));

describe('the forms', () => {
  beforeEach(() => vi.clearAllMocks());

  it('says what is wrong with an address, and keeps it', async () => {
    vi.mocked(requestDemo).mockResolvedValue({ errors: { email: 'errors.email' }, values: { email: 'sam@' } });
    const { person } = renderWith(<EmailForm />);
    await person.type(screen.getByLabelText('Enter email address'), 'sam@');
    await person.click(screen.getByRole('button', { name: 'Schedule a Demo' }));
    expect(await screen.findByText('Please use a valid email address.')).toBeTruthy();
    expect(screen.getByLabelText<HTMLInputElement>('Enter email address').value).toBe('sam@');
  });

  it('points at the first empty line', async () => {
    vi.mocked(askForHelp).mockResolvedValue({
      errors: { message: 'errors.required' },
      values: { name: 'Sam', email: 'sam@example.com' },
    });
    const { person } = renderWith(<HelpForm />);
    await person.click(screen.getByRole('button', { name: 'Submit' }));
    expect(await screen.findByText('This field can’t be empty.')).toBeTruthy();
    expect(document.activeElement).toBe(screen.getByLabelText('Message'));
    expect(screen.getByLabelText<HTMLInputElement>('Name').value).toBe('Sam');
  });

  it('thanks whoever wrote', async () => {
    vi.mocked(askForHelp).mockResolvedValue({ done: 'contact.done' });
    const { person } = renderWith(<HelpForm />, 'ar');
    await person.click(screen.getByRole('button', { name: 'إرسال' }));
    expect(await screen.findByText(/وصلتنا/)).toBeTruthy();
  });
});
