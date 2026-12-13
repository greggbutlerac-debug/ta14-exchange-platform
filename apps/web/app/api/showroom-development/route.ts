import {NextResponse} from 'next/server';
const modes=['Client-provided content','Collaborative development','Full-service development','Unsure — discuss options'];
const features=['Illustrated exhibits','PDF or information docket','Narration','Interactive learning or demonstration','Ongoing hosting and updates'];
const invalid=()=>NextResponse.json({error:'Invalid request'},{status:400});
export async function POST(request:Request){
 let data:Record<string,unknown>;
 try{if(!request.headers.get('content-type')?.startsWith('application/json'))return invalid();if(Number(request.headers.get('content-length'))>16384)return invalid();const raw=await request.text();if(raw.length>16384)return invalid();data=JSON.parse(raw);if(!data||typeof data!=='object'||Array.isArray(data)||data.website)return invalid();}catch{return invalid();}
 const field=(name:string,max:number)=>typeof data[name]==='string'?(data[name] as string).trim().slice(0,max):'';
 const name=field('name',120),organization=field('organization',160),email=field('email',254),phone=field('phone',40),mode=field('mode',80),objectives=field('objectives',3000),timeline=field('timeline',120),budget=field('budget',120),organizationUrl=field('organizationUrl',300);
 if(!name||!organization||!objectives||!modes.includes(mode)||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))return invalid();
 if(organizationUrl){try{if(!['http:','https:'].includes(new URL(organizationUrl).protocol))return invalid();}catch{return invalid();}}
 const selected=features.filter(item=>Array.isArray(data.features)&&data.features.includes(item));
 const key=process.env.RESEND_API_KEY,from=process.env.TA14_CONTACT_FROM;if(!key||!from)return NextResponse.json({error:'Email unavailable'},{status:503});
 try{const response=await fetch('https://api.resend.com/emails',{method:'POST',headers:{Authorization:'Bearer '+key,'Content-Type':'application/json'},body:JSON.stringify({from,to:['ta14admissibleexecution@gmail.com'],reply_to:email,subject:'TA-14 Commercial Showroom Development Inquiry',text:['Commercial showroom request','Name: '+name,'Organization: '+organization,'Email: '+email,'Phone: '+(phone||'Not provided'),'Development approach: '+mode,'Project objectives: '+objectives,'Potential deliverables: '+(selected.join('; ')||'Not specified'),'Preferred timeline: '+(timeline||'Not specified'),'Indicative budget: '+(budget||'Not specified'),'Organization website: '+(organizationUrl||'Not provided')].join('\n')})});if(!response.ok)return NextResponse.json({error:'Delivery unavailable'},{status:502});return NextResponse.json({ok:true});}catch{return NextResponse.json({error:'Delivery unavailable'},{status:502});}
}
