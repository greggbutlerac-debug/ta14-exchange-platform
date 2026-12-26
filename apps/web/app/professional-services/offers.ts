import type { InquiryService } from './inquiry-model';

export const offers = [
  {
    id: 'ai',
    name: 'AI Execution Authority Review',
    price: '$1,500',
    tag: 'LEAD PROFESSIONAL OFFER',
    description: 'A bounded independent review of one proposed AI-agent or automated-system action and the conditions under which it may proceed.',
    scope: ['One defined proposed consequence and operating context', 'Submitted evidence and continuity assessment', 'Applicable authority and established standing analysis', 'Execution boundary, unresolved conditions, and documented findings'],
    exclusions: 'Not a penetration test, legal opinion, certification, compliance guarantee, or authorization to execute.',
    subject: 'AI Execution Authority Review — paid scope request',
  },
  {
    id: 'building',
    name: 'Building Automation Governance Review',
    price: 'From $1,500',
    tag: 'ENGINEERING & FACILITIES',
    description: 'Examine one monitoring-to-action pathway such as an HVAC setpoint change, air-quality response, automated work order, or building-system intervention.',
    scope: ['Defined asset, actors, and proposed physical action', 'Evidence provenance and continuity checkpoints', 'Authority, standing, and stop conditions', 'Bounded technical findings and recommended verification needs'],
    exclusions: 'Does not replace field inspection, engineering design, licensed professional judgment, or jurisdictional approvals.',
    subject: 'Building Automation Governance Review — paid scope request',
  },
  {
    id: 'teaching',
    name: 'Private Institutional Teaching Room',
    price: 'From $750',
    tag: 'TRAINING & INSTITUTIONS',
    description: 'A private, subject-specific visual teaching experience explaining an agreed governance or accountability problem.',
    scope: ['Written topic and audience brief', 'Proposed lesson sequence and technical boundaries', 'Private teaching-room deliverable after scope agreement', 'One defined review-and-correction cycle'],
    exclusions: 'Training materials are educational and do not confer credentials, certification, or institutional endorsement.',
    subject: 'Private Institutional Teaching Room — paid scope request',
  },
] satisfies Array<{ id: InquiryService; name: string; price: string; tag: string; description: string; scope: string[]; exclusions: string; subject: string }>;
