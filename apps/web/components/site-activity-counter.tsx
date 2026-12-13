"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { showroomCount } from "../app/showrooms/showroomRegistry";
import styles from "./site-activity-counter.module.css";

type InstitutionalMetrics = {
  registeredGovernances:number|null;
  publishedShowrooms:number|null;
  countriesObserved:number|null;
  academyVisits:number|null;
  showroomVisits:number|null;
  afaEabaReceipts:number|null;
  afaEabaReports:number|null;
};
type SiteActivityResponse = { counted:boolean; newVisitor?:boolean; visitors?:number; pageViews?:number; updatedAt?:string; institutional?:InstitutionalMetrics };
type SiteActivityState = { visitors:number|null; pageViews:number|null; institutional:InstitutionalMetrics|null; status:"loading"|"ready"|"unavailable" };

function formatCount(value:number|null){ return value===null ? "—" : new Intl.NumberFormat("en-US").format(value); }
function displayCount(value:number|null,status:SiteActivityState["status"]){ return status==="loading" ? "···" : formatCount(value); }

export function SiteActivityCounter(){
  const pathname=usePathname();
  const lastCountedPathRef=useRef<string|null>(null);
  const [activity,setActivity]=useState<SiteActivityState>({visitors:null,pageViews:null,institutional:null,status:"loading"});

  useEffect(()=>{
    if(!pathname||lastCountedPathRef.current===pathname)return;
    lastCountedPathRef.current=pathname;
    const controller=new AbortController();
    async function recordActivity(){
      try{
        const response=await fetch("/api/site-activity",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({path:pathname}),cache:"no-store",signal:controller.signal});
        if(!response.ok)throw new Error(`Site activity request failed: ${response.status}`);
        const payload=(await response.json()) as SiteActivityResponse;
        if(!payload.counted||typeof payload.visitors!=="number"||typeof payload.pageViews!=="number"){setActivity(c=>({...c,status:"unavailable"}));return;}
        setActivity({visitors:payload.visitors,pageViews:payload.pageViews,institutional:payload.institutional??null,status:"ready"});
      }catch(error){if((error as Error).name==="AbortError")return;console.error("Unable to load TA-14 site activity:",error);setActivity(c=>({...c,status:"unavailable"}));}
    }
    void recordActivity();return()=>controller.abort();
  },[pathname]);

  const metrics=[
    {icon:"◎",label:"Visitors",value:displayCount(activity.visitors,activity.status),note:"Recorded public visitors"},
    {icon:"◉",label:"Page Views",value:displayCount(activity.pageViews,activity.status),note:"Recorded Exchange views"},
  ];
  const institutional=[
    {label:"Registered governance records",value:activity.institutional?.registeredGovernances??null},
    {label:"Governance showrooms recorded in ledger",value:activity.institutional?.publishedShowrooms??null},
    {label:"Countries observed",value:activity.institutional?.countriesObserved??null},
    {label:"Distinct Academy visits",value:activity.institutional?.academyVisits??null},
    {label:"Distinct governance showroom visits",value:activity.institutional?.showroomVisits??null},
    {label:"AFA × EABA durable receipts",value:activity.institutional?.afaEabaReceipts??null},
    {label:"AFA × EABA bounded reports",value:activity.institutional?.afaEabaReports??null},
  ];

  return <section aria-label="TA-14 Exchange public activity" className={`${styles.dashboard} ${activity.status==="loading"?styles.loading:""}`}>
    <div className={styles.inner}>
      <div className={styles.header}>
        <div><div className={styles.eyebrow}>TA-14 Exchange Activity</div><h2 className={styles.title}>Public network activity</h2><p className={styles.subtitle}>Live cumulative activity recorded across the public Exchange surface.</p></div>
        <div className={styles.status}><span className={`${styles.statusDot} ${activity.status==="ready"?"":styles.off}`} />{activity.status==="ready"?"Live":activity.status==="loading"?"Refreshing":"Unavailable"}</div>
      </div>
      <div className={styles.metrics}>{metrics.map(metric=><div className={styles.metric} key={metric.label}><span className={styles.metricIcon}>{metric.icon}</span><span className={styles.value}>{metric.value}</span><span className={styles.label}>{metric.label}</span><span className={styles.note}>{metric.note}</span></div>)}</div>
      <div className={styles.scoreboard}>
        <div className={styles.scoreboardHead}><span>Institutional state</span><strong>LIVE LEDGER COUNTS</strong></div>
        <div className={styles.scoreboardGrid}>{institutional.map(metric=><div className={styles.scoreItem} key={metric.label}><strong>{displayCount(metric.value,activity.status)}</strong><span>{metric.label}</span></div>)}</div>
        <div className={styles.scoreItem} style={{marginTop:12}}><strong>{formatCount(showroomCount)}</strong><span>Searchable showroom library entries</span><p style={{margin:"8px 0 0",fontSize:12,lineHeight:1.5,color:"#b4c8d2"}}>The library inventory is counted from its maintained directory. The governance-showroom ledger count above comes from institutional database records. These inventories have not been reconciled; neither count establishes qualification. <Link href="/showrooms" style={{color:"#7ed8ff"}}>Browse the full library →</Link></p></div>
        <p className={styles.boundary}>Activity and institutional-state counts only. Registration is not certification. Traffic is not execution evidence. Examination counts establish recorded artifacts, not universal efficacy.</p>
      </div>
      <div className={styles.network}><div className={styles.networkGlyph}>◇</div><div><span className={styles.networkLabel}>Network state</span><span className={styles.networkState}>FOUNDING</span><div className={styles.networkCopy}>Governance in execution · public Exchange surface online and recording cumulative activity.</div></div></div>
    </div>
  </section>;
}
