// Self-contained, printable technical examination brief; no binary build artifact or external PDF service.
export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const pages: { title: string; lines: string[] }[] = [
  { title: 'THE SHUTOFF AUTHORITY QUESTION', lines: [
    'TA-14 AUTHORITY | CNS/CP x RESPONDER BOUNDARY',
    'Fire Chief / Electrical Shutoff | ALN x ONUMA x TA-14',
    '',
    'WORKSHOP PURPOSE',
    'Identity and role are necessary, but do not alone establish permission',
    'to issue a consequential electrical command for a specific asset.',
    '',
    'EXAMINATION CASE',
    'ONUMA asset: EISO-1 / ONUMA ID 3254365',
    'Proposed action: OPEN_POWER_DISCONNECT',
    'Question: Is the shutoff authorized for this asset, this condition,',
    'this jurisdiction and this moment?',
    '',
    'THREE REQUIREMENTS AT THE EXECUTION BOUNDARY',
    '1. ADMISSIBLE EVIDENCE - supported, attributable, current record.',
    '2. APPLICABLE AUTHORITY - role and scope bound to this action.',
    '3. ESTABLISHED STANDING - authority remains valid at commit.',
    '',
    'Only ALLOW can proceed to the protected commit. HOLD, DENY and',
    'ESCALATE preserve the refusal and unresolved reason.',
    '',
    'EXHIBIT 01: The authorization question',
    'The illustration introduces the missing transition from recognized',
    'role to admissible execution. See the five-image online exhibition.'
  ] },
  { title: 'NINE-STEP WORKSHOP RUN ORDER', lines: [
    '01 REQUEST - Fire chief proposes electrical isolation.',
    '02 ONUMA REALITY - Establish the target asset and topology.',
    '03 AUTHORITY + EVIDENCE - Test provenance, scope and standing.',
    '04 DETERMINATION - ALLOW, HOLD, DENY or ESCALATE.',
    '05 CHANGED CONDITION - Detect material intervening changes.',
    '06 REVALIDATION - Re-evaluate authority and current evidence.',
    '07 COMMIT - Bind the exact command to frozen evidence state.',
    '08 EXECUTION / REFUSAL - Enforce the determination locally.',
    '09 OUTCOME RECORD - Preserve observed physical consequences.',
    '',
    'THE REUSABLE GOVERNING CHAIN',
    'REALITY > RECORD > CONTINUITY > ADMISSIBILITY > BINDING',
    '> COMMIT > EXECUTION > OUTCOME',
    '',
    'EXHIBIT 02: Emergency control room workflow',
    'Follow the command path through the nine stages.',
    '',
    'EXHIBIT 03: Emergency authority boundary',
    'ONUMA supplies the asset context. Identity/trust establishes who',
    'is requesting. BMS/controls supply state and command capability.',
    'The TA-14 execution boundary determines whether the precise',
    'consequence remains admissible at the destination.',
    '',
    'No upstream system silently grants local execution permission.'
  ] },
  { title: 'CHANGED-CONTEXT EXAMINATION', lines: [
    'EXHIBIT 04: Governed execution / fire chief shutoff briefing',
    'Reconstruct the intended action, the determination and result.',
    '',
    'EXHIBIT 05: When authority changes before execution',
    'Authorization yesterday does not establish authority now.',
    '',
    'ALLOW - Identity, role, asset, scope, condition, currentness and',
    'commit binding support the exact protected action.',
    '',
    'HOLD - A material fire, occupancy, delegation or topology',
    'condition changed. Revalidation is required before commit.',
    '',
    'DENY - Authority is revoked, expired or outside the permitted',
    'jurisdiction, action or asset scope.',
    '',
    'ESCALATE - Available evidence cannot establish a sufficient',
    'decision. Route the unresolved authority question appropriately.',
    '',
    'THE COUNTERFACTUAL',
    'If the identity service is right, the person is a fire chief,',
    'the asset model is right and the command path works, what',
    'prevents the shutoff when the action is not currently authorized?',
    '',
    'RECONCILIATION',
    'A successful command path is not proof of an authorized result.',
    'Preserve the outcome and examine it independently.'
  ] },
  { title: 'EXAMINATION LIMITS AND REFERENCES', lines: [
    'INSPECTION CHECKLIST',
    'Identity verified? Role currently held? Jurisdiction applicable?',
    'Action in scope? Exact electrical asset bound?',
    'Emergency condition current? Evidence continuous?',
    'Authority revalidated immediately before commit?',
    'Outcome independently observed and preserved?',
    '',
    'QUESTIONS FOR A JOINT WORKSHOP',
    'Where does ONUMA asset context end and authority begin?',
    'Which system supplies current role and delegation evidence?',
    'Which material changes invalidate an earlier ALLOW?',
    'What prevents execution when a destination returns HOLD?',
    'Which independent source confirms physical disconnection?',
    'How is restoration authorized as a new consequence?',
    '',
    'VIEW ALL FIVE FULL-RESOLUTION ILLUSTRATIONS AND LIVE LAB',
    'https://www.ta14exchange.com/global-institutional-engagement/',
    'fire-chief-electrical-shutoff',
    '',
    'PUBLIC-RECORD BOUNDARY',
    'A conceptual TA-14 technical sandbox for discussion with',
    'Asset Leadership Network and ONUMA, not evidence of a deployed',
    'integration or endorsement by ALN, ONUMA, NIST, ASHRAE or',
    'any government or fire authority. Not operational emergency',
    'guidance or a substitute for law, life safety, incident command',
    'or electrical code.',
    '',
    'TA-14 Authority Governance Institution | December 2026'
  ] },
];

function ascii(s: string) {
  return s.replace(/[^\x20-\x7e]/g, '-').replace(/[\\()]/g, (m) => '\\' + m);
}

function pageStream(page: { title: string; lines: string[] }, pageNo: number) {
  const cmds: string[] = [];
  // US Letter, 612 x 792 points.
  cmds.push('0.035 0.085 0.14 rg 0 0 612 792 re f');
  cmds.push('0.12 0.7 0.9 rg 42 744 528 3 re f');
  cmds.push('BT /F2 18 Tf 0.96 0.97 1 rg 42 715 Td (' + ascii(page.title) + ') Tj ET');
  let y = 682;
  for (const line of page.lines) {
    if (!line) { y -= 12; continue; }
    const heading = /^[A-Z0-9][A-Z0-9 \/+?:.>-]{5,}$/.test(line) && line.length < 75;
    const fs = heading ? 10.9 : 10;
    const color = heading ? '1 0.80 0.40' : '0.82 0.88 0.93';
    cmds.push('BT /' + (heading ? 'F2' : 'F1') + ' ' + fs + ' Tf ' + color + ' rg 43 ' + y + ' Td (' + ascii(line) + ') Tj ET');
    y -= heading ? 19 : 17;
  }
  cmds.push('0.18 0.30 0.39 rg 42 54 528 1 re f');
  cmds.push('BT /F1 8 Tf 0.63 0.72 0.77 rg 43 37 Td (TA-14 | CONCEPTUAL TECHNICAL EXAMINATION  /  PAGE ' + pageNo + ' OF ' + pages.length + ') Tj ET');
  return cmds.join('\n') + '\n';
}

function makePdf() {
  const objects: string[] = [];
  const push = (v: string) => { objects.push(v); return objects.length; };
  const catalog = push('');
  const pagesId = push('');
  const fontRegular = push('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>');
  const fontBold = push('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>');
  const ids: number[] = [];
  for (let i = 0; i < pages.length; i++) {
    const data = pageStream(pages[i], i + 1);
    const stream = push('<< /Length ' + Buffer.byteLength(data, 'ascii') + ' >>\nstream\n' + data + 'endstream');
    const page = push('<< /Type /Page /Parent ' + pagesId + ' 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 ' + fontRegular + ' 0 R /F2 ' + fontBold + ' 0 R >> >> /Contents ' + stream + ' 0 R >>');
    ids.push(page);
  }
  objects[catalog - 1] = '<< /Type /Catalog /Pages ' + pagesId + ' 0 R >>';
  objects[pagesId - 1] = '<< /Type /Pages /Count ' + ids.length + ' /Kids [' + ids.map(id => id + ' 0 R').join(' ') + '] >>';
  let result = '%PDF-1.4\n%TA14\n';
  const offsets = [0];
  for (let i = 0; i < objects.length; i++) {
    offsets.push(Buffer.byteLength(result, 'ascii'));
    result += (i + 1) + ' 0 obj\n' + objects[i] + '\nendobj\n';
  }
  const xref = Buffer.byteLength(result, 'ascii');
  result += 'xref\n0 ' + (objects.length + 1) + '\n0000000000 65535 f \n';
  for (let i = 1; i < offsets.length; i++) result += String(offsets[i]).padStart(10, '0') + ' 00000 n \n';
  result += 'trailer\n<< /Size ' + (objects.length + 1) + ' /Root ' + catalog + ' 0 R >>\nstartxref\n' + xref + '\n%%EOF\n';
  return Buffer.from(result, 'ascii');
}

export async function GET() {
  return new Response(makePdf(), {
    headers: {
      'Content-Type': 'application/pdf',
      'Content-Disposition': 'attachment; filename="TA-14-Fire-Chief-Shutoff-Workshop-Brief.pdf"',
      'Cache-Control': 'public, max-age=3600',
    },
  });
}
