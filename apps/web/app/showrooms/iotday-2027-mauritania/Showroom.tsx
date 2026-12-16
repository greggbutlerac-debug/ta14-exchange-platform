'use client';

import { useEffect, useRef, useState } from 'react';
import { guide, hero, lessons, tr } from './lessons';
import type { Language, Localized } from './lessons';
import s from './showroom.module.css';

const copy = {
  review: ['معرض تعليمي مستقل للمراجعة', 'Independent educational review', 'Exposition pédagogique indépendante à examiner'],
  headline: ['موريتانيا تبتكر', 'Mauritania innovates', 'La Mauritanie innove'],
  sub: ['جيل جديد من المبتكرين يقود المستقبل', 'A new generation of innovators shaping the future', 'Une nouvelle génération d’innovateurs façonne l’avenir'],
  intro: ['رحلة تعليمية من هاكاثون شبابي إلى منظومة وطنية للروبوتات والذكاء الاصطناعي وإنترنت الأشياء والبحث المشترك والتعدين المسؤول.', 'A learning journey from a youth hackathon to an ecosystem of robotics, AI, IoT, collaborative research and responsible mining.', 'Un parcours pédagogique du hackathon des jeunes vers un écosystème de robotique, d’IA, d’IoT, de recherche collaborative et de mines responsables.'],
  start: ['ابدأ الرحلة', 'Start the journey', 'Commencer le parcours'],
  resume: ['تابع الرحلة', 'Continue the journey', 'Poursuivre le parcours'],
  pdf: ['تحميل الدليل التنفيذي (PDF)', 'Download the executive guide (PDF)', 'Télécharger le guide exécutif (PDF)'],
  pdfLang: ['الدليل التنفيذي الأصلي باللغة الإنجليزية • 19 صفحة', 'Original English executive guide • 19 pages', 'Guide exécutif original en anglais • 19 pages'],
  learning: ['مسار التعلم', 'Learning pathway', 'Parcours pédagogique'],
  choose: ['مرّر إلى الأسفل لاستكشاف الدروس الثلاثة عشر بالترتيب، أو انتقل مباشرة إلى أي درس. تُحفظ اختباراتك المجتازة على هذا الجهاز.', 'Scroll down through all 13 lessons in order, or jump directly to any chapter. Passed checks are saved on this device.', 'Faites défiler les 13 leçons dans l’ordre ou accédez directement à un chapitre. Les contrôles réussis sont enregistrés sur cet appareil.'],
  contents: ['العودة إلى مسار التعلم', 'Back to the learning pathway', 'Retour au parcours pédagogique'],
  recap: ['خلاصة الدرس', 'What we learned in this chapter', 'Bilan de cette leçon'],
  scroll: ['واصل القراءة', 'Keep scrolling', 'Poursuivez la lecture'],
  prev: ['الدرس السابق', 'Previous lesson', 'Leçon précédente'],
  next: ['الدرس التالي', 'Next lesson', 'Leçon suivante'],
  learned: ['ماذا تعلمنا للتو؟', 'What did we just learn?', 'Que venons-nous d’apprendre ?'],
  about: ['ماذا سنتعلم الآن؟', 'What are we about to learn?', 'Qu’allons-nous apprendre ?'],
  startRecap: ['نبدأ من نقطة الصفر. سنربط التعلم بمشكلات العالم الحقيقي وبالعمل المشترك بين الشباب والباحثين والصناعة.', 'We begin at the start: connecting learning with real-world problems and collaboration among youth, researchers and industry.', 'Nous commençons au début : relier apprentissage, problèmes réels et collaboration entre jeunes, chercheurs et industrie.'],
  concepts: ['المبادئ الأساسية', 'Core learning principles', 'Principes essentiels'],
  challenge: ['تحدٍّ عملي', 'Hands-on challenge', 'Défi pratique'],
  knowledge: ['اختبر فهمك', 'Check your understanding', 'Vérifiez votre compréhension'],
  correct: ['إجابة صحيحة', 'Correct answer', 'Bonne réponse'],
  retry: ['حاول مرة أخرى', 'Try again', 'Réessayez'],
  retryMsg: ['راجع المبادئ أعلاه ثم اختر الإجابة التي تدعمها.', 'Review the principles above, then choose the answer they support.', 'Relisez les principes ci-dessus et choisissez la réponse correspondante.'],
  passed: ['تم اجتياز الاختبار', 'Check passed', 'Contrôle réussi'],
  scope: ['ملاحظة حول النطاق', 'Scope note', 'Note de portée'],
  nextPreview: ['ماذا سنتعلم بعد ذلك؟', 'What will we learn next?', 'Qu’apprendrons-nous ensuite ?'],
  complete: ['من التعلم إلى العمل', 'From learning to action', 'De l’apprentissage à l’action'],
  finalNext: ['اختر تحديًا محليًا، شكّل فريقًا، حدّد خطة اختبار آمن وشارك ما تعلمته مع المرشدين والمنظمين.', 'Choose a local challenge, form a team, define a safe test plan and share what you learned with mentors and organizers.', 'Choisissez un défi local, formez une équipe, définissez un plan d’essai sûr et partagez vos acquis avec les mentors et organisateurs.'],
  allDone: ['أتممت جميع اختبارات الدروس الثلاثة عشر!', 'You passed all 13 lesson checks!', 'Vous avez réussi les 13 contrôles !'],
  passedLabel: ['اختبارات مجتازة', 'checks passed', 'contrôles réussis'],
  art: ['رسم تعليمي تصوّري • النص الأصلي باللغة الإنجليزية', 'Conceptual teaching illustration • original artwork in English', 'Illustration pédagogique conceptuelle • texte original en anglais'],
  audio: ['الدليل الصوتي', 'Audio guide', 'Guide audio'],
  arVoice: ['استمع بالعربية', 'Listen in Arabic', 'Écouter en arabe'],
  frVoice: ['استمع بالفرنسية', 'Listen in French', 'Écouter en français'],
  enVoice: ['استمع بالإنجليزية · Samantha', 'Listen in English · Samantha', 'Écouter en anglais · Samantha'],
  pause: ['إيقاف مؤقت', 'Pause', 'Pause'],
  play: ['استئناف', 'Resume', 'Reprendre'],
  stop: ['إيقاف', 'Stop', 'Arrêter'],
  noVoice: ['لا يتوفر صوت لهذه اللغة على جهازك. النص متاح للقراءة. جرّب اختيار صوت آخر في إعدادات الجهاز.', 'No installed voice is available for this language. Read the transcript or try another device voice setting.', 'Aucune voix installée pour cette langue. Lisez la transcription ou essayez les réglages vocaux de l’appareil.'],
  voiceInfo: ['سامانثا للصوت الإنجليزي عند توفره، وصوت عربي مناسب للشرح بالعربية. يتوفر صوت فرنسي عند تثبيته على الجهاز.', 'Samantha is preferred for English; a matching English voice is the fallback. Arabic narration uses an installed Arabic voice, and French uses an installed French voice.', 'Samantha est privilégiée en anglais ; une voix anglaise de remplacement est possible. La narration arabe et française utilise les voix installées dans ces langues.'],
  speaking: ['قيد التشغيل', 'Playing', 'Lecture en cours'],
  paused: ['متوقف مؤقتًا', 'Paused', 'En pause'],
  finished: ['انتهى التشغيل', 'Playback ended', 'Lecture terminée'],
  voiceError: ['تعذر تشغيل الصوت. يمكنك قراءة النص أدناه.', 'Audio could not play. The transcript remains available below.', 'La lecture audio a échoué. La transcription reste disponible ci-dessous.'],
  transcript: ['النص الصوتي', 'Narration transcript', 'Transcription audio'],
  sources: ['مصادر المبادرة والمراجعة', 'Initiative sources and review', 'Sources et examen de l’initiative'],
  status: ['هذه مساهمة تعليمية مستقلة للمراجعة، مستوحاة من إعلان IoTDay 2027 في موريتانيا الذي شاركه روب فان كراننبورغ. لا يمثل المعرض إعلانًا رسميًا أو تأكيدًا للمشاركة أو الرعاية أو الاعتماد. الرسوم تصوّرات تعليمية. النص العربي بالفصحى والنص الفرنسي مسودتان للمراجعة اللغوية المحلية.', 'Independent educational contribution for review, inspired by the IoTDay 2027 Mauritania announcement shared by Rob van Kranenburg. Not an official announcement or confirmation of participation, sponsorship or adoption. Artwork is conceptual. The Modern Standard Arabic and French translations are drafts for local linguistic review.', 'Contribution pédagogique indépendante à examiner, inspirée de l’annonce IoTDay 2027 Mauritanie relayée par Rob van Kranenburg. Ni annonce officielle, ni confirmation de participation, de parrainage ou d’adoption. Illustrations conceptuelles. Les traductions en arabe standard moderne et en français sont à valider localement.'],
  contribution: ['مساهمة تعليمية داعمة من TA-14', 'Supporting educational contribution by TA-14', 'Contribution pédagogique de soutien de TA-14'],
  initiative: ['إعلان المبادرة المقدم للمراجعة', 'Initiative announcement supplied for review', 'Annonce de l’initiative fournie pour examen'],
  council: ['مجلس إنترنت الأشياء', 'IoT Council', 'IoT Council'],
  event: ['الموقع العالمي ليوم إنترنت الأشياء', 'Global IoT Day website', 'Site mondial IoT Day'],
  language: ['اللغة', 'Language', 'Langue'],
  reset: ['إعادة ضبط تقدمي', 'Reset my progress', 'Réinitialiser ma progression'],
  resetConfirm: ['هل تريد حذف تقدمك المحفوظ على هذا الجهاز؟', 'Clear your saved progress on this device?', 'Effacer votre progression enregistrée sur cet appareil ?'],
} satisfies Record<string, Localized>;

const KEY = 'ta14-iotday-mauritania-review-v1';
function shuffleChoices(length:number){
 const order=Array.from({length},(_,i)=>i);
 for(let i=length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[order[i],order[j]]=[order[j],order[i]]}
 return order;
}
const cleanIndex = (v: unknown): number => typeof v === 'number' && Number.isInteger(v) && v >= 0 && v < lessons.length ? v : 0;
const cleanLang = (v: unknown): Language => v === 'en' || v === 'fr' || v === 'ar' ? v : 'ar';
function B({ value, lang, className = '' }: { value: Localized; lang: Language; className?: string }) {
  return <span className={className}><span lang={lang} dir={lang === 'ar' ? 'rtl' : 'ltr'}>{tr(value,lang)}</span>{lang !== 'en' && <small className={s.translation} lang="en" dir="ltr">{tr(value,'en')}</small>}</span>;
}

type AudioState = { index: number; lang: Language; status: 'idle'|'speaking'|'paused'; name: string; message: Localized | null };
const EMPTY_AUDIO: AudioState = {index:-1,lang:'ar',status:'idle',name:'',message:null};
const chapterId = (i:number) => 'chapter-'+String(i+1).padStart(2,'0');
function narrationText(index:number,l:Language){
 const lesson=lessons[index];
 return [tr(lesson.title,l),tr(copy.learned,l),tr(index?lessons[index-1].recap:copy.startRecap,l),tr(copy.about,l),tr(lesson.intro,l),...lesson.points.map(p=>tr(p,l)),tr(copy.challenge,l),tr(lesson.exercise,l),tr(copy.recap,l),tr(lesson.recap,l),tr(copy.nextPreview,l),tr(index<lessons.length-1?lessons[index+1].intro:copy.finalNext,l)].join('\n\n');
}
function useNarration(){
 const [audio,setAudio]=useState<AudioState>(EMPTY_AUDIO);
 const current=useRef<SpeechSynthesisUtterance|null>(null);
 const voices=useRef<SpeechSynthesisVoice[]>([]);
 useEffect(()=>{
   if(!('speechSynthesis' in window))return;
   const synth=window.speechSynthesis;
   const refresh=()=>{voices.current=synth.getVoices()};
   refresh();synth.addEventListener('voiceschanged',refresh);
   return ()=>{current.current=null;synth.cancel();synth.removeEventListener('voiceschanged',refresh)};
 },[]);
 const stop=()=>{
   current.current=null;
   if('speechSynthesis' in window)window.speechSynthesis.cancel();
   setAudio(EMPTY_AUDIO);
 };
 const start=(index:number,l:Language)=>{
   stop();
   const initial:AudioState={index,lang:l,status:'idle',name:'',message:null};
   if(!('speechSynthesis' in window)||typeof SpeechSynthesisUtterance==='undefined'){setAudio({...initial,message:copy.noVoice});return}
   const synth=window.speechSynthesis;
   const available=synth.getVoices();
   const list=available.length?available:voices.current;
   const voice=(l==='en'?list.find(v=>v.name.toLowerCase()==='samantha'&&v.lang.toLowerCase().startsWith('en')):undefined)||list.find(v=>v.lang.toLowerCase().split('-')[0]===l);
   if(!voice){setAudio({...initial,message:copy.noVoice});return}
   // Separate short utterances preserve longer chapter narration on engines
   // that truncate lengthy speech requests. Only one chapter can own playback.
   const chunks=narrationText(index,l).replace(/(?:\.\s*){2,}|…+|[·•]/g,' ').split(/\n+/).flatMap(paragraph=>{
     const words=paragraph.trim().split(/\s+/);const parts:string[]=[];let part='';
     for(const word of words){if(part&&part.length+word.length+1>180){parts.push(part);part=''}part+=(part?' ':'')+word}
     if(part)parts.push(part);return parts.filter(p=>/[\p{L}\p{N}]/u.test(p));
   });
   const playing:AudioState={...initial,name:voice.name,status:'speaking'};
   const speakPart=(n:number)=>{
     if(n>=chunks.length){current.current=null;setAudio({...playing,status:'idle'});return}
     const u=new SpeechSynthesisUtterance(chunks[n]);u.voice=voice;u.lang=voice.lang;u.rate=.85;u.pitch=1;
     u.onend=()=>{if(current.current===u)speakPart(n+1)};
     u.onerror=()=>{if(current.current===u){current.current=null;setAudio({...playing,status:'idle',message:copy.voiceError})}};
     current.current=u;
     try{synth.speak(u)}catch{current.current=null;setAudio({...playing,status:'idle',message:copy.voiceError})}
   };
   setAudio(playing);speakPart(0);
 };
 const toggle=()=>{if(!current.current)return;if(audio.status==='speaking'){window.speechSynthesis.pause();setAudio(a=>({...a,status:'paused'}))}else if(audio.status==='paused'){window.speechSynthesis.resume();setAudio(a=>({...a,status:'speaking'}))}};
 return {audio,start,stop,toggle};
}
type NarrationController=ReturnType<typeof useNarration>;
function Narrator({lessonIndex,lang,controller}:{lessonIndex:number;lang:Language;controller:NarrationController}){
 const {audio,start,stop,toggle}=controller;
 const mine=audio.index===lessonIndex;
 return <section className={s.narrator} aria-label={tr(copy.audio,lang)+' '+String(lessonIndex+1)}>
   <div className={s.audioHead}><div className={s.audioIcon} aria-hidden="true">◉</div><div><strong><span lang="en" dir="ltr">Samantha</span> <span className={s.audioSub}>· {tr(copy.audio,lang)}</span></strong><p><B value={copy.voiceInfo} lang={lang}/></p></div></div>
   <div className={s.audioControls}>
     {(['ar','en','fr'] as Language[]).map(l=><button key={l} className={s.smallButton} onClick={()=>start(lessonIndex,l)} aria-pressed={mine&&audio.lang===l&&audio.status!=='idle'}><span lang={l} dir={l==='ar'?'rtl':'ltr'}>{l==='ar'?'استمع بالعربية':l==='en'?'Listen in English · Samantha':'Écouter en français'}</span></button>)}
     {mine&&audio.status!=='idle'&&<><button className={s.smallButton} onClick={toggle}>{tr(audio.status==='speaking'?copy.pause:copy.play,lang)}</button><button className={s.smallButton} onClick={stop}>{tr(copy.stop,lang)}</button></>}
   </div>
   <div className={s.audioStatus} aria-live="polite">{mine&&audio.name&&<p><span dir="ltr">{audio.name}</span> · {tr(audio.status==='speaking'?copy.speaking:audio.status==='paused'?copy.paused:copy.finished,lang)}</p>}{mine&&audio.message&&<B value={audio.message} lang={lang}/>}</div>
   <details><summary><B value={copy.transcript} lang={lang}/></summary><div className={s.transcripts}>{(['ar','en',...(lang==='fr'?['fr']:[])] as Language[]).map(l=><div key={l}><h4 lang={l} dir={l==='ar'?'rtl':'ltr'}>{l==='ar'?'العربية':l==='en'?'English':'Français'}</h4><p lang={l} dir={l==='ar'?'rtl':'ltr'}>{narrationText(lessonIndex,l)}</p></div>)}</div></details>
 </section>
}

 
const labCases = [
 {title:['إدارة المياه','Water management','Gestion de l’eau'], metric:['مستوى الخزان (%)','Tank level (%)','Niveau du réservoir (%)'], low:25, high:80, initial:15, action:['تحقق من المستوى والتسرب قبل تشغيل المضخة','Verify level and leaks before requesting pump operation','Vérifier le niveau et les fuites avant de demander le pompage']},
 {title:['الزراعة الذكية','Smart agriculture','Agriculture intelligente'], metric:['رطوبة التربة (%)','Soil moisture (%)','Humidité du sol (%)'],low:30,high:65,initial:20,action:['تحقق من الحساس واحتياجات المحصول قبل الري','Check the sensor and crop needs before irrigation','Vérifier le capteur et les besoins de la culture avant irrigation']},
 {title:['مصايد الأسماك','Fisheries','Pêche'],metric:['درجة حرارة التخزين (°C)','Storage temperature (°C)','Température de stockage (°C)'],low:0,high:4,initial:8,action:['تحقق من درجة الحرارة وسجل التبريد وأبلغ المسؤول','Verify temperature and cooling records and notify the responsible operator','Vérifier la température et les relevés de froid puis prévenir le responsable']},
 {title:['التعدين المسؤول','Responsible mining','Mines responsables'],metric:['مؤشر الاهتزاز الافتراضي','Simulated vibration index','Indice vibratoire simulé'],low:0,high:40,initial:70,action:['تحقق من القياس واطلب فحص المعدات وفق إجراءات السلامة','Verify the reading and request equipment inspection under safety procedures','Vérifier la mesure et demander une inspection selon les procédures de sécurité']}
] satisfies {title:Localized;metric:Localized;low:number;high:number;initial:number;action:Localized}[];
function VirtualLab({item,lang}:{item:typeof labCases[number];lang:Language}){
 const [value,setValue]=useState(item.initial);
 const [reference,setReference]=useState(Math.min(100,item.initial+5));
 const tolerance=2;
 const discrepancy=Math.abs(value-reference);
 const agreed=discrepancy<=tolerance;
 const [verified,setVerified]=useState(false);
 const [decision,setDecision]=useState(false);
 const abnormal=value<item.low||value>item.high;
 return <section className={s.exercise}><h3><B value={item.title} lang={lang}/></h3>
 <p><B value={['١. غيّر القراءة الافتراضية.','1. Change the simulated reading.','1. Modifiez la mesure simulée.']} lang={lang}/></p>
 <label><B value={item.metric} lang={lang}/> <output dir="ltr">{value}</output><input style={{display:'block',width:'100%'}} type="range" min={0} max={item.title[1]==='Fisheries'?20:100} value={value} onChange={e=>{setValue(Number(e.target.value));setVerified(false);setDecision(false)}}/></label>
 <p><B value={['النطاق التعليمي الافتراضي','Illustrative teaching range','Plage pédagogique fictive']} lang={lang}/> <span dir="ltr">{item.low}–{item.high}</span></p>
 <p role="status"><B value={abnormal?['خارج النطاق','Outside range','Hors plage']:['داخل النطاق','Within range','Dans la plage']} lang={lang}/></p>
 <p><B value={['٢. اضبط قراءة مرجعية افتراضية مستقلة وقارنها بالقراءة الأولى.','2. Adjust an independent simulated reference reading and compare it with the first reading.','2. Réglez une mesure de référence simulée indépendante et comparez-la à la première.']} lang={lang}/></p>
 <label><B value={['القراءة المرجعية','Reference reading','Mesure de référence']} lang={lang}/> <output dir="ltr">{reference}</output><input style={{display:'block',width:'100%'}} type="range" min={0} max={item.title[1]==='Fisheries'?20:100} value={reference} onChange={e=>{setReference(Number(e.target.value));setVerified(false);setDecision(false)}}/></label>
 <p><B value={['الفرق المطلق / حد الاختلاف التعليمي الافتراضي','Absolute difference / illustrative discrepancy tolerance','Écart absolu / tolérance pédagogique fictive']} lang={lang}/> <strong dir="ltr">{discrepancy} / {tolerance}</strong></p>
 <button className={s.smallButton} onClick={()=>{setVerified(true);setDecision(false)}}>{tr(['قارن القراءتين','Compare readings','Comparer les mesures'],lang)}</button>
 {verified&&<p role="status"><B value={agreed?['القراءتان متقاربتان في هذا التمرين؛ لا يثبت ذلك دقة المعايرة.','The readings agree within this exercise tolerance; this does not establish calibration accuracy.','Les mesures concordent dans la tolérance de l’exercice ; cela ne prouve pas l’exactitude de l’étalonnage.']:['القراءتان مختلفتان: تحقق من السبب قبل اتخاذ القرار.','Readings disagree: investigate before making a decision.','Les mesures divergent : recherchez la cause avant toute décision.']} lang={lang}/></p>}
 <p><B value={['٣. افحص القرار المقترح.','3. Examine the proposed response.','3. Examinez la réponse proposée.']} lang={lang}/></p>
 <button className={s.smallButton} onClick={()=>setDecision(true)}>{tr(['عرض القرار','Examine response','Examiner la réponse'],lang)}</button>
 {decision&&<p role="status"><B value={!verified?['انتظر: لم يتم التحقق من القراءة.','HOLD: the reading has not been checked.','ATTENTE : mesure non vérifiée.']:!agreed?['انتظر: القراءة المرجعية لا تتفق مع قراءة الحساس.','HOLD: the reference and sensor readings disagree.','ATTENTE : désaccord entre référence et capteur.']:abnormal?item.action:['استمر في المراقبة؛ لا تثبت القراءة وحدها السلامة.','Continue monitoring; one reading alone does not establish safety.','Poursuivre la surveillance ; une mesure seule ne prouve pas la sécurité.']} lang={lang}/></p>}
 </section>
}

function IoTBuild({lang}:{lang:Language}){
 const [sensor,setSensor]=useState('temperature');
 const [threshold,setThreshold]=useState(30);
 const [reading,setReading]=useState(35);
 const [connected,setConnected]=useState(false);
 const [tested,setTested]=useState(false);
 const unit=sensor==='temperature'?'°C':'%';
 const [answer,setAnswer]=useState(-1);
 const change=()=>{setTested(false);setAnswer(-1)};
 return <section className={s.exercise}><h3><B value={['ابنِ نظام إنترنت الأشياء الأول','Build your first IoT system','Construisez votre premier système IoT']} lang={lang}/></h3>
 <p><B value={['١. اختر حساساً افتراضياً.','1. Choose a virtual sensor.','1. Choisissez un capteur virtuel.']} lang={lang}/></p>
 <select value={sensor} onChange={e=>{setSensor(e.target.value);setConnected(false);change()}}><option value="temperature">{tr(['درجة الحرارة','Temperature (°C)','Température (°C)'],lang)}</option><option value="moisture">{tr(['الرطوبة','Moisture (%)','Humidité (%)'],lang)}</option></select>
 <p><B value={['٢. اربط الحساس بمستقبل افتراضي.','2. Connect the sensor to a virtual receiver.','2. Connectez le capteur à un récepteur virtuel.']} lang={lang}/></p>
 <button className={s.smallButton} onClick={()=>{setConnected(v=>!v);change()}} aria-pressed={connected}>{tr(connected?['متصل','Connected','Connecté']:['اتصال','Connect','Connecter'],lang)}</button>
 <p><B value={['٣. حدد عتبة التنبيه وغيّر القراءة.','3. Set an alert threshold and vary the reading.','3. Réglez le seuil d’alerte et modifiez la mesure.']} lang={lang}/></p>
 <label>{tr(['العتبة','Threshold','Seuil'],lang)} <output dir="ltr">{threshold} {unit}</output><input style={{display:'block',width:'100%'}} type="range" min={0} max={100} value={threshold} onChange={e=>{setThreshold(Number(e.target.value));change()}}/></label>
 <label>{tr(['القراءة','Reading','Mesure'],lang)} <output dir="ltr">{reading} {unit}</output><input style={{display:'block',width:'100%'}} type="range" min={0} max={100} value={reading} onChange={e=>{setReading(Number(e.target.value));change()}}/></label>
 <pre className={s.logic} dir="ltr">{'IF sensor disconnected: NO DATA\nELSE IF reading > threshold: ALERT\nELSE: LOG READING\n// No automatic actuation'}</pre>
 <button className={s.smallButton} onClick={()=>setTested(true)}>{tr(['اختبر النظام','Test system','Tester le système'],lang)}</button>
 {tested&&<p role="status"><B value={!connected?['لا توجد بيانات: الحساس غير متصل.','No data: sensor disconnected.','Aucune donnée : capteur déconnecté.']:reading>threshold?['تنبيه: القراءة أعلى من العتبة.','Alert: reading exceeds threshold.','Alerte : mesure supérieure au seuil.']:['لا تنبيه: القراءة لا تتجاوز العتبة.','No alert: reading does not exceed threshold.','Pas d’alerte : mesure sous le seuil ou égale.']} lang={lang}/></p>}
 <p><B value={['٤. هل يسمح التنبيه وحده بتشغيل جهاز حقيقي؟','4. Does an alert alone authorize a real actuator?','4. Une alerte seule autorise-t-elle un actionneur réel ?']} lang={lang}/></p>
 {([['نعم، دائماً','Yes, always','Oui, toujours'],['لا، يلزم التحقق والصلاحية وضوابط السلامة','No, verification, authority and safeguards are required','Non, vérification, autorité et protections sont nécessaires'],['نعم، إذا كانت القراءة مرتفعة','Yes, if the reading is high','Oui, si la mesure est élevée']] satisfies Localized[]).map((v,i)=><button key={i} className={s.smallButton} aria-pressed={answer===i} onClick={()=>setAnswer(i)}>{tr(v,lang)}</button>)}
 {answer>=0&&<p role="status"><B value={answer===1?['صحيح: التنبيه ليس إذناً.','Correct: an alert is not authorization.','Exact : une alerte n’est pas une autorisation.']:['حاول مجدداً: افصل القياس عن صلاحية التنفيذ.','Try again: distinguish measurement from execution authority.','Réessayez : distinguez mesure et autorité d’exécution.']} lang={lang}/></p>}
 </section>
}

function PracticalLabs({lang}:{lang:Language}){return <section id="virtual-labs" className={s.lesson}><h2><B value={['مختبرات افتراضية','Virtual practical laboratories','Laboratoires pratiques virtuels']} lang={lang}/></h2><p><B value={['تمارين تعليمية بدون أجهزة. جميع القراءات والحدود افتراضية وليست تعليمات تشغيل.','Hardware-free exercises. All readings and thresholds are fictional teaching examples, not operating instructions.','Exercices sans matériel. Toutes les mesures et limites sont fictives et ne constituent pas des consignes opérationnelles.']} lang={lang}/></p>{labCases.map((item,i)=><VirtualLab key={i} item={item} lang={lang}/>)}<IoTBuild lang={lang}/></section>}


const scenarios = [
 {q:['يشير حساس الخزان إلى انخفاض المستوى، لكن سجله قديم. ما الخطوة الأولى؟','A tank sensor reports a low level, but its timestamp is stale. What comes first?','Un capteur indique un niveau bas, mais son horodatage est ancien. Quelle est la première étape ?'], choices:[['تشغيل المضخة فوراً','Start the pump immediately','Démarrer la pompe immédiatement'],['التحقق من قراءة حديثة ومصدر مستقل','Check a fresh reading against an independent source','Vérifier une mesure récente avec une source indépendante'],['تجاهل جميع الحساسات','Ignore all sensors','Ignorer tous les capteurs']], correct:1, why:['البيانات القديمة لا تثبت الحالة الحالية.','Stale data does not establish the current condition.','Une donnée ancienne ne prouve pas l’état actuel.']},
 {q:['تختلف قراءتان لحرارة مخزن الأسماك. كيف تتصرف؟','Two fish storage temperature readings disagree. What should you do?','Deux mesures de température du stockage de poissons divergent. Que faire ?'],choices:[['اختر القراءة الأقل','Choose the lower reading','Choisir la mesure la plus basse'],['احسب المتوسط واعتبره حقيقة','Average them and assume it is true','Calculer la moyenne et la considérer vraie'],['افحص المعايرة والموقع والتوقيت وأبلغ المسؤول','Check calibration, location and timing; notify the operator','Vérifier étalonnage, emplacement et heure ; prévenir le responsable']],correct:2,why:['الاختلاف يحتاج إلى تحقيق وليس إخفاء.','Disagreement requires investigation, not concealment.','La divergence exige une investigation, pas sa dissimulation.']},
 {q:['يتوقع نموذج اهتزاز عطلاً في المنجم. هل يثبت وقوعه؟','A vibration model predicts a mining equipment failure. Does this prove it occurred?','Un modèle vibratoire prédit une panne minière. Cela prouve-t-il qu’elle a eu lieu ?'],choices:[['لا، افحص الأدلة واتبع إجراءات السلامة','No; examine evidence and follow safety procedures','Non ; examiner les preuves et suivre les procédures de sécurité'],['نعم، كل توقع حقيقة','Yes, every prediction is a fact','Oui, toute prédiction est un fait'],['نعم، إذا كان النموذج سريعاً','Yes, if the model is fast','Oui, si le modèle est rapide']],correct:0,why:['التوقع ليس نتيجة مادية مثبتة.','A prediction is not a verified physical outcome.','Une prédiction n’est pas un résultat physique vérifié.']},
 {q:['انقطع الاتصال أثناء الري. ما الذي يجب تسجيله؟','Connectivity fails during irrigation. What must be recorded?','La connexion échoue pendant l’irrigation. Que faut-il enregistrer ?'],choices:[['اعتبر المهمة مكتملة','Mark the task complete','Marquer la tâche terminée'],['سجل الانقطاع والحالة غير المعروفة وتحقق قبل الاستئناف','Record interruption and unknown state; verify before resuming','Enregistrer l’interruption et l’état inconnu ; vérifier avant reprise'],['احذف سجل المهمة','Delete the task record','Supprimer le journal de la tâche']],correct:1,why:['انقطاع الاتصال لا يثبت توقف التنفيذ أو اكتماله.','Lost connectivity proves neither execution stopped nor completion.','La perte de connexion ne prouve ni arrêt ni achèvement.']},
 {q:['في محاكاة، قرأ حساس الرطوبة ٢٢٪ والمرجع ٢٧٪. حد الفرق التعليمي نقطتان مئويتان. ما الاستنتاج؟','In a simulation, the moisture sensor reads 22% and the reference 27%. The teaching tolerance is two percentage points. What follows?','En simulation, le capteur d’humidité indique 22 % et la référence 27 %. La tolérance pédagogique est de deux points de pourcentage. Quelle conclusion ?'],choices:[['الفرق ٥ نقاط؛ أوقف القرار حتى التحقيق','Difference: 5 points; hold the decision pending investigation','Écart : 5 points ; suspendre la décision en attendant l’enquête'],['الفرق ٢؛ القراءتان متوافقتان','Difference: 2; readings agree','Écart : 2 ; mesures concordantes'],['المتوسط ٢٤٫٥٪ يثبت دقة الحساسين','An average of 24.5% proves both sensors are accurate','Une moyenne de 24,5 % prouve l’exactitude des deux capteurs']],correct:0,why:['٢٧ ناقص ٢٢ يساوي ٥، وهو أكبر من ٢. المتوسط لا يحل الاختلاف.','27 minus 22 equals 5, which exceeds 2. Averaging does not resolve the discrepancy.','27 moins 22 vaut 5, supérieur à 2. La moyenne ne résout pas la divergence.']},
 {q:['في تمرين روبوتي، أُرسلت عشرة أوامر؛ تأكد تنفيذ سبعة فقط. ما نسبة التنفيذ المؤكد؟','In a robotics exercise, ten commands were issued; only seven executions were independently confirmed. What is the confirmed execution rate?','Dans un exercice robotique, dix commandes sont émises ; seules sept exécutions sont confirmées indépendamment. Quel est le taux confirmé ?'],choices:[['١٠٠٪ لأن جميع الأوامر أُرسلت','100% because all commands were sent','100 % car toutes les commandes ont été émises'],['٣٠٪ لأن ثلاث حالات غير مؤكدة','30% because three cases are unconfirmed','30 % car trois cas ne sont pas confirmés'],['٧٠٪؛ تظل الحالات الثلاث غير محسومة','70%; the three remaining cases are unresolved','70 % ; les trois cas restants ne sont pas résolus']],correct:2,why:['٧ من ١٠ تساوي ٧٠٪. لا يعني غياب التأكيد أن الأوامر الثلاثة فشلت أو نجحت.','7 out of 10 is 70%. Lack of confirmation does not establish whether the other three succeeded or failed.','7 sur 10 font 70 %. L’absence de confirmation ne prouve ni réussite ni échec des trois autres.']}
] satisfies {q:Localized;choices:Localized[];correct:number;why:Localized}[];
function AdvancedChecks({lang}:{lang:Language}){
 const [answers,setAnswers]=useState<Record<number,number>>({});
 const [order,setOrder]=useState<number[][]>(scenarios.map(v=>v.choices.map((_,i)=>i)));
 useEffect(()=>setOrder(scenarios.map(v=>shuffleChoices(v.choices.length))),[]);
 const score=scenarios.filter((v,i)=>answers[i]===v.correct).length;
 return <section className={s.lesson} id="advanced-checks"><h2><B value={['تحديات تطبيقية متقدمة','Advanced scenario challenges','Défis pratiques avancés']} lang={lang}/></h2><p aria-live="polite">{score} / {scenarios.length}</p>{scenarios.map((v,i)=><section key={i} className={s.quiz}><h3><B value={v.q} lang={lang}/></h3><div className={s.answers}>{order[i].map(j=><button key={j} className={s.answer+(answers[i]===j?(j===v.correct?' '+s.isCorrect:' '+s.isWrong):'')} aria-pressed={answers[i]===j} onClick={()=>setAnswers(a=>({...a,[i]:j}))}><B value={v.choices[j]} lang={lang}/></button>)}</div>{answers[i]!==undefined&&<p role="status"><strong>{tr(answers[i]===v.correct?copy.correct:copy.retry,lang)}. </strong><B value={v.why} lang={lang}/></p>}</section>)}<button className={s.smallButton} onClick={()=>{setAnswers({});setOrder(scenarios.map(v=>shuffleChoices(v.choices.length)))}}>{tr(['أعد التحديات','Retry challenges','Recommencer les défis'],lang)}</button></section>
}

const expertTopics = [
 {title:['المياه والزراعة','Water and agriculture','Eau et agriculture'],question:['كيف نختبر حساسًا منخفض التكلفة في ظروف محلية مختلفة؟','How can we test a low-cost sensor under different local conditions?','Comment tester un capteur abordable dans différentes conditions locales ?']},
 {title:['مصايد الأسماك وسلاسل التبريد','Fisheries and cold chains','Pêche et chaînes du froid'],question:['كيف نكتشف البيانات المتضاربة قبل اتخاذ قرار؟','How can we identify conflicting data before making a decision?','Comment détecter des données contradictoires avant de décider ?']},
 {title:['الروبوتات والتعدين المسؤول','Robotics and responsible mining','Robotique et mines responsables'],question:['كيف نثبت أن الروبوت لن ينفذ أمرًا غير مصرح به؟','How can we demonstrate that a robot will not execute an unauthorized command?','Comment démontrer qu’un robot n’exécutera pas une commande non autorisée ?']},
 {title:['الذكاء الاصطناعي والاتصال','AI and connectivity','IA et connectivité'],question:['كيف يستمر التعلم والعمل عند انقطاع الاتصال؟','How can learning and work continue when connectivity is interrupted?','Comment continuer à apprendre et à travailler en cas de coupure de connexion ?']}
] satisfies {title:Localized; question:Localized}[];

function downloadText(filename:string,content:string){
 const url=URL.createObjectURL(new Blob(['\uFEFF',content],{type:'text/plain;charset=utf-8'}));
 const link=document.createElement('a');link.href=url;link.download=filename;document.body.appendChild(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);
}

function downloadWorkbook(lang:Language){
 const local=(v:Localized)=>tr(v,lang);
 const lines=['IoTDay 2027 · Mauritania',local(copy.review),local(copy.status),'',local(['كراسة التعلم دون إنترنت — ١٣ درساً','Offline workbook — 13 lessons','Cahier hors ligne — 13 leçons']),''];
 lessons.forEach((lesson,i)=>lines.push('── '+(i+1)+'. '+local(lesson.title)+' ──',local(lesson.intro),...lesson.points.map((v,j)=>(j+1)+'. '+local(v)),local(copy.challenge)+': '+local(lesson.exercise),local(copy.knowledge)+': '+local(lesson.quiz),...lesson.choices.map((v,j)=>String.fromCharCode(65+j)+'. '+local(v)),local(copy.recap)+': '+local(lesson.recap),local(copy.scope)+': '+local(lesson.note),''));
 lines.push(local(['مختبرات افتراضية — ورقة عمل','Virtual labs — worksheet','Laboratoires virtuels — fiche de travail']),local(['جميع الأرقام أمثلة تعليمية وليست حدود تشغيل.','All numbers are fictional teaching examples, not operating limits.','Tous les chiffres sont fictifs et ne sont pas des limites opérationnelles.']),'');
 labCases.forEach(item=>lines.push(local(item.title),local(item.metric)+': '+item.initial+'; '+local(['النطاق الافتراضي','Fictional range','Plage fictive'])+': '+item.low+'–'+item.high,local(['جرب قراءة مرجعية أعلى بخمس وحدات ثم قراءة مساوية. احسب الفرق المطلق. هل يتجاوز ٢؟ هل يلزم الانتظار؟','Try a reference reading five units higher, then an equal reading. Calculate the absolute difference. Does it exceed 2? Is a HOLD required?','Essayez une référence supérieure de cinq unités, puis égale. Calculez l’écart absolu. Dépasse-t-il 2 ? Faut-il attendre ?']),local(item.action),''));
 lines.push(local(['تحدي بناء نظام إنترنت الأشياء','IoT build challenge','Défi de construction IoT']),local(['ارسم حساسًا ومستقبلاً وقاعدة تنبيه. اختبر قراءة أعلى من العتبة، ثم افصل الاتصال. اشرح لماذا لا يسمح التنبيه وحده بالتنفيذ.','Draw a sensor, receiver and alert rule. Test a reading above the threshold, then disconnect the link. Explain why an alert alone cannot authorize actuation.','Dessinez un capteur, un récepteur et une règle d’alerte. Testez une mesure au-dessus du seuil puis coupez la liaison. Expliquez pourquoi une alerte seule ne permet pas l’actionnement.']),'',local(['تحديات تطبيقية متقدمة','Advanced scenario challenges','Défis pratiques avancés']));
 scenarios.forEach((v,i)=>lines.push((i+1)+'. '+local(v.q),...v.choices.map((c,j)=>String.fromCharCode(65+j)+'. '+local(c)),''));
 lines.push(local(['مفتاح الإجابات — راجعه بعد المحاولة','Answer key — review after attempting','Corrigé — à consulter après avoir essayé']));
 lessons.forEach((v,i)=>lines.push((i+1)+'. '+String.fromCharCode(65+v.answer)+' — '+local(v.feedback)));
 lines.push(local(['إجابات التحديات المتقدمة','Advanced challenge answers','Réponses aux défis avancés']));
 scenarios.forEach((v,i)=>lines.push((i+1)+'. '+String.fromCharCode(65+v.correct)+' — '+local(v.why)));
 lines.push('',local(['التحضير لجلسة مع خبير (مقترحة)','Prepare for an expert session (proposed)','Préparer une séance avec un expert (proposée)']));
 expertTopics.forEach(v=>lines.push(local(v.title)+': '+local(v.question)));
 lines.push(local(['حدد المشكلة، والدليل المطلوب، وسؤالًا للخبير. شاركها مع المنظمين إذا رغبت.','Identify your problem, evidence needed and a question for an expert. Share with organizers if you choose.','Définissez votre problème, les preuves nécessaires et une question à un expert. Partagez avec les organisateurs si vous le souhaitez.']));
 downloadText('IoTDay-2027-Mauritania-workbook-'+lang+'.txt',lines.join('\n'));
}

function ExpertLearning({lang}:{lang:Language}){
 const [topic,setTopic]=useState(0);
 const [question,setQuestion]=useState('');
 const [project,setProject]=useState('');
 const chosen=expertTopics[topic];
 const label=(v:Localized)=>tr(v,lang);
 const save=()=>downloadText('IoTDay-2027-Mauritania-mentor-preparation-'+lang+'.txt',['IoTDay 2027 · Mauritania',label(['تحضير مقترح لجلسة مع خبير','Proposed expert-session preparation','Préparation d’une séance proposée avec un expert']),label(chosen.title),label(['المشروع أو المشكلة','Project or problem','Projet ou problème'])+': '+project,label(['سؤالي للخبير','My question for an expert','Ma question à un expert'])+': '+question,label(['سؤال للنقاش','Discussion starter','Question pour lancer la discussion'])+': '+label(chosen.question)].join('\n'));
 return <section id="expert-learning" className={s.lesson}>
 <h2><B value={['التعلم مع الخبراء والمرشدين','Learn with experts and mentors','Apprendre avec les experts et mentors']} lang={lang}/></h2>
 <p><B value={['مسار مقترح بالتعاون مع المنظمين المحليين: ندوات مباشرة، تسجيلات تعليمية بعد الموافقة على نشرها، وتوجيه للمشاريع. لا توجد مواعيد أو مشاركة خبراء مؤكدة حتى الآن.','A proposed pathway with local organizers: live webinars, recordings where publication is agreed, and project mentoring. No dates or expert participation are confirmed yet.','Parcours proposé avec les organisateurs locaux : webinaires en direct, enregistrements avec accord de publication et mentorat de projet. Aucune date ni participation d’expert n’est encore confirmée.']} lang={lang}/></p>
 <div className={s.bridge}>
 <div className={s.bridgeCard}><h3><B value={['قبل الجلسة','Before a session','Avant la séance']} lang={lang}/></h3><p><B value={['أكمل مختبرًا افتراضيًا وحدد نتيجة لم تتوقعها.','Complete a virtual lab and identify one result you did not expect.','Terminez un laboratoire virtuel et identifiez un résultat inattendu.']} lang={lang}/></p></div>
 <div className={s.bridgeCard}><h3><B value={['بعد الجلسة','After a session','Après la séance']} lang={lang}/></h3><p><B value={['راجع فرضيتك، خطط لاختبار آمن، وسجّل ما تغير في فهمك.','Revise your hypothesis, plan a safe test and record what changed in your understanding.','Révisez votre hypothèse, planifiez un essai sûr et notez ce qui a changé dans votre compréhension.']} lang={lang}/></p></div>
 </div>
 <div className={s.exercise}>
 <h3><B value={['حضّر سؤالًا للمرشد','Prepare a mentor question','Préparer une question au mentor']} lang={lang}/></h3>
 <label className={s.field}>{label(['اختر المجال','Choose a field','Choisissez un domaine'])}<select value={topic} onChange={e=>setTopic(Number(e.target.value))}>{expertTopics.map((v,i)=><option value={i} key={i}>{label(v.title)}</option>)}</select></label>
 <p><B value={chosen.question} lang={lang}/></p>
 <label className={s.field}>{label(['مشروعي أو المشكلة المحلية','My project or local problem','Mon projet ou problème local'])}<textarea rows={3} maxLength={500} value={project} onChange={e=>setProject(e.target.value)}/></label>
 <label className={s.field}>{label(['سؤالي للخبير','My question for an expert','Ma question à un expert'])}<textarea rows={3} maxLength={500} value={question} onChange={e=>setQuestion(e.target.value)}/></label>
 <button className={s.smallButton} disabled={!project.trim()||!question.trim()} onClick={save}>{label(['تحميل ورقة التحضير','Download preparation sheet','Télécharger la fiche de préparation'])}</button>
 <p><B value={['لا تُرسل البيانات إلى أي جهة. يمكنك مشاركة الورقة بنفسك مع المنظمين.','Nothing is submitted or sent. You can share the downloaded sheet yourself with organizers.','Aucune donnée n’est envoyée. Vous pouvez partager la fiche téléchargée vous-même avec les organisateurs.']} lang={lang}/></p>
 </div>
 </section>
}

export default function Showroom(){
 const [lite,setLite]=useState(false);
 const [lang,setLang]=useState<Language>('ar');
 const [active,setActive]=useState(0);
 const [passed,setPassed]=useState<number[]>([]);
 const [ready,setReady]=useState(false);
 const [selected,setSelected]=useState<Record<number,number>>({});
 const [order,setOrder]=useState<number[][]>(lessons.map(v=>v.choices.map((_,i)=>i)));
 const controller=useNarration();
 useEffect(()=>{
   try{const raw=localStorage.getItem(KEY);if(raw){const saved=JSON.parse(raw);setLite(saved.lite===true);setLang(cleanLang(saved.lang));setActive(cleanIndex(saved.active));setPassed(Array.isArray(saved.passed)?[...new Set<number>((saved.passed as unknown[]).filter((n:unknown):n is number=>typeof n==='number'&&Number.isInteger(n)&&n>=0&&n<lessons.length))]:[])}}catch{/* optional persistence */}
   const params=new URLSearchParams(window.location.search);
   if(params.get('lite')==='1')setLite(true);
   else if(params.get('lite')==='0')setLite(false);
   else if((navigator as Navigator & {connection?:{saveData?:boolean}}).connection?.saveData)setLite(true);
   setOrder(lessons.map(v=>shuffleChoices(v.choices.length)));
   setReady(true);
 },[]);
 useEffect(()=>{if(ready)try{localStorage.setItem(KEY,JSON.stringify({lang,active,passed,lite}))}catch{/* optional persistence */}},[ready,lang,active,passed,lite]);
 // Track the chapter being read without hiding or replacing any of the other chapters.
 useEffect(()=>{
   if(!ready)return;
   let frame=0;
   const update=()=>{
     frame=0;
     const offset=Math.min(window.innerHeight*.33,260);
     let current=-1;
     for(let i=0;i<lessons.length;i++){
       const chapter=document.getElementById(chapterId(i));
       if(chapter&&chapter.getBoundingClientRect().top<=offset)current=i;
       else break;
     }
     if(current>=0)setActive(n=>n===current?n:current);
   };
   const onScroll=()=>{if(!frame)frame=requestAnimationFrame(update)};
   window.addEventListener('scroll',onScroll,{passive:true});
   window.addEventListener('resize',onScroll);
   return()=>{window.removeEventListener('scroll',onScroll);window.removeEventListener('resize',onScroll);if(frame)cancelAnimationFrame(frame)};
 },[ready]);
 const selectAnswer=(index:number,i:number)=>{setSelected(p=>({...p,[index]:i}));if(i===lessons[index].answer)setPassed(p=>p.includes(index)?p:[...p,index])};
 const progress=Math.round(passed.length/lessons.length*100);
 const reset=()=>{if(window.confirm(tr(copy.resetConfirm,lang))){setPassed([]);setSelected({});setActive(0);controller.stop()}};
 return <main className={s.root} lang={lang} dir={lang==='ar'?'rtl':'ltr'}>
   <header className={s.topbar}>
     <a href="/showrooms" className={s.brand} aria-label="TA-14 Showroom Library"><span className={s.brandMark}>TA-14</span><span className={s.brandText}>EXCHANGE</span></a>
     <div className={s.topIdentity}><strong lang="en" dir="ltr">IoTDay 2027 <span>·</span> Mauritania</strong><small>{tr(copy.review,lang)}</small></div>
     <nav className={s.languages} aria-label={tr(copy.language,lang)}>{(['ar','en','fr'] as Language[]).map(l=><button key={l} aria-pressed={lang===l} lang={l} dir={l==='ar'?'rtl':'ltr'} onClick={()=>{controller.stop();setLang(l)}}>{l==='ar'?'العربية':l==='en'?'EN':'FR'}</button>)}</nav>
   </header>
   <div className={s.shell}>
   <button className={s.smallButton} aria-pressed={lite} onClick={()=>setLite(v=>!v)}>{tr(lite?["عرض الصور","Show illustrations","Afficher les illustrations"]:["وضع خفيف بدون صور","Low-bandwidth mode (no images)","Mode léger sans images"],lang)}</button>
   <section className={s.hero+((!ready||lite)?' '+s.heroLite:'')}>
     {ready&&!lite&&<div className={s.heroArt}><img src={hero} alt={tr(['شباب موريتانيون يبتكرون في بيئة تعليمية وصناعية مستقبلية','Mauritanian young innovators in a conceptual future learning and industrial environment','Jeunes innovateurs mauritaniens dans un environnement éducatif et industriel conceptuel'],lang)} width={1672} height={941} fetchPriority="high"/></div>}
     <div className={s.heroText}>
       <p className={s.eyebrow} lang="en" dir="ltr"><span/> IoTDay 2027 · MAURITANIA</p>
       <h1>{tr(copy.headline,lang)}</h1>
       <p className={s.heroSubtitle}><B value={copy.sub} lang={lang}/></p>
       <p className={s.heroIntro}><B value={copy.intro} lang={lang}/></p>
       <div className={s.heroActions}><a className={s.primary} href={'#'+chapterId(active)}>{tr(active||passed.length?copy.resume:copy.start,lang)} <span aria-hidden="true">↓</span></a><a className={s.secondary} href={guide} download>{tr(copy.pdf,lang)} ↓</a></div>
       <nav className={s.quickLinks} aria-label={tr(['أنشطة التعلم','Learning activities','Activités pédagogiques'],lang)}>
       <a className={s.secondary} href="#virtual-labs">{tr(["المختبرات الافتراضية","Virtual labs","Laboratoires virtuels"],lang)} ↓</a>
       <a className={s.secondary} href="#advanced-checks">{tr(['التحديات المتقدمة','Advanced challenges','Défis avancés'],lang)} ↓</a>
       <a className={s.secondary} href="#expert-learning">{tr(['التعلم مع الخبراء','Learn with experts','Apprendre avec les experts'],lang)} ↓</a>
       <button className={s.secondary} onClick={()=>downloadWorkbook(lang)}>{tr(['تحميل كراسة التعلم دون إنترنت','Download offline workbook','Télécharger le cahier hors ligne'],lang)} ↓</button>
       </nav>
       <p className={s.pdfLang}>{tr(copy.pdfLang,lang)}</p>
     </div>
   </section>
   <section id="learning-pathway" className={s.pathway} aria-labelledby="pathway">
     <div className={s.pathTop}><div><h2 id="pathway"><B value={copy.learning} lang={lang}/></h2><p>{tr(copy.choose,lang)}</p></div><div className={s.progressLabel}><strong dir="ltr">{passed.length} / {lessons.length}</strong><small>{tr(copy.passedLabel,lang)}</small></div></div>
     <div className={s.progressTrack} role="progressbar" aria-label={tr(copy.passedLabel,lang)} aria-valuemin={0} aria-valuemax={lessons.length} aria-valuenow={passed.length}><div style={{width:progress+'%'}}/></div>
     <nav className={s.lessonNav} aria-label={tr(copy.learning,lang)}>
     {lessons.map((item,i)=><a key={item.image} href={'#'+chapterId(i)} className={s.lessonButton+(active===i?' '+s.active:'')} aria-current={active===i?'step':undefined} aria-label={String(i+1)+' '+tr(item.title,lang)+(passed.includes(i)?' · '+tr(copy.passed,lang):'')}><span className={s.lessonNumber} dir="ltr">{String(i+1).padStart(2,'0')}{passed.includes(i)&&<span aria-hidden="true" className={s.check}>✓</span>}</span><span className={s.lessonName}>{tr(item.title,lang)}</span></a>)}
     </nav>
     {passed.length===lessons.length&&<p role="status" className={s.successBanner}><B value={copy.allDone} lang={lang}/></p>}
   </section>
   {lessons.map((lesson,index)=>{
    const nextLesson=lessons[index+1];
    const answer=selected[index];
    return <article className={s.lesson} key={lesson.image} id={chapterId(index)} aria-labelledby={chapterId(index)+'-title'}>
     <div className={s.chapterHeader}><div className={s.chapterNum} dir="ltr">{String(index+1).padStart(2,'0')} <small>/ 13</small></div><div><p className={s.chapterKicker}>{tr(copy.learning,lang)}</p><h2 id={chapterId(index)+'-title'}><B value={lesson.title} lang={lang}/></h2></div><span className={s.chapterBrand} aria-label="TA-14">TA-14</span></div>
     <div className={s.bridge}>
       <div className={s.bridgeCard}><h3><B value={copy.learned} lang={lang}/></h3><p><B value={index?lessons[index-1].recap:copy.startRecap} lang={lang}/></p></div>
       <div className={s.bridgeCard}><h3><B value={copy.about} lang={lang}/></h3><p><B value={lesson.intro} lang={lang}/></p></div>
     </div>
     {ready&&!lite&&<figure className={s.figure} key={lesson.image}><img src={lesson.image} alt={tr(lesson.title,lang)} width={1672} height={941} decoding="async" loading={index===0?'eager':'lazy'}/><figcaption><B value={copy.art} lang={lang}/></figcaption></figure>}
     <Narrator lessonIndex={index} lang={lang} controller={controller}/>
     <h3 className={s.blockTitle}><B value={copy.concepts} lang={lang}/></h3>
     <div className={s.principles}>{lesson.points.map((point,i)=><div key={i} className={s.principle}><span className={s.pointNumber} aria-hidden="true" dir="ltr">0{i+1}</span><p><B value={point} lang={lang}/></p></div>)}</div>
     <section className={s.exercise}><h3><B value={copy.challenge} lang={lang}/></h3><p><B value={lesson.exercise} lang={lang}/></p></section>
     <section className={s.quiz} aria-labelledby={chapterId(index)+'-quiz'}><div className={s.quizHeader}><h3 id={chapterId(index)+'-quiz'}><B value={copy.knowledge} lang={lang}/></h3>{passed.includes(index)&&<span className={s.passed}>✓ {tr(copy.passed,lang)}</span>}</div>
       <p className={s.question}><B value={lesson.quiz} lang={lang}/></p>
       <div className={s.answers}>{order[index].map((i,position)=>{const choice=lesson.choices[i];return <button key={i} aria-pressed={answer===i} className={s.answer+(answer===i?(i===lesson.answer?' '+s.isCorrect:' '+s.isWrong):'')} onClick={()=>selectAnswer(index,i)}><span className={s.answerLetter} aria-hidden="true" dir="ltr">{String.fromCharCode(65+position)}</span><B value={choice} lang={lang}/></button>})}</div>
       {answer!==undefined&&<div role="status" className={answer===lesson.answer?s.feedback:s.tryAgain}><strong>{tr(answer===lesson.answer?copy.correct:copy.retry,lang)}</strong><p><B value={answer===lesson.answer?lesson.feedback:copy.retryMsg} lang={lang}/></p></div>}
     </section>
     <aside className={s.scope}><strong>{tr(copy.scope,lang)} · </strong><B value={lesson.note} lang={lang}/></aside>
     <section className={s.transition}><div><h3><B value={copy.recap} lang={lang}/></h3><p><B value={lesson.recap} lang={lang}/></p></div><div><h3><B value={copy.nextPreview} lang={lang}/></h3><p className={s.previewTitle}><B value={nextLesson?nextLesson.title:copy.complete} lang={lang}/></p><p><B value={nextLesson?nextLesson.intro:copy.finalNext} lang={lang}/></p></div></section>
     <div className={s.chapterEnd}><a href="#learning-pathway">{tr(copy.contents,lang)} ↑</a>{nextLesson?<span>{tr(copy.scroll,lang)} ↓</span>:<a href={guide} download>{tr(copy.pdf,lang)} ↓</a>}</div>
   </article>})}
   <PracticalLabs lang={lang}/>
   <AdvancedChecks lang={lang}/>
   <ExpertLearning lang={lang}/>
   <section className={s.sources}>
     <h2><B value={copy.sources} lang={lang}/></h2><p><B value={copy.status} lang={lang}/></p>
     <div className={s.sourceLinks}><a href="https://lnkd.in/eXxTA4yU" target="_blank" rel="noreferrer">{tr(copy.initiative,lang)} ↗</a><a href="https://www.theinternetofthings.eu/" target="_blank" rel="noreferrer">{tr(copy.council,lang)} ↗</a><a href="https://iotday.org/" target="_blank" rel="noreferrer">{tr(copy.event,lang)} ↗</a></div>
     <button className={s.reset} onClick={reset}>{tr(copy.reset,lang)}</button>
   </section>
   <footer className={s.footer}><span className={s.brandMark}>TA-14</span><span><B value={copy.contribution} lang={lang}/></span><span lang="en" dir="ltr">IoTDay 2027 · Mauritania</span></footer>
   </div>
 </main>
}

