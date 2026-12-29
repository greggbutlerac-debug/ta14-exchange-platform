import assert from 'node:assert/strict';
import { describe, it } from 'vitest';
import { INQUIRY_EMAIL, INQUIRY_SERVICES, inquiryHref, inquiryMessage, validateInquiry } from '../../apps/web/app/professional-services/inquiry-model';
import { inquiryEnabled, submitProfessionalInquiry } from '../../apps/web/app/professional-services/inquiry-delivery';

const origin = 'https://example.test';
const config = { enabled: true, apiKey: 'synthetic-key', from: 'TA-14 <sender@example.test>' };
const valid = {
  requestId: 'd9cbfd94-e635-4008-8fdc-950381e4c27a',
  service: 'showrooms', name: 'Synthetic Test', organization: 'Example',
  email: 'example@example.test', jurisdiction: 'Florida', date: '2027-01-05',
  description: 'Synthetic inquiry — no real engagement.', evidence: '', website: '',
};
const request = (body: unknown = valid, headers: Record<string, string> = {}) => new Request(origin + '/api/professional-services/inquiry', {
  method: 'POST', headers: { origin, 'content-type': 'application/json', ...headers }, body: typeof body === 'string' ? body : JSON.stringify(body),
});
const never: typeof fetch = async () => { assert.fail('Provider must not be called'); };
const accepted: typeof fetch = async () => Response.json({ id: 'provider-reference' });
describe('professional services inquiry candidate', () => {
  it('preserves all seven selection options, including six engagement pathways', () => {
    assert.equal(INQUIRY_SERVICES.length, 7);
    for (const service of INQUIRY_SERVICES) {
      assert.equal(inquiryHref(service.id), '?service=' + service.id + '#inquiry');
      const validated = validateInquiry({ ...valid, service: service.id });
      assert.ok(validated);
      assert.ok(inquiryMessage(validated).subject.includes(service.name));
    }
  });
  it('requires explicit activation and both server-only configuration values', () => {
    assert.equal(inquiryEnabled(config), true);
    assert.equal(inquiryEnabled({ ...config, enabled: false }), false);
    assert.equal(inquiryEnabled({ ...config, apiKey: '' }), false);
    assert.equal(inquiryEnabled({ ...config, from: '' }), false);
  });
  it('rejects invalid service, empty fields, header injection and honeypot', () => {
    for (const input of [
      { service: 'unknown' }, { name: ' ' }, { description: '' },
      { email: 'a@example.test\r\nBcc:x@example.test' }, { email: 'a,other@example.test' }, { website: 'spam' },
      { description: 'x'.repeat(1201) }, { date: '2027-02-30' }, { evidence: 10 },
    ]) assert.equal(validateInquiry({ ...valid, ...input }), null);
  });
  it('preserves optional fields and trims safe text', () => {
    const inquiry = validateInquiry({ ...valid, organization: '', date: '', description: '  Need a review.  ' });
    assert.ok(inquiry);
    assert.equal(inquiry.description, 'Need a review.');
    assert.ok(inquiryMessage(inquiry).body.includes('Organization: Not provided'));
  });
  it('fails closed when disabled or missing credentials', async () => {
    for (const c of [{ ...config, enabled: false }, { ...config, apiKey: '' }, { ...config, from: '' }]) {
      const result = await submitProfessionalInquiry(request(), c, never);
      assert.equal(result.status, 503);
      assert.equal((await result.json()).accepted, false);
    }
  });
  it('blocks missing or foreign browser origins', async () => {
    for (const foreign of ['', 'https://evil.example']) {
      assert.equal((await submitProfessionalInquiry(request(valid, { origin: foreign }), config, never)).status, 403);
    }
  });
  it('rejects non-JSON media types and malformed or oversized bodies', async () => {
    assert.equal((await submitProfessionalInquiry(request(valid, { 'content-type': 'text/plain' }), config, never)).status, 415);
    assert.equal((await submitProfessionalInquiry(request('{'), config, never)).status, 400);
    assert.equal((await submitProfessionalInquiry(request(valid, { 'content-length': '16385' }), config, never)).status, 413);
    assert.equal((await submitProfessionalInquiry(request('x'.repeat(16385)), config, never)).status, 400);
  });
  it('rejects invalid payloads and missing or invalid retry identifiers before sending', async () => {
    for (const input of [{ ...valid, service: 'unknown' }, { ...valid, requestId: '' }, { ...valid, requestId: undefined }, null, []])
      assert.equal((await submitProfessionalInquiry(request(input), config, never)).status, 400);
  });
  it('sends solely to the institutional mailbox and reports provider acceptance, not receipt', async () => {
    const check: typeof fetch = async (url, init) => {
      assert.equal(url, 'https://api.resend.com/emails');
      const body = JSON.parse(String(init?.body));
      assert.deepEqual(body.to, [INQUIRY_EMAIL]);
      assert.equal(body.reply_to, valid.email);
      assert.equal(body.from, config.from);
      assert.ok(body.text.includes(valid.description));
      assert.equal(body.html, undefined);
      assert.ok(new Headers(init?.headers).get('Idempotency-Key')?.startsWith('professional-inquiry/'));
      return Response.json({ id: 'provider-reference' });
    };
    const response = await submitProfessionalInquiry(request({ ...valid, to: ['evil@example.test'] }), config, check);
    assert.equal(response.status, 202);
    assert.equal(response.headers.get('cache-control'), 'no-store');
    assert.deepEqual(await response.json(), { accepted: true, reference: 'provider-reference' });
  });
  it('rejects a provider success response lacking a valid reference', async () => {
    const result = await submitProfessionalInquiry(request(), config, async () => Response.json({}));
    assert.equal(result.status, 502);
    assert.equal((await result.json()).accepted, false);
  });
  it('reports provider rejection and network failure without revealing provider content', async () => {
    const rejecting: typeof fetch = async () => Response.json({ message: 'secret provider error' }, { status: 429 });
    const failing: typeof fetch = async () => { throw new Error('secret network error'); };
    for (const send of [rejecting, failing]) {
      const result = await submitProfessionalInquiry(request(), config, send);
      assert.equal(result.status, 502);
      assert.deepEqual(await result.json(), { accepted: false, error: 'Direct delivery could not be confirmed.' });
    }
  });
  it('reuses a provider idempotency key on a same-payload same-attempt retry', async () => {
    const keys: string[] = [];
    const capture: typeof fetch = async (_url, init) => {
      keys.push(new Headers(init?.headers).get('Idempotency-Key') ?? '');
      return accepted(_url, init);
    };
    await submitProfessionalInquiry(request(), config, capture);
    await submitProfessionalInquiry(request(), config, capture);
    await submitProfessionalInquiry(request({ ...valid, description: 'Changed details' }), config, capture);
    assert.equal(keys[0], keys[1]);
    assert.notEqual(keys[0], keys[2]);
  });
});
