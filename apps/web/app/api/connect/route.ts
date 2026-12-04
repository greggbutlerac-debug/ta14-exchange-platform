import {NextResponse} from "next/server";
const allowed=["Indoor Air Quality Governance","AI and Autonomous Systems Governance","Governance Evaluation and Independent Verification","Pilot Projects and Technology Integration","Strategic and Institutional Partnerships","Investment and Research Funding","Sponsorship and Institutional Support","Education and Training","General Interest — Let's Talk"];
export async function POST(req:Request){
try{
const raw=await req.text();if(raw.length>8192)return NextResponse.json({error:"Invalid request"},{status:400});
const d=JSON.parse(raw);const clean=(v:unknown,n:number)=>typeof v==="string"?v.trim().slice(0,n):"";
const name=clean(d.name,120),email=clean(d.email,254),organization=clean(d.organization,160),phone=clean(d.phone,40);
if(!name||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)||d.website)return NextResponse.json({error:"Invalid request"},{status:400});
const interests=allowed.filter(x=>Array.isArray(d.interests)&&d.interests.includes(x));
const key=process.env.RESEND_API_KEY,from=process.env.TA14_CONTACT_FROM;
if(!key||!from)return NextResponse.json({error:"Email unavailable"},{status:503});
const r=await fetch("https://api.resend.com/emails",{method:"POST",headers:{Authorization:"Bearer "+key,"Content-Type":"application/json"},body:JSON.stringify({from,to:["ta14admissibleexecution@gmail.com"],reply_to:email,subject:"TA-14 Institutional Engagement Inquiry",text:["Name: "+name,"Email: "+email,"Organization: "+(organization||"Not provided"),"Phone: "+(phone||"Not provided"),"Interests: "+(interests.join("; ")||"Not specified")].join("\n")})});
if(!r.ok)return NextResponse.json({error:"Delivery unavailable"},{status:502});
return NextResponse.json({ok:true});
}catch{return NextResponse.json({error:"Unable to submit"},{status:400});}
}
