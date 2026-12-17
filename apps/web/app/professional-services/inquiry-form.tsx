'use client';

import { useState, type FormEvent } from 'react';
import styles from './showroom.module.css';

const services = ['Custom technical showroom', 'AI Execution Authority Review', 'Building Automation Governance Review', 'Environmental integrity examination', 'Private Institutional Teaching Room', 'Technical integration', 'Other / not sure'];

export function InquiryForm() {
  const [opened, setOpened] = useState(false);
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const service = String(form.get('service') || '');
    const body = ['Written paid scope inquiry', 'Service: ' + service, 'Name: ' + form.get('name'), 'Organization: ' + form.get('organization'), 'Reply email: ' + form.get('email'), 'Jurisdiction: ' + form.get('jurisdiction'), 'Desired delivery date: ' + form.get('date'), 'Description: ' + form.get('description'), 'Available non-sensitive evidence: ' + form.get('evidence')].join('\n\n');
    const gtag = (window as Window & { gtag?: (...args: unknown[]) => void }).gtag;
    if (typeof gtag === 'function') gtag('event', 'professional_scope_email_click', { service_name: service, inquiry_channel: 'mailto' });
    setOpened(true);
    window.location.href = 'mailto:ta14admissibleexecution@gmail.com?subject=' + encodeURIComponent('Written paid scope request — ' + service) + '&body=' + encodeURIComponent(body);
  }
  return <form className={styles.form} onSubmit={submit}>
    <h3>Request a written paid scope</h3>
    <p>Complete the fields to prepare an email in your email application. No payment is collected here.</p>
    <label>Engagement pathway<select name="service" required defaultValue=""><option value="" disabled>Select an engagement</option>{services.map(service => <option key={service}>{service}</option>)}</select></label>
    <label>Name<input name="name" autoComplete="name" required maxLength={120} /></label>
    <label>Organization<input name="organization" autoComplete="organization" maxLength={160} /></label>
    <label>Reply email<input name="email" type="email" autoComplete="email" required maxLength={200} /></label>
    <label>Relevant jurisdiction<input name="jurisdiction" maxLength={160} /></label>
    <label>Desired delivery date<input name="date" type="date" /></label>
    <label>What would you like us to examine or build?<textarea name="description" required rows={4} maxLength={1200} /></label>
    <label>Available non-sensitive evidence or material<textarea name="evidence" rows={2} maxLength={500} /></label>
    <p className={styles.formNote}>Do not submit sensitive or confidential material until handling arrangements are agreed.</p>
    <button type="submit" className={styles.primary}>Prepare inquiry email</button>
    {opened && <p role="status">Your email application should open with the prepared inquiry. Review it and send it yourself. If it does not open, email the address below directly.</p>}
    <a href="mailto:ta14admissibleexecution@gmail.com">ta14admissibleexecution@gmail.com</a>
  </form>;
}
