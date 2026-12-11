import { useEffect, useRef, useState } from 'react';

const errorMessage = 'Your message could not be sent. Please try again in a moment.';

export function ContactForm() {
  const send = useRef(null);
  const submitting = useRef(false);
  const [ready, setReady] = useState(false);
  const [status, setStatus] = useState({ state: '', text: '' });
  const busy = status.state === 'pending';

  useEffect(() => {
    let active = true;
    import('./runtime/contact-form.js').then(({ sendMessage }) => {
      if (!active) return;
      send.current = sendMessage;
      setReady(true);
    }).catch(error => {
      console.error('Could not load the contact form.', error);
      if (active) setStatus({ state: 'error', text: 'The contact form is unavailable. Please try again or reach out on LinkedIn below.' });
    });
    return () => { active = false; };
  }, []);

  async function submit(event) {
    event.preventDefault();
    if (!send.current || submitting.current) return;
    const form = event.currentTarget;
    const name = form.elements.namedItem('name');
    const email = form.elements.namedItem('email');
    const message = form.elements.namedItem('message');
    setStatus({ state: '', text: '' });
    name.setCustomValidity(name.value.trim() ? '' : 'Please enter your name.');
    message.setCustomValidity(message.value.trim().length >= 10 ? '' : 'Please enter at least 10 characters.');
    if (!form.reportValidity()) return;

    submitting.current = true;
    setStatus({ state: 'pending', text: 'Sending your message…' });
    try {
      await send.current({ name: name.value.trim(), email: email.value.trim(), message: message.value.trim() });
      form.reset();
      setStatus({ state: 'success', text: 'Your message has been sent. Thank you for reaching out.' });
    } catch (error) {
      console.error('Could not send the contact message.', error);
      setStatus({ state: 'error', text: errorMessage });
    } finally {
      submitting.current = false;
    }
  }

  function clearValidity(event) {
    event.currentTarget.setCustomValidity('');
  }

  return (
    <form className="contact-form" id="contact-form" method="post" onSubmit={submit}>
      <div className="contact-field">
        <label htmlFor="contact-name">Your name</label>
        <input id="contact-name" name="name" type="text" autoComplete="name" maxLength={100} required readOnly={busy} onInput={clearValidity} />
      </div>
      <div className="contact-field">
        <label htmlFor="contact-email">Email address</label>
        <input id="contact-email" name="email" type="email" autoComplete="email" maxLength={254} required readOnly={busy} />
      </div>
      <div className="contact-field">
        <label htmlFor="contact-message">How can I help?</label>
        <textarea id="contact-message" name="message" rows={5} minLength={10} maxLength={5000} required readOnly={busy} onInput={clearValidity} />
      </div>
      <button className="button button-dark" type="submit" disabled={!ready || busy}>Send message</button>
      <p className="contact-status" id="contact-status" role="status" aria-live="polite" data-state={status.state || undefined}>{status.text}</p>
    </form>
  );
}
