import { useId, useState } from 'react';
import { BRAND, CONTACT, WAITLIST_FORM as T } from '../content.js';

const ENDPOINT = import.meta.env.VITE_WAITLIST_ENDPOINT || '';

// Builds a filled-in e-mail when no form service is connected yet.
function mailtoFor(data) {
  const body = Object.entries(T.fields)
    .map(([key, label]) => `${label}: ${data.get(key) || ''}`)
    .join('\n');
  const subject = `Wachtlijst ${BRAND}: ${data.get('studio') || ''}`;
  return `mailto:${CONTACT.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

// The waiting list. `full` adds the name and town fields; the hero keeps two.
export default function WaitlistForm({ full = false, source }) {
  const uid = useId();
  const [state, setState] = useState({ status: 'idle', message: '', invalid: {} });
  const id = (k) => `${uid}-${k}`;

  async function onSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const invalid = {};
    for (const key of ['studio', 'email']) {
      if (!form.elements[key].checkValidity()) invalid[key] = true;
    }
    if (Object.keys(invalid).length) {
      setState({ status: 'error', message: invalid.studio ? T.errors.studio : T.errors.email, invalid });
      form.elements[invalid.studio ? 'studio' : 'email'].focus();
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
    <div className="field">
      <label htmlFor={id(key)}>{T.fields[key]}</label>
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
    <form className={`waitlist${full ? ' waitlist--full' : ''}`} onSubmit={onSubmit} noValidate>
      <input type="hidden" name="bron" value={source} />
      <div className="waitlist-fields">
        {full && field('name', 'text', { autoComplete: 'name' })}
        {field('studio', 'text', { autoComplete: 'organization', required: true })}
        {full && field('city', 'text', { autoComplete: 'address-level2' })}
        {field('email', 'email', { autoComplete: 'email', required: true })}
      </div>
      <button className="btn btn--primary" type="submit" disabled={busy} aria-busy={busy ? 'true' : undefined}>
        {busy ? T.busy : T.action}
      </button>
      <p className={`waitlist-help is-${state.status}`} id={id('help')} aria-live="polite">
        {state.message || T.note}
      </p>
    </form>
  );
}
