import { beforeEach, describe, expect, it, vi } from 'vitest';
import { NextRequest } from 'next/server';

const mocks = vi.hoisted(() => ({
  getUser: vi.fn(),
  createAdminClient: vi.fn(),
  insertedRows: [] as Record<string, unknown>[],
}));

vi.mock('next/headers', () => ({
  cookies: async () => ({ getAll: () => [], set: () => {} }),
}));

vi.mock('@supabase/ssr', () => ({
  createServerClient: () => ({ auth: { getUser: mocks.getUser } }),
}));

vi.mock('@supabase/supabase-js', () => ({
  createClient: mocks.createAdminClient,
}));

import { POST } from '../apps/web/app/api/ai-governance/reviews/messages/route';

function request(body: Record<string, unknown>, origin = 'https://www.ta14exchange.com') {
  return new NextRequest('https://www.ta14exchange.com/api/ai-governance/reviews/messages', {
    method: 'POST',
    headers: { 'content-type': 'application/json', origin },
    body: JSON.stringify(body),
  });
}

const validSubmission = {
  submitterName: 'Case Reviewer',
  submitterEmail: 'reviewer@example.org',
  category: 'EVIDENCE_CHALLENGE',
  subject: 'Evidence challenge to an established record',
  messageBody: 'This is a documented challenge to a specific assertion.',
  registryIdentifier: 'TA-14-AIGR-000030',
  visibility: 'PUBLIC',
  publicationPermission: 'PUBLICATION_ALLOWED',
};

describe('public governed-message intake security', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mocks.insertedRows.length = 0;
    process.env.NEXT_PUBLIC_SUPABASE_URL = 'https://example.supabase.co';
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY = 'public-test-key';
    process.env.SUPABASE_SERVICE_ROLE_KEY = 'server-only-test-key';
    mocks.getUser.mockResolvedValue({
      data: { user: null },
      error: { code: 'auth_session_missing' },
    });
    mocks.createAdminClient.mockReturnValue({
      from: () => ({
        select: () => ({
          gte: () => ({
            contains: async () => ({ count: 0, error: null }),
          }),
        }),
        insert: (row: Record<string, unknown>) => {
          mocks.insertedRows.push(row);
          return {
            select: () => ({
              single: async () => ({
                data: {
                  id: '00000000-0000-4000-8000-000000000001',
                  message_identifier: 'TA-14-AIGM-000001',
                  category: row.category,
                  subject: row.subject,
                  status: 'SUBMITTED',
                  submitted_at: row.submitted_at,
                  integrity_digest: row.integrity_digest,
                },
                error: null,
              }),
            }),
          };
        },
      }),
    });
  });

  it('accepts a signed-out evidence challenge as a pending, separately attributable record', async () => {
    const response = await POST(request(validSubmission));
    expect(response.status).toBe(201);
    const result = await response.json();
    expect(result.ok).toBe(true);
    expect(result.message.category).toBe('EVIDENCE_CHALLENGE');
    expect(mocks.insertedRows).toHaveLength(1);
    const row = mocks.insertedRows[0];
    expect(row.submitter_user_id).toBeNull();
    expect(row.submitter_email).toBe('reviewer@example.org');
    expect(row.status).toBeUndefined();
    expect(row.visibility).toBe('PRIVATE');
    expect(row.publication_permission).toBe('PRIVATE');
    expect(row.integrity_digest).toMatch(/^[a-f0-9]{64}$/);
    expect(row.metadata).toMatchObject({
      institutional_disposition_state: 'PENDING_REVIEW',
      requested_visibility: 'PUBLIC',
      requested_publication_permission: 'PUBLICATION_ALLOWED',
      submitter_identity_state: 'SELF_DECLARED_UNVERIFIED',
    });
  });

  it('rejects a signed-out submission without a contact email', async () => {
    const response = await POST(request({ ...validSubmission, submitterEmail: '' }));
    expect(response.status).toBe(422);
    expect(mocks.insertedRows).toHaveLength(0);
  });

  it('rejects a cross-origin submission before accessing the database', async () => {
    const response = await POST(request(validSubmission, 'https://unrelated.example'));
    expect(response.status).toBe(403);
    expect(mocks.createAdminClient).not.toHaveBeenCalled();
  });
});
