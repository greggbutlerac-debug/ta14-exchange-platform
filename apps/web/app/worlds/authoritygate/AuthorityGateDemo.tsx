'use client';
import { useState } from 'react';

export default function AuthorityGateDemo() {
 const [evidence,E]=useState(true),[authority,A]=useState(true),[standing,S]=useState(true),[conflict,C]=useState(false),[revoked,R]=useState(false);
 const [result,Q]=useState<string|null>(null);
 const checks:[string,boolean,(v:boolean)=>void][]=[['Admissible evidence',evidence,E],['Applicable authority',authority,A],['Established standing',standing,S],['Unresolved competing consequence',conflict,C],['Authority revoked before execution',revoked,R]];
 return <section aria-labelledby="demo-title" style={{background:'#081b29',padding:'clamp(24px,5vw,64px)',color:'#ffe6ad',borderTop:'1px solid #b89a57'}}>
 <p>EDUCATIONAL SIMULATION · NO LIVE ACTUATOR</p><h2 id="demo-title">Can the proposed action execute?</h2>
 <p>Scenario: an automated controller proposes opening an outdoor-air damper to 80%. Change the conditions at the execution boundary.</p>
 {checks.map(([label,value,set])=><label key={label} style={{display:'flex',gap:12,padding:'12px 0',alignItems:'center'}}><input type="checkbox" checked={value} onChange={e=>{set(e.target.checked);Q(null)}}/>{label}</label>)}
 <button type="button" style={{padding:'14px 24px',background:'#e6c579',color:'#07131c',fontWeight:700}} onClick={()=>Q(revoked||!authority||!standing?'DENY':conflict?'ESCALATE':!evidence?'HOLD':'ALLOW')}>Evaluate proposed action</button>
 <div aria-live="polite" style={{padding:'24px 0'}}>{result&&<><h3>{result}</h3><p>{result==='ALLOW'?'Illustrative permission to proceed; no command is transmitted.':result==='DENY'?'The illustrative boundary refuses execution because authority or standing is absent or revoked.':result==='HOLD'?'Execution is withheld pending admissible evidence.':'Execution is withheld pending resolution of competing consequences.'}</p></>}</div>
 <small>This simplified decision model illustrates governance dispositions. It does not run AuthorityGate, issue credentials, establish real authority or demonstrate product qualification.</small>
 </section>
}
