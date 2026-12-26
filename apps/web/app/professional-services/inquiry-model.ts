export const INQUIRY_EMAIL = 'ta14admissibleexecution@gmail.com';
export const INQUIRY_SERVICES = [
  { id: 'showrooms', name: 'Custom technical showroom' },
  { id: 'ai', name: 'AI Execution Authority Review' },
  { id: 'building', name: 'Building Automation Governance Review' },
  { id: 'environmental', name: 'Environmental integrity examination' },
  { id: 'teaching', name: 'Private Institutional Teaching Room' },
  { id: 'integration', name: 'Technical integration' },
  { id: 'other', name: 'Other / not sure' },
] as const;
export type InquiryService = typeof INQUIRY_SERVICES[number]['id'];
export const isInquiryService = (value: unknown): value is InquiryService =>
  INQUIRY_SERVICES.some(service => service.id === value);

export const FIELD_LIMITS = {
  name: 120, organization: 160, email: 200, jurisdiction: 160,
  date: 10, description: 1200, evidence: 500,
} as const;
export type Inquiry = Record<keyof typeof FIELD_LIMITS, string> & { service: InquiryService };

export function validateInquiry(raw: unknown): Inquiry | null {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return null;
  const input = raw as Record<string, unknown>;
  if (!isInquiryService(input.service) || (input.website !== undefined && input.website !== '')) return null;
  const fields = {} as Record<keyof typeof FIELD_LIMITS, string>;
  for (const key of Object.keys(FIELD_LIMITS) as (keyof typeof FIELD_LIMITS)[]) {
    const value = input[key] ?? '';
    if (typeof value !== 'string' || value.length > FIELD_LIMITS[key]) return null;
    if (/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/.test(value)) return null;
    fields[key] = value.trim();
  }
  if (!fields.name || !fields.description || !/^[A-Za-z0-9.!#$%&'*+/=?^_`{|}~-]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)+$/.test(fields.email)) return null;
  if (/[\r\n]/.test(fields.name + fields.organization + fields.email + fields.jurisdiction)) return null;
  if (fields.date) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(fields.date)) return null;
    const timestamp = new Date(fields.date + 'T00:00:00Z');
    if (!Number.isFinite(timestamp.getTime()) || timestamp.toISOString().slice(0, 10) !== fields.date) return null;
  }
  return { service: input.service, ...fields };
}

export function inquiryMessage(inquiry: Inquiry) {
  const service = INQUIRY_SERVICES.find(item => item.id === inquiry.service)!.name;
  const subject = 'Written paid scope request — ' + service;
  const body = [
    'Written paid scope inquiry', 'Service: ' + service, 'Name: ' + inquiry.name,
    'Organization: ' + (inquiry.organization || 'Not provided'), 'Reply email: ' + inquiry.email,
    'Jurisdiction: ' + (inquiry.jurisdiction || 'Not provided'), 'Desired delivery date: ' + (inquiry.date || 'Not provided'),
    'Description: ' + inquiry.description, 'Available non-sensitive evidence: ' + (inquiry.evidence || 'Not provided'),
  ].join('\n\n');
  return { subject, body };
}

export const inquiryHref = (service: InquiryService) => '?service=' + service + '#inquiry';
