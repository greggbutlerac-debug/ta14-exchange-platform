'use client';

import { useEffect, useRef, useState } from 'react';

type Mode = 'exhibit' | 'bridge';
type Playback = 'idle' | 'playing' | 'paused';

const lessons = [
  {
    title: 'The authorization question',
    narration: "Welcome to the fire-chief electrical-shutoff examination. Picture a real emergency. A fire chief asks for power to be disconnected. The responder may be authentic, and the role may be legitimate. But that does not, by itself, authorize this exact electrical command. We must establish which asset, which jurisdiction, which condition, and whether authority is still valid at the moment of execution. This is the difference between recognizing a person and authorizing a consequence.",
    learned: 'We established that authentic identity and a legitimate role do not automatically authorize a specific electrical shutoff.',
    next: 'We will trace the complete request, verification, decision and outcome workflow.',
    bridge: "What we just learned: proving that someone is the fire chief is only the beginning. Authority must be bound to the actual asset, action, condition and moment. What we're about to learn: the nine-step path from a shutoff request to an accountable execution or refusal."
  },
  {
    title: 'The execution workflow',
    narration: "This illustration follows nine checkpoints. A request enters. ONUMA supplies asset reality, including the identified electrical isolation point. The authority and evidence tests establish whether the proposed action qualifies. The system records a determination. Then it asks a critical question: has anything material changed? If so, the action must be revalidated before commitment. Only an allowable, still-current determination may reach the protected execution boundary. Finally, the physical outcome, including a refusal or interruption, must be recorded. A successful command path alone is not proof of authority.",
    learned: 'We followed the chain from request and ONUMA asset context through determination, changed-condition checks, commit and outcome recording.',
    next: 'We will separate the jobs of asset modeling, identity systems, building controls and TA-14 execution governance.',
    bridge: "What we just learned: a request cannot skip from verified identity to a physical command. Each step of the execution chain has a purpose, and a changed condition can invalidate earlier eligibility. What we're about to learn: why each connected system retains its own boundary and none should silently confer execution authority."
  },
  {
    title: 'The authority boundary',
    narration: "This diagram separates responsibilities. An asset or building-information system tells us what equipment exists and how it is connected. An identity system establishes who is making a claim and what role they hold. Building controls provide operational information and, potentially, the ability to send a command. TA-14 addresses a different question: may this specific consequence become reality now? It examines admissible evidence, applicable authority and established standing, and it must be able to allow, hold, deny or escalate. This is a conceptual interoperability examination, not a claim of an operating ALN or ONUMA deployment.",
    learned: 'We separated building reality, identity, controls and destination-side execution authority without treating one system’s success as permission from another.',
    next: 'We will follow a proposed electrical shutoff all the way to its accountable result.',
    bridge: "What we just learned: asset knowledge, identity assurance and command capability are different from authorization to execute. What we're about to learn: how the exact shutoff proposal must remain reconstructable from the initial request through the decision and observed result."
  },
  {
    title: 'From request to verifiable outcome',
    narration: "Here the fire-chief scenario becomes an accountable record. The proposed action is OPEN POWER DISCONNECT against the specified isolation asset. The case must preserve the initiating condition, the actor, the applicable scope, the current evidence and the commit binding. If the determination is ALLOW, the command is eligible for the protected boundary; that alone does not prove the switch physically opened. If it is HOLD, DENY or ESCALATE, silent execution is not acceptable. The result must be checked and recorded independently. In the interactive lab below, change a predicate and observe how the determination responds.",
    learned: 'We distinguished a governed decision from the physical outcome and saw why a refusal, interruption or unresolved result must remain visible.',
    next: 'We will test what happens when authority or emergency conditions change just before execution.',
    bridge: "What we just learned: an authorized proposal, a released command and a verified physical consequence are distinct records. What we're about to learn: how a late change can turn an earlier ALLOW into a HOLD or DENY before the electrical disconnect is operated."
  },
  {
    title: 'When authority changes before execution',
    narration: "Our final exhibit compares three cases. ALLOW means the evidence, authority, scope, asset, current condition and commit binding are presently sufficient. HOLD means a material condition has changed and the proposed command must be revalidated. DENY means authority is revoked, absent or outside the permitted scope. The same person can remain the fire chief in all three cases. What changes is the admissibility of this exact consequence now. The takeaway is simple: authorization yesterday does not establish authority now. After execution or refusal, preserve what actually happened; any restoration requires a fresh authority chain.",
    learned: 'We established that current standing—not historic permission—controls eligibility for an exact consequential action.',
    next: 'Apply the same questions in the live shutoff lab, inspect the governing chain and download the technical workshop brief.',
    bridge: ''
  }
] as const;

export default function FireChiefSamantha({ index, mode }: { index: number; mode: Mode }) {
  const [state, setState] = useState<Playback>('idle');
  const [supported, setSupported] = useState(true);
  const [voiceName, setVoiceName] = useState('');
  const active = useRef<SpeechSynthesisUtterance | null>(null);
  const token = useRef(0);

  useEffect(() => {
    if (!('speechSynthesis' in window) || !('SpeechSynthesisUtterance' in window)) {
      setSupported(false);
      return;
    }
    const voicesChanged = () => {
      const voices = window.speechSynthesis.getVoices();
      const chosen = voices.find(v => /samantha/i.test(v.name)) ||
        voices.find(v => /^en/i.test(v.lang) && /ava|jenny|aria|female/i.test(v.name)) ||
        voices.find(v => /^en/i.test(v.lang));
      setVoiceName(chosen ? chosen.name : 'Browser default voice');
    };
    voicesChanged();
    window.speechSynthesis.addEventListener('voiceschanged', voicesChanged);
    const onOtherStarted = () => {
      token.current++;
      active.current = null;
      setState('idle');
    };
    window.addEventListener('ta14-fire-chief-narration-start', onOtherStarted);
    return () => {
      token.current++;
      if (active.current) window.speechSynthesis.cancel();
      window.removeEventListener('ta14-fire-chief-narration-start', onOtherStarted);
      window.speechSynthesis.removeEventListener('voiceschanged', voicesChanged);
    };
  }, []);

  const stop = () => {
    token.current++;
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    active.current = null;
    setState('idle');
  };
  const start = () => {
    if (!supported) return;
    window.dispatchEvent(new Event('ta14-fire-chief-narration-start'));
    window.speechSynthesis.cancel();
    const voices = window.speechSynthesis.getVoices();
    const voice = voices.find(v => /samantha/i.test(v.name)) ||
      voices.find(v => /^en/i.test(v.lang) && /ava|jenny|aria|female/i.test(v.name)) ||
      voices.find(v => /^en/i.test(v.lang));
    const u = new SpeechSynthesisUtterance(mode === 'bridge' ? lessons[index].bridge : lessons[index].narration);
    if (voice) u.voice = voice;
    u.lang = 'en-US';
    u.rate = 0.9;
    u.pitch = 1;
    const t = ++token.current;
    u.onend = () => { if (token.current === t) { setState('idle'); active.current = null; } };
    u.onerror = () => { if (token.current === t) { setState('idle'); active.current = null; } };
    active.current = u;
    setState('playing');
    window.speechSynthesis.speak(u);
  };
  const toggle = () => {
    if (state === 'idle') start();
    else if (state === 'playing') { window.speechSynthesis.pause(); setState('paused'); }
    else { window.speechSynthesis.resume(); setState('playing'); }
  };
  const isBridge = mode === 'bridge';
  const label = isBridge ? 'SAMANTHA · LEARNING TRANSITION' : 'SAMANTHA · EXHIBIT NARRATION';
  return <div className={'fire-samantha ' + (isBridge ? 'fire-samantha-bridge' : '')} aria-label={label + ' for ' + lessons[index].title}>
    <div className="fire-samantha-meta"><strong>{label}</strong><span>{String(index + 1).padStart(2, '0')} / 05 · {lessons[index].title}</span></div>
    <div className="fire-samantha-actions">
      <button type="button" onClick={toggle} disabled={!supported} aria-label={state === 'idle' ? 'Play Samantha narration' : state === 'paused' ? 'Resume Samantha narration' : 'Pause Samantha narration'}>
        {state === 'idle' ? '▶ LISTEN' : state === 'playing' ? 'Ⅱ PAUSE' : '▶ RESUME'}
      </button>
      <button type="button" onClick={stop} disabled={!supported || state === 'idle'}>■ STOP</button>
      <small>{!supported ? 'Narration not supported in this browser.' : voiceName && !/samantha/i.test(voiceName) ? 'English voice fallback: ' + voiceName : 'Samantha narration · manual playback'}</small>
    </div>
    <style jsx>{`
      .fire-samantha{padding:18px 22px;border-top:1px solid #2b5365;background:#071d2a;color:#e8f5fa}
      .fire-samantha-bridge{border:1px solid #2b5365;border-top:0;border-radius:0 0 12px 12px;background:#0a2029}
      .fire-samantha-meta{display:flex;gap:12px;flex-wrap:wrap;align-items:center;margin-bottom:11px}
      .fire-samantha-meta strong{color:#74ddf4;font-size:10px;letter-spacing:.14em}
      .fire-samantha-meta span{font-size:12px;color:#bfd3df}
      .fire-samantha-actions{display:flex;gap:8px;align-items:center;flex-wrap:wrap}
      .fire-samantha-actions button{padding:9px 14px;border:1px solid #7bc8df;border-radius:8px;background:#103748;color:#f2fbff;font-size:11px;font-weight:800;cursor:pointer}
      .fire-samantha-actions button:disabled{opacity:.45;cursor:not-allowed}
      .fire-samantha-actions button:focus-visible{outline:3px solid #f1c26b;outline-offset:2px}
      .fire-samantha-actions small{color:#8aadb9;font-size:10px}
      @media(max-width:650px){.fire-samantha{padding:15px}}
    `}</style>
  </div>;
}

export function FireChiefBridge({index}:{index:number}) {
  const lesson=lessons[index];
  if (!lesson || !lesson.bridge) return null;
  return <aside className="fire-learning-bridge" aria-label={'Learning transition after exhibit '+(index+1)}>
    <div className="fire-learning-grid">
      <div><small>WHAT WE JUST LEARNED</small><p>{lesson.learned}</p></div>
      <div><small>WHAT WE'RE ABOUT TO LEARN</small><p>{lesson.next}</p></div>
    </div>
    <FireChiefSamantha index={index} mode="bridge" />
    <style jsx>{`
      .fire-learning-bridge{margin:0 0 34px;border:1px solid #335368;border-radius:12px;overflow:hidden;background:linear-gradient(115deg,#122935,#0a1723);box-shadow:0 12px 32px #0004}
      .fire-learning-grid{display:grid;grid-template-columns:1fr 1fr;gap:1px;background:#355465}
      .fire-learning-grid>div{background:#0e2230;padding:25px}
      .fire-learning-grid small{font-size:10px;letter-spacing:.16em;font-weight:900;color:#f4c86f}
      .fire-learning-grid p{font-size:16px;line-height:1.6;color:#dce8ee;margin:12px 0 0}
      @media(max-width:650px){.fire-learning-grid{grid-template-columns:1fr}.fire-learning-grid>div{padding:19px}}
    `}</style>
  </aside>;
}
