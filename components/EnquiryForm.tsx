'use client';

import { useSearchParams } from 'next/navigation';
import { useRef, useState } from 'react';

type Opt = { slug: string; name: string };
type Status = 'idle' | 'sending' | 'sent' | 'error';

const ErrorIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true" style={{ flex: 'none', marginTop: 2 }}>
    <path d="M10 2 18.5 17h-17z" strokeLinejoin="round" />
    <path d="M10 8v4M10 14.5v.5" />
  </svg>
);

export default function EnquiryForm({ services, areas }: { services: Opt[]; areas: Opt[] }) {
  const params = useSearchParams();
  const preService = services.find((s) => s.slug === params.get('service'))?.name ?? '';
  const preArea = areas.find((a) => a.slug === params.get('area'))?.name ?? '';
  const [status, setStatus] = useState<Status>('idle');
  const [error, setError] = useState('');
  const formRef = useRef<HTMLFormElement>(null);
  const resultRef = useRef<HTMLDivElement>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus('sending');
    setError('');
    const data = Object.fromEntries(new FormData(e.currentTarget).entries());
    try {
      const res = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const json = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) throw new Error(json.error || 'The enquiry could not be sent.');
      setStatus('sent');
      setTimeout(() => resultRef.current?.focus(), 0);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'The enquiry could not be sent.');
      setStatus('error');
    }
  }

  if (status === 'sent') {
    return (
      <div ref={resultRef} tabIndex={-1} role="status" className="card" style={{ borderTop: '3px solid var(--color-steel)', padding: 'clamp(32px, 4vw, 56px)' }}>
        <h2 className="disp h-m">Thank you.</h2>
        <p style={{ marginTop: 16, fontSize: 19, maxWidth: '30em' }}>Your enquiry has been sent with the details you shared.</p>
        <button className="btn-line" type="button" style={{ marginTop: 32 }} onClick={() => setStatus('idle')}>
          Send another enquiry
        </button>
      </div>
    );
  }

  return (
    <form ref={formRef} className="form" aria-label="Project enquiry" onSubmit={onSubmit} noValidate>
      {status === 'error' && (
        <div className="form-error" role="alert">
          <ErrorIcon />
          <span>{error}</span>
        </div>
      )}
      <div className="field">
        <label htmlFor="f-name">Name</label>
        <input id="f-name" type="text" name="name" autoComplete="name" maxLength={120} />
      </div>
      <fieldset className="field">
        <legend>How should we reply?</legend>
        <div className="choices">
          <label className="choice">
            <input type="radio" name="method" value="phone" />
            Phone
          </label>
          <label className="choice">
            <input type="radio" name="method" value="email" />
            Email
          </label>
        </div>
      </fieldset>
      <div className="field">
        <label htmlFor="f-contact">Phone or email</label>
        <input id="f-contact" type="text" name="contact" autoComplete="email" maxLength={160} />
      </div>
      <div className="field">
        <label htmlFor="f-service">Service</label>
        <select id="f-service" name="service" defaultValue={preService}>
          <option value="">Choose a service</option>
          {services.map((s) => (
            <option key={s.slug} value={s.name}>
              {s.name}
            </option>
          ))}
          <option value="Not sure yet">Not sure yet</option>
        </select>
      </div>
      <div className="field">
        <label htmlFor="f-loc">Where in Dubai is the project?</label>
        <span id="f-loc-hint" className="hint">
          An area, community or street is enough.
        </span>
        <input id="f-loc" type="text" name="location" aria-describedby="f-loc-hint" defaultValue={preArea} list="area-options" maxLength={160} />
        <datalist id="area-options">
          {areas.map((a) => (
            <option key={a.slug} value={a.name} />
          ))}
        </datalist>
      </div>
      <div className="field">
        <label htmlFor="f-details">About the project</label>
        <span id="f-details-hint" className="hint">
          For example the type of property, the areas involved and any date you are working to.
        </span>
        <textarea id="f-details" name="details" aria-describedby="f-details-hint" maxLength={4000} />
      </div>
      {/* Spam trap: hidden from people, filled in by bots. */}
      <div className="hp" aria-hidden="true">
        <label htmlFor="f-company">Company</label>
        <input id="f-company" type="text" name="company" tabIndex={-1} autoComplete="off" />
      </div>
      <div>
        <button className="btn" type="submit" disabled={status === 'sending'}>
          {status === 'sending' ? 'Sending…' : 'Send enquiry'}
        </button>
      </div>
    </form>
  );
}
