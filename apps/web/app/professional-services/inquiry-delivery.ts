import { createHash } from 'node:crypto';
import { INQUIRY_EMAIL, inquiryMessage, validateInquiry } from './inquiry-model';

type DeliveryConfig = { enabled: boolean; apiKey: string; from: string };
export function inquiryConfig(): DeliveryConfig {
  return {
    enabled: process.env.TA14_PROFESSIONAL_INQUIRY_ENABLED === 'true',
    apiKey: process.env.RESEND_API_KEY?.trim() ?? '',
    from: process.env.TA14_CONTACT_FROM?.trim() ?? '',
  };
}
export const inquiryEnabled = (config: DeliveryConfig) => !!(config.enabled && config.apiKey && config.from);
const MAX_BYTES = 16384;
const json = (body: object, status: number) => Response.json(body, { status, headers: { 'Cache-Control': 'no-store' } });
const fail = (error: string, status: number) => json({ accepted: false, error }, status);

async function readBoundedJson(request: Request): Promise<unknown> {
  const reader = request.body?.getReader();
  if (!reader) throw new Error('empty');
  let bytes = 0;
  const decoder = new TextDecoder('utf-8', { fatal: true });
  let text = '';
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      bytes += value.byteLength;
      if (bytes > MAX_BYTES) { await reader.cancel(); throw new Error('too large'); }
      text += decoder.decode(value, { stream: true });
    }
    return JSON.parse(text + decoder.decode());
  } finally { reader.releaseLock(); }
}

/** Accepts an email for provider delivery, never asserts mailbox receipt. */
export async function submitProfessionalInquiry(
  request: Request,
  config: DeliveryConfig,
  send: typeof fetch = fetch,
): Promise<Response> {
  if (request.headers.get('origin') !== new URL(request.url).origin)
    return fail('Cross-origin submission is not allowed.', 403);
  if (request.headers.get('content-type')?.split(';')[0].trim().toLowerCase() !== 'application/json')
    return fail('Expected application/json.', 415);
  if (!inquiryEnabled(config)) return fail('Direct inquiry delivery is unavailable.', 503);
  const length = request.headers.get('content-length');
  if (length && (!/^\d+$/.test(length) || Number(length) > MAX_BYTES))
    return fail('Inquiry is too large.', 413);
  let raw: unknown;
  try { raw = await readBoundedJson(request); }
  catch { return fail('Invalid or oversized inquiry.', 400); }
  const inquiry = validateInquiry(raw);
  const requestId = (raw as Record<string, unknown> | null)?.requestId;
  if (!inquiry || typeof requestId !== 'string' || !/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(requestId))
    return fail('Check the inquiry fields and try again.', 400);
  const message = inquiryMessage(inquiry);
  const key = 'professional-inquiry/' + createHash('sha256').update(JSON.stringify([requestId, inquiry])).digest('hex');
  try {
    const response = await send('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: 'Bearer ' + config.apiKey, 'Content-Type': 'application/json', 'Idempotency-Key': key },
      body: JSON.stringify({ from: config.from, to: [INQUIRY_EMAIL], reply_to: inquiry.email, subject: message.subject, text: message.body }),
      signal: AbortSignal.timeout(8000),
      cache: 'no-store',
    });
    if (!response.ok) return fail('Direct delivery could not be confirmed.', 502);
    const payload: unknown = await response.json();
    const id = payload && typeof payload === 'object' ? (payload as Record<string, unknown>).id : null;
    if (typeof id !== 'string' || !id.trim()) return fail('Direct delivery could not be confirmed.', 502);
    return json({ accepted: true, reference: id }, 202);
  } catch {
    // Never log inquiry content, provider errors, or credentials.
    return fail('Direct delivery could not be confirmed.', 502);
  }
}
