import { useState, type FormEvent } from 'react';
import { isValidRegistration } from '../lib/registration';

export default function RegistrationForm() {
  const [status, setStatus] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [registered, setRegistered] = useState(false);
  const [submissionId, setSubmissionId] = useState(() => crypto.randomUUID());

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting || registered) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const read = (field: string) => String(data.get(field) ?? '').trim();
    const name = read('name');
    const phone = read('phone');
    const location = read('location');
    if (!isValidRegistration({ name, phone, location })) {
      setStatus('Please complete all fields and enter a valid phone number with 9–15 digits.');
      return;
    }
    setSubmitting(true);
    setStatus('Saving your registration…');
    try {
      const response = await fetch('/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, phone, location, submissionId }),
        signal: AbortSignal.timeout(30000),
      });
      const result = await response.json() as { ok?: boolean; error?: string };
      if (!response.ok || result.ok !== true) {
        throw new Error(result.error || 'We could not confirm your registration. Please try again.');
      }
      setRegistered(true);
      form.reset();
      setStatus('You’re registered! Your place for the full program has been recorded.');
    } catch (error) {
      setStatus(error instanceof Error && error.name === 'Error'
        ? error.message : 'We could not confirm your registration. Please try again.');
    } finally {
      setSubmitting(false);
    }
  }

  return <form id="registration" onSubmit={handleSubmit}>
    <h2>Register for the program</h2>
    <p className="note">Training is free and covers all the skills listed. Register once for the full program.</p>
    <fieldset disabled={submitting || registered}>
    <label htmlFor="name">Full name</label>
    <input id="name" name="name" autoComplete="name" maxLength={100} required />
    <label htmlFor="phone">Phone number</label>
    <input id="phone" name="phone" type="tel" autoComplete="tel" minLength={9} maxLength={25} required />
    <label htmlFor="location">Town / area</label>
    <input id="location" name="location" autoComplete="address-level2" maxLength={100} required />
    <button type="submit">{submitting ? 'Registering…' : registered ? 'Registered' : 'Register for the program'}</button>
    </fieldset>
    <p className="note">Your name, phone number and town/area will be saved privately for the organizer to manage registrations and contact you about the program.</p>
    <p role="status" aria-live="polite" className="note">{status}</p>
    {registered && <button type="button" onClick={() => {
      setRegistered(false);
      setStatus('');
      setSubmissionId(crypto.randomUUID());
    }}>Register another person</button>}
  </form>;
}
