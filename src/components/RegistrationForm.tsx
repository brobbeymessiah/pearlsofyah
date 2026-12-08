import { useState, type FormEvent } from 'react';
import { buildWhatsAppUrl } from '../lib/registration';

export default function RegistrationForm() {
  const [status, setStatus] = useState('');

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const read = (field: string) => String(data.get(field) ?? '').trim();
    const name = read('name');
    const phone = read('phone');
    const location = read('location');
    if (!name || !phone || !location) {
      setStatus('Please complete all fields.');
      return;
    }
    setStatus('Opening WhatsApp. Remember to tap Send to submit your registration.');
    window.location.href = buildWhatsAppUrl({ name, phone, location });
  }

  return <form id="registration" onSubmit={handleSubmit}>
    <h2>Register for the program</h2>
    <p className="note">Training is free and covers all the skills listed. Register once for the full program.</p>
    <label htmlFor="name">Full name</label>
    <input id="name" name="name" autoComplete="name" maxLength={100} required />
    <label htmlFor="phone">Phone / WhatsApp number</label>
    <input id="phone" name="phone" type="tel" autoComplete="tel" minLength={9} maxLength={25} required />
    <label htmlFor="location">Town / area</label>
    <input id="location" name="location" autoComplete="address-level2" maxLength={100} required />
    <button type="submit">Continue to WhatsApp</button>
    <p className="note">WhatsApp will open with your registration details. Tap Send there to submit them to the organizer. This page does not save your information. Your details will be shared with the organizer when you send the message.</p>
    <p role="status" className="note">{status}</p>
  </form>;
}
