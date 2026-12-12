import { useId, useState } from 'react';
import { BRAND, CONTACT, WAITLIST_FORM as T } from '../content.js';

// Sign-ups go to Formspree (the user's form "Wachtlijst StudioMat"); an env value overrides it.
const ENDPOINT = import.meta.env.VITE_WAITLIST_ENDPOINT || 'https://formspree.io/f/xdezeblj';

// Builds a filled-in e-mail when no form service is connected yet.
function mailtoFor(data) {
  const body = Object.entries(T.fields)
    .map(([key, label]) => `${label}: ${data.get(key) || ''}`)
    .join('\n');
  const subject = `Wachtlijst ${BRAND}: ${data.get('studio') || ''}`;
  return `mailto:${CONTACT.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

// The waiting list: studio name and e-mail (required), gsm number (optional).
export default function WaitlistForm({ source, note = T.note }) {
  const uid = useId();
  const [state, setState] = useState({ status: 'idle', message: '', invalid: {} });
  const id = (k) => `${uid}-${k}`;

  async function onSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const invalid = {};
    for (const key of ['studio', 'email', 'phone']) {
      if (!form.elements[key].checkValidity()) invalid[key] = true;
    }
    const first = ['studio', 'email', 'phone'].find((key) => invalid[key]);
    if (first) {
      setState({ status: 'error', message: T.errors[first], invalid });
      form.elements[first].focus();
      return;
    }

    const data = new FormData(form);
    if (!ENDPOINT) {
      window.location.href = mailtoFor(data);
      setState({ status: 'done', message: T.mail, invalid: {} });
      return;
    }

    setState({ status: 'busy', message: '', invalid: {} });
    try {
      const res = await fetch(ENDPOINT, { method: 'POST', body: data, headers: { Accept: 'application/json' } });
      if (!res.ok) throw new Error(String(res.status));
      setState({ status: 'done', message: `${T.sent}${data.get('email')}.`, invalid: {} });
      form.reset();
    } catch {
      setState({ status: 'error', message: T.failed, invalid: {} });
    }
  }

  const busy = state.status === 'busy';
  const field = (key, type, opts = {}) => (
    <div className={`field field--${key}`}>
      <label htmlFor={id(key)}>
        {T.fields[key]}
        {!opts.required && <span className="field-optional"> ({T.optional})</span>}
      </label>
      <input
        id={id(key)}
        name={key}
        type={type}
        aria-invalid={state.invalid[key] ? 'true' : undefined}
        aria-describedby={state.invalid[key] ? id('help') : undefined}
        {...opts}
      />
    </div>
  );

  return (
    <form className="waitlist" onSubmit={onSubmit} noValidate>
      <input type="hidden" name="bron" value={source} />
      <input type="hidden" name="_subject" value={`Wachtlijst ${BRAND}`} />
      <div className="waitlist-fields">
        {field('studio', 'text', { autoComplete: 'organization', required: true })}
        {field('email', 'email', { autoComplete: 'email', required: true })}
        {field('phone', 'tel', { autoComplete: 'tel', inputMode: 'tel', pattern: '\\+?[0-9 ]{9,}' })}
      </div>
      <button className="btn btn--primary" type="submit" disabled={busy} aria-busy={busy ? 'true' : undefined}>
        {busy ? T.busy : T.action}
      </button>
      <p className={`waitlist-help is-${state.status}`} id={id('help')} aria-live="polite">
        {state.message || note}
      </p>
    </form>
  );
}
