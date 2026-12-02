'use client';
import {useEffect,useState,useRef} from 'react';
const eventName='ep-samantha-start';
export default function Samantha({label,text}:{label:string;text:string}){
 const [available,setAvailable]=useState(false);
 const [state,setState]=useState<'idle'|'playing'|'paused'>('idle');
 const voice=useRef<SpeechSynthesisVoice|null>(null);
 const token=useRef(0);
 const own=useRef(false);
 useEffect(()=>{
  if(!('speechSynthesis' in window))return;
  const select=()=>{voice.current=window.speechSynthesis.getVoices().find(v=>/samantha/i.test(v.name))||null;setAvailable(!!voice.current);};
  const other=()=>{token.current++;own.current=false;setState('idle');};
  select();window.speechSynthesis.addEventListener('voiceschanged',select);window.addEventListener(eventName,other);
  return()=>{token.current++;if(own.current)window.speechSynthesis.cancel();window.removeEventListener(eventName,other);window.speechSynthesis.removeEventListener('voiceschanged',select);};
 },[]);
 const play=()=>{if(!voice.current)return;if(state==='paused'&&own.current){window.speechSynthesis.resume();setState('playing');return;}window.dispatchEvent(new Event(eventName));window.speechSynthesis.cancel();const current=++token.current;own.current=true;const u=new SpeechSynthesisUtterance(text);u.voice=voice.current;u.lang='en-US';u.rate=.9;const finish=()=>{if(current===token.current){own.current=false;setState('idle');}};u.onend=finish;u.onerror=finish;window.speechSynthesis.speak(u);setState('playing');};
 const stop=()=>{token.current++;if(own.current)window.speechSynthesis.cancel();own.current=false;setState('idle');};
 return <div className="epAudio"><div><b>SAMANTHA · {label}</b><span>{available?'Guided audio narration':'Samantha voice unavailable on this device. Transcript available below.'}</span></div><div className="epAudioButtons"><button disabled={!available} onClick={play}>{state==='paused'?'Resume':state==='playing'?'Restart':'Play'}</button><button disabled={state!=='playing'} onClick={()=>{window.speechSynthesis.pause();setState('paused');}}>Pause</button><button disabled={state==='idle'} onClick={stop}>Stop</button></div><details><summary>Narration transcript</summary><p>{text}</p></details></div>;
}
export function TeachingTransition({learned,next}:{learned:string;next:string}){return <section className="epTransition" aria-label="Teaching transition"><div><h4>What We Just Learned</h4><p>{learned}</p><Samantha label="What we just learned" text={learned}/></div><div><h4>What We're Going to Learn Next</h4><p>{next}</p><Samantha label="What we're going to learn next" text={next}/></div></section>;}
