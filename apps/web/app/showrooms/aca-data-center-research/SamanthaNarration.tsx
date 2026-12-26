'use client';
import { useEffect, useRef, useState } from 'react';

// Browser speech is shared. Starting a different exhibit explicitly stops the previous one.
let activeStop: (()=>void) | null = null;

export default function SamanthaNarration({title,transcript}:{title:string;transcript:string}){
  const [supported,setSupported]=useState(false);
  const [voiceName,setVoiceName]=useState('Checking voice availability');
  const [state,setState]=useState<'idle'|'playing'|'paused'>('idle');
  const utteranceRef=useRef<SpeechSynthesisUtterance|null>(null);
  const stopRef=useRef<(()=>void)|null>(null);
  useEffect(()=>{
    if(!('speechSynthesis' in window)||!('SpeechSynthesisUtterance' in window)){
      setVoiceName('Audio unavailable; transcript provided');return;
    }
    setSupported(true);
    const update=()=>{
      const voices=window.speechSynthesis.getVoices();
      const preferred=voices.find(v=>/samantha/i.test(v.name)&&/^en/i.test(v.lang));
      const english=voices.find(v=>v.lang==='en-US')??voices.find(v=>/^en/i.test(v.lang));
      setVoiceName(preferred?'Samantha available':english?'Samantha unavailable; using '+english.name:'Samantha availability depends on the device; system English voice');
    };
    update();window.speechSynthesis.addEventListener('voiceschanged',update);
    return ()=>{
      window.speechSynthesis.removeEventListener('voiceschanged',update);
      if(activeStop===stopRef.current&&stopRef.current)stopRef.current();
    };
  },[]);
  function stop(){
    if(!supported||!utteranceRef.current)return;
    utteranceRef.current=null;
    if(activeStop===stopRef.current){activeStop=null;window.speechSynthesis.cancel();}
    stopRef.current=null;
    setState('idle');
  }
  function play(){
    if(!supported)return;
    if(state==='paused'&&utteranceRef.current&&activeStop===stopRef.current){
      window.speechSynthesis.resume();setState('playing');return;
    }
    activeStop?.();
    const utterance=new SpeechSynthesisUtterance(transcript);
    const voices=window.speechSynthesis.getVoices();
    utterance.voice=voices.find(v=>/samantha/i.test(v.name)&&/^en/i.test(v.lang))??voices.find(v=>v.lang==='en-US')??voices.find(v=>/^en/i.test(v.lang))??null;
    utterance.lang='en-US';utterance.rate=.84;utterance.pitch=.88;utterance.volume=1;
    utteranceRef.current=utterance;
    const finish=()=>{
      if(utteranceRef.current!==utterance)return;
      utteranceRef.current=null;
      if(activeStop===stopRef.current)activeStop=null;
      stopRef.current=null;setState('idle');
    };
    utterance.onend=finish;utterance.onerror=finish;
    stopRef.current=stop;activeStop=stop;
    setState('playing');window.speechSynthesis.speak(utterance);
  }
  function pause(){
    if(state==='playing'&&utteranceRef.current&&activeStop===stopRef.current){window.speechSynthesis.pause();setState('paused');}
  }
  return <div className="air-narration-player" role="group" aria-label={title+' narration'}>
    <div className="air-narration-info"><strong>Samantha · Your personal research guide</strong><small>{voiceName}</small></div>
    <div className="air-narration-controls"><button type="button" onClick={play} disabled={!supported||state==='playing'} aria-label={'Play narration: '+title}>{state==='paused'?'Resume':'Play'}</button><button type="button" onClick={pause} disabled={state!=='playing'} aria-label={'Pause narration: '+title}>Pause</button><button type="button" onClick={stop} disabled={state==='idle'} aria-label={'Stop narration: '+title}>Stop</button></div>
    <p className="air-narration-status" role="status">{state==='playing'?'Playing':state==='paused'?'Paused':'Ready to listen or read'}</p>
    <details className="air-details"><summary>Read the narration transcript</summary><p>{transcript}</p></details>
  </div>;
}
