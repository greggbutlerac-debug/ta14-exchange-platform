"use client";
import { useEffect, useRef, useState } from "react";
type Playback = "idle" | "playing" | "paused";
const eventName = "ta14-partner-narration-start";
const chooseVoice = () => {
  const voices = window.speechSynthesis.getVoices();
  return voices.find(v => /samantha/i.test(v.name)) || voices.find(v => /^en/i.test(v.lang) && /ava|jenny|aria|female/i.test(v.name)) || voices.find(v => /^en/i.test(v.lang));
};
export default function PartnerSamantha({title,narration,learned,next}:{title:string;narration:string;learned:string;next:string}) {
  const [state,setState] = useState<Playback>("idle");
  const [supported,setSupported] = useState(true);
  const [voiceName,setVoiceName] = useState("");
  const [error,setError] = useState("");
  const active = useRef<SpeechSynthesisUtterance|null>(null);
  const generation = useRef(0);
  useEffect(() => {
    if (!("speechSynthesis" in window) || !("SpeechSynthesisUtterance" in window)) { setSupported(false); return; }
    const updateVoice = () => setVoiceName(chooseVoice()?.name || "Browser default voice");
    const onOther = () => { generation.current++; active.current = null; setState("idle"); };
    updateVoice();
    window.speechSynthesis.addEventListener("voiceschanged",updateVoice);
    window.addEventListener(eventName,onOther);
    return () => {
      generation.current++;
      if (active.current) window.speechSynthesis.cancel();
      window.removeEventListener(eventName,onOther);
      window.speechSynthesis.removeEventListener("voiceschanged",updateVoice);
    };
  },[]);
  const stop = () => { generation.current++; if (active.current) window.speechSynthesis.cancel(); active.current=null; setState("idle"); };
  const start = () => {
    if (!supported) return;
    setError("");
    window.dispatchEvent(new Event(eventName));
    window.speechSynthesis.cancel();
    const voice=chooseVoice();
    const spoken=new SpeechSynthesisUtterance(narration+" What we just learned: "+learned+" What we're about to learn: "+next);
    if(voice) spoken.voice=voice;
    spoken.lang="en-US"; spoken.rate=.91; spoken.pitch=1;
    const id=++generation.current;
    spoken.onend=()=>{if(generation.current===id){active.current=null;setState("idle");}};
    spoken.onerror=()=>{if(generation.current===id){active.current=null;setState("idle");setError("Audio playback unavailable. The full narration is available below.");}};
    active.current=spoken;setState("playing");window.speechSynthesis.speak(spoken);
  };
  const toggle=()=>{if(state==="idle")start();else if(state==="playing"){window.speechSynthesis.pause();setState("paused");}else{window.speechSynthesis.resume();setState("playing");}};
  return <div className="agp-guide" aria-label={"Samantha narration for "+title}>
    <div className="agp-narration-row"><div className="agp-guide-heading"><div className="eyebrow">Samantha · Exhibit narration</div><div className="agp-guide-controls"><button type="button" onClick={toggle} disabled={!supported} aria-label={(state==="idle"?"Play":state==="playing"?"Pause":"Resume")+" Samantha narration: "+title}>{state==="idle"?"▶ Listen":state==="playing"?"Ⅱ Pause":"▶ Resume"}</button><button type="button" onClick={stop} disabled={!supported||state==="idle"} aria-label={"Stop Samantha narration: "+title}>■ Stop</button></div>
    <p className="agp-voice-status" aria-live="polite">{!supported?"Audio is not supported in this browser.":error || (voiceName&&!/samantha/i.test(voiceName)?"English voice fallback: "+voiceName:"Samantha · manual playback")}</p></div>
    <p className="agp-transcript">{narration}</p></div>
    <aside className="agp-learning" aria-label={"Learning transition after "+title}><div><div className="eyebrow">What we just learned</div><p>{learned}</p></div><div><div className="eyebrow">What we're about to learn</div><p>{next}</p></div></aside>
  </div>;
}
