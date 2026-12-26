'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import { FIELD_LIMITS, INQUIRY_EMAIL, INQUIRY_SERVICES, inquiryMessage, isInquiryService, validateInquiry } from './inquiry-model';
import styles from './showroom.module.css';

type State = { kind: 'idle' | 'prepared' | 'failed' | 'invalid' } | { kind: 'accepted'; reference: string };

export function InquiryForm({ directEnabled }: { directEnabled: boolean }) {
  const [service, setService] = useState('');
  const [state, setState] = useState<State>({ kind: 'idle' });
  const [busy, setBusy] = useState(false);
  const pending = useRef(false);
  const requestId = useRef<string | null>(null);
  useEffect(() => {
    const selected = new URLSearchParams(window.location.search).get('service');
    if (isInquiryService(selected)) setService(selected);
  }, []);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending.current || state.kind === 'accepted') return;
    const raw = Object.fromEntries(new FormData(event.currentTarget));
    const inquiry = validateInquiry(raw);
    if (!inquiry) { setState({ kind: 'invalid' }); return; }
    const submitter = (event.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null;
    if (!directEnabled || submitter?.value === 'email') {
      const { subject, body } = inquiryMessage(inquiry);
      const gtag = (window as Window & { gtag?: (...args: unknown[]) => void }).gtag;
      if (typeof gtag === 'function') {
        try { gtag('event', 'professional_scope_email_click', { service_name: INQUIRY_SERVICES.find(item => item.id === inquiry.service)?.name, inquiry_channel: 'mailto' }); }
        catch { /* Analytics must not block the inquiry. */ }
      }
      setState({ kind: 'prepared' });
      window.location.href = 'mailto:' + INQUIRY_EMAIL + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
      return;
    }
    pending.current = true;
    setBusy(true);
    setState({ kind: 'idle' });
    try {
      requestId.current ??= crypto.randomUUID();
      const response = await fetch('/api/professional-services/inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...raw, requestId: requestId.current }),
        signal: AbortSignal.timeout(15000),
      });
      const payload = await response.json();
      if (response.status !== 202 || payload.accepted !== true || typeof payload.reference !== 'string' || !payload.reference) throw new Error('unconfirmed');
      setState({ kind: 'accepted', reference: payload.reference });
    } catch { setState({ kind: 'failed' }); }
    finally { pending.current = false; setBusy(false); }
  }

  return <form className={styles.form} onSubmit={submit}>
    <h3>Request a written paid scope</h3>
    <p>{directEnabled ? 'Submit an inquiry directly or prepare an email instead.' : 'Complete the fields to prepare an email in your email application.'} No payment is collected here.</p>
    <fieldset disabled={busy || state.kind === 'accepted'} className={styles.inquiryFields}>
      <label>Engagement pathway<select name="service" required value={service} onChange={event => setService(event.target.value)}><option value="" disabled>Select an engagement</option>{INQUIRY_SERVICES.map(item => <option key={item.id} value={item.id}>{item.name}</option>)}</select></label>
      <label>Name<input name="name" autoComplete="name" required maxLength={FIELD_LIMITS.name} /></label>
      <label>Organization<input name="organization" autoComplete="organization" maxLength={FIELD_LIMITS.organization} /></label>
      <label>Reply email<input name="email" type="email" autoComplete="email" required maxLength={FIELD_LIMITS.email} /></label>
      <label>Relevant jurisdiction<input name="jurisdiction" maxLength={FIELD_LIMITS.jurisdiction} /></label>
      <label>Desired delivery date<input name="date" type="date" /></label>
      <label>What would you like us to examine or build?<textarea name="description" required rows={4} maxLength={FIELD_LIMITS.description} /></label>
      <label>Available non-sensitive evidence or material<textarea name="evidence" rows={2} maxLength={FIELD_LIMITS.evidence} /></label>
      <div hidden><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
    </fieldset>
    <p className={styles.formNote}>We use these details to respond to your inquiry. Do not submit sensitive or confidential material until handling arrangements are agreed.</p>
    {state.kind !== 'accepted' && <>
      <button type="submit" className={styles.primary} disabled={busy} value={directEnabled ? 'direct' : 'email'}>{busy ? 'Submitting…' : directEnabled ? 'Submit professional inquiry' : 'Prepare inquiry email'}</button>
      {directEnabled && <button type="submit" className={styles.secondary} disabled={busy} value="email">Prepare email instead</button>}
    </>}
    <div role="status" aria-live="polite">
      {state.kind === 'accepted' && <p>Your inquiry was accepted for email delivery. Reference: {state.reference}. Mailbox receipt and agreement to any engagement are not yet confirmed.</p>}
      {state.kind === 'failed' && <p>Direct delivery could not be confirmed. Your entries are preserved. Retry the submission or prepare an email instead; if an earlier attempt succeeded, the fallback may duplicate it.</p>}
      {state.kind === 'prepared' && <p>Your email application should open with the prepared inquiry. Review it and send it yourself. No direct delivery has been confirmed.</p>}
      {state.kind === 'invalid' && <p>Please check the required fields and ensure they are within the stated limits.</p>}
    </div>
    <a href={'mailto:' + INQUIRY_EMAIL}>{INQUIRY_EMAIL}</a>
  </form>;
}
