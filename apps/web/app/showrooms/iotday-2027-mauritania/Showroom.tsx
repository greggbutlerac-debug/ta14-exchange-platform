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
  choose: ['اختر أي درس أو تابع بالترتيب. تُحتسب الدروس التي اجتزت اختباراتها على هذا الجهاز.', 'Choose any lesson or continue in sequence. Passed checks are recorded on this device.', 'Choisissez une leçon ou suivez l’ordre. Les contrôles réussis sont enregistrés sur cet appareil.'],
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
  voiceInfo: ['تستخدم Samantha الصوت الإنجليزي المتوفر على الجهاز، مع صوت بديل مناسب عند غيابها. تُستخدم أصوات عربية وفرنسية إذا كانت مثبتة.', 'Samantha is preferred for English where installed; a matching English voice is the fallback. Arabic and French use installed voices in those languages.', 'Samantha est privilégiée en anglais si installée ; une voix anglaise de remplacement est possible. L’arabe et le français utilisent les voix installées.'],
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
const cleanIndex = (v: unknown): number => typeof v === 'number' && Number.isInteger(v) && v >= 0 && v < lessons.length ? v : 0;
const cleanLang = (v: unknown): Language => v === 'en' || v === 'fr' || v === 'ar' ? v : 'ar';
function B({ value, lang, className = '' }: { value: Localized; lang: Language; className?: string }) {
  return <span className={className}><span lang={lang} dir={lang === 'ar' ? 'rtl' : 'ltr'}>{tr(value,lang)}</span>{lang !== 'en' && <small className={s.translation} lang="en" dir="ltr">{tr(value,'en')}</small>}</span>;
}

function Narrator({ lessonIndex, lang }: { lessonIndex: number; lang: Language }) {
  const [voiceLang, setVoiceLang] = useState<Language>(lang);
  const [state,setState] = useState<'idle'|'speaking'|'paused'>('idle');
  const [message,setMessage] = useState<Localized | null>(null);
  const [voiceName,setVoiceName] = useState('');
  const current = useRef<SpeechSynthesisUtterance|null>(null);
  const lesson = lessons[lessonIndex];
  const allText = (l: Language) => [tr(lesson.title,l), tr(copy.learned,l), tr(lessonIndex ? lessons[lessonIndex-1].recap : copy.startRecap,l), tr(copy.about,l),tr(lesson.intro,l),...lesson.points.map(p=>tr(p,l)),tr(copy.challenge,l),tr(lesson.exercise,l),tr(copy.nextPreview,l),tr(lessonIndex < lessons.length-1 ? lessons[lessonIndex+1].intro : copy.finalNext,l)].join('. ');
  const stop = () => {
    current.current = null;
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) window.speechSynthesis.cancel();
    setState('idle');
  };
  useEffect(()=>{
    setVoiceLang(lang);setMessage(null);setVoiceName('');setState('idle');
    return ()=>{current.current=null;if('speechSynthesis' in window)window.speechSynthesis.cancel()};
  },[lang,lessonIndex]);
  const start = (l: Language) => {
    stop();setVoiceLang(l);setMessage(null);setVoiceName('');
    if(!('speechSynthesis' in window) || typeof SpeechSynthesisUtterance === 'undefined'){setMessage(copy.noVoice);return}
    const synth = window.speechSynthesis;
    const voices = synth.getVoices();
    const v = (l==='en' ? voices.find(v=>v.name.toLowerCase()==='samantha'&&v.lang.toLowerCase().startsWith('en')) : undefined) || voices.find(v=>v.lang.toLowerCase().split('-')[0]===l);
    if(!v){setMessage(copy.noVoice);return}
    const u = new SpeechSynthesisUtterance(allText(l));u.voice=v;u.lang=v.lang;u.rate=.85;u.pitch=1;
    setVoiceName(v.name);
    u.onend=()=>{if(current.current===u){current.current=null;setState('idle')}};
    u.onerror=()=>{if(current.current===u){current.current=null;setState('idle');setMessage(copy.voiceError)}};
    current.current=u;setState('speaking');
    try{synth.speak(u)}catch{current.current=null;setState('idle');setMessage(copy.voiceError)}
  };
  return <section className={s.narrator} aria-label={tr(copy.audio,lang)}>
    <div className={s.audioHead}><div className={s.audioIcon} aria-hidden="true">◉</div><div><strong>Samantha <span className={s.audioSub}>· {tr(copy.audio,lang)}</span></strong><p>{tr(copy.voiceInfo,lang)}</p></div></div>
    <div className={s.audioControls}>
      {(['ar','en','fr'] as Language[]).map(l=><button key={l} className={s.smallButton} onClick={()=>start(l)}>{tr(l==='ar'?copy.arVoice:l==='fr'?copy.frVoice:copy.enVoice,lang)}</button>)}
      {state!=='idle'&&<><button className={s.smallButton} onClick={()=>{if(state==='speaking'){window.speechSynthesis.pause();setState('paused')}else{window.speechSynthesis.resume();setState('speaking')}}}>{tr(state==='speaking'?copy.pause:copy.play,lang)}</button><button className={s.smallButton} onClick={stop}>{tr(copy.stop,lang)}</button></>}
    </div>
    <div className={s.audioStatus} aria-live="polite">{voiceName&&<p dir="ltr" lang="en">{voiceName} · {state}</p>}{message&&<B value={message} lang={lang}/>}</div>
    <details><summary>{tr(copy.transcript,lang)}</summary><p lang={voiceLang} dir={voiceLang==='ar'?'rtl':'ltr'}>{allText(voiceLang)}</p></details>
  </section>
}

export default function Showroom(){
 const [lang,setLang]=useState<Language>('ar');
 const [active,setActive]=useState(0);
 const [passed,setPassed]=useState<number[]>([]);
 const [ready,setReady]=useState(false);
 const [selected,setSelected]=useState<number|null>(null);
 const anchor=useRef<HTMLElement|null>(null);
 const heading=useRef<HTMLHeadingElement|null>(null);
 useEffect(()=>{
   try{const raw=localStorage.getItem(KEY);if(raw){const saved=JSON.parse(raw);setLang(cleanLang(saved.lang));setActive(cleanIndex(saved.active));setPassed(Array.isArray(saved.passed)?[...new Set<number>((saved.passed as unknown[]).filter((n:unknown):n is number=>typeof n==='number'&&Number.isInteger(n)&&n>=0&&n<lessons.length))]:[])}}catch{/* optional persistence */}
   setReady(true);
 },[]);
 useEffect(()=>{if(ready)try{localStorage.setItem(KEY,JSON.stringify({lang,active,passed}))}catch{/* optional persistence */}},[ready,lang,active,passed]);
 const navigate=(n:number)=>{
   if(n<0||n>=lessons.length)return;
   setSelected(null);setActive(n);
   requestAnimationFrame(()=>{anchor.current?.scrollIntoView({behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'});heading.current?.focus({preventScroll:true})});
 };
 const selectAnswer=(i:number)=>{setSelected(i);if(i===lessons[active].answer)setPassed(p=>p.includes(active)?p:[...p,active])};
 const nextLesson=active<lessons.length-1?lessons[active+1]:null;
 const lesson=lessons[active];
 const progress=Math.round(passed.length/lessons.length*100);
 const reset=()=>{if(window.confirm(tr(copy.resetConfirm,lang))){setPassed([]);setSelected(null);setActive(0)}};
 return <main className={s.root} lang={lang} dir={lang==='ar'?'rtl':'ltr'}>
   <header className={s.topbar}>
     <a href="/showrooms" className={s.brand} aria-label="TA-14 Showroom Library"><span className={s.brandMark}>TA-14</span><span className={s.brandText}>EXCHANGE</span></a>
     <div className={s.topIdentity}><strong lang="en" dir="ltr">IoTDay 2027 <span>·</span> Mauritania</strong><small>{tr(copy.review,lang)}</small></div>
     <nav className={s.languages} aria-label={tr(copy.language,lang)}>{(['ar','en','fr'] as Language[]).map(l=><button key={l} aria-pressed={lang===l} lang={l} dir={l==='ar'?'rtl':'ltr'} onClick={()=>setLang(l)}>{l==='ar'?'العربية':l==='en'?'EN':'FR'}</button>)}</nav>
   </header>
   <div className={s.shell}>
   <section className={s.hero}>
     <div className={s.heroArt}><img src={hero} alt={tr(['شباب موريتانيون يبتكرون في بيئة تعليمية وصناعية مستقبلية','Mauritanian young innovators in a conceptual future learning and industrial environment','Jeunes innovateurs mauritaniens dans un environnement éducatif et industriel conceptuel'],lang)} width={1672} height={941} fetchPriority="high"/></div>
     <div className={s.heroText}>
       <p className={s.eyebrow} lang="en" dir="ltr"><span/> IoTDay 2027 · MAURITANIA</p>
       <h1>{tr(copy.headline,lang)}</h1>
       <p className={s.heroSubtitle}><B value={copy.sub} lang={lang}/></p>
       <p className={s.heroIntro}><B value={copy.intro} lang={lang}/></p>
       <div className={s.heroActions}><button className={s.primary} onClick={()=>navigate(active)}>{tr(active||passed.length?copy.resume:copy.start,lang)} <span aria-hidden="true">{lang==='ar'?'←':'→'}</span></button><a className={s.secondary} href={guide} download>{tr(copy.pdf,lang)} ↓</a></div>
       <p className={s.pdfLang}>{tr(copy.pdfLang,lang)}</p>
     </div>
   </section>
   <section className={s.pathway} aria-labelledby="pathway">
     <div className={s.pathTop}><div><h2 id="pathway"><B value={copy.learning} lang={lang}/></h2><p>{tr(copy.choose,lang)}</p></div><div className={s.progressLabel}><strong dir="ltr">{passed.length} / {lessons.length}</strong><small>{tr(copy.passedLabel,lang)}</small></div></div>
     <div className={s.progressTrack} role="progressbar" aria-label={tr(copy.passedLabel,lang)} aria-valuemin={0} aria-valuemax={lessons.length} aria-valuenow={passed.length}><div style={{width:progress+'%'}}/></div>
     <div className={s.lessonNav} aria-label={tr(copy.learning,lang)}>
     {lessons.map((item,i)=><button key={item.image} className={s.lessonButton+(active===i?' '+s.active:'')} aria-current={active===i?'step':undefined} aria-label={String(i+1)+' '+tr(item.title,lang)+(passed.includes(i)?' · '+tr(copy.passed,lang):'')} onClick={()=>navigate(i)}><span className={s.lessonNumber} dir="ltr">{String(i+1).padStart(2,'0')}{passed.includes(i)&&<span aria-hidden="true" className={s.check}>✓</span>}</span><span className={s.lessonName}>{tr(item.title,lang)}</span></button>)}
     </div>
     {passed.length===lessons.length&&<p role="status" className={s.successBanner}><B value={copy.allDone} lang={lang}/></p>}
   </section>
   <article className={s.lesson} ref={anchor} id="lesson" aria-labelledby="lesson-title">
     <div className={s.chapterHeader}><div className={s.chapterNum} dir="ltr">{String(active+1).padStart(2,'0')} <small>/ 13</small></div><div><p className={s.chapterKicker}>{tr(copy.learning,lang)}</p><h2 id="lesson-title" tabIndex={-1} ref={heading}><B value={lesson.title} lang={lang}/></h2></div></div>
     <div className={s.bridge}>
       <div className={s.bridgeCard}><h3><B value={copy.learned} lang={lang}/></h3><p><B value={active?lessons[active-1].recap:copy.startRecap} lang={lang}/></p></div>
       <div className={s.bridgeCard}><h3><B value={copy.about} lang={lang}/></h3><p><B value={lesson.intro} lang={lang}/></p></div>
     </div>
     <figure className={s.figure} key={lesson.image}><img src={lesson.image} alt={tr(lesson.title,lang)} width={1672} height={941} decoding="async"/><figcaption><B value={copy.art} lang={lang}/></figcaption></figure>
     <Narrator key={active} lessonIndex={active} lang={lang}/>
     <h3 className={s.blockTitle}><B value={copy.concepts} lang={lang}/></h3>
     <div className={s.principles}>{lesson.points.map((point,i)=><div key={i} className={s.principle}><span className={s.pointNumber} aria-hidden="true" dir="ltr">0{i+1}</span><p><B value={point} lang={lang}/></p></div>)}</div>
     <section className={s.exercise}><h3><B value={copy.challenge} lang={lang}/></h3><p><B value={lesson.exercise} lang={lang}/></p></section>
     <section className={s.quiz} aria-labelledby="quiz-title"><div className={s.quizHeader}><h3 id="quiz-title"><B value={copy.knowledge} lang={lang}/></h3>{passed.includes(active)&&<span className={s.passed}>✓ {tr(copy.passed,lang)}</span>}</div>
       <p className={s.question}><B value={lesson.quiz} lang={lang}/></p>
       <div className={s.answers}>{lesson.choices.map((choice,i)=><button key={i} aria-pressed={selected===i} className={s.answer+(selected===i?(i===lesson.answer?' '+s.isCorrect:' '+s.isWrong):'')} onClick={()=>selectAnswer(i)}><span className={s.answerLetter} aria-hidden="true" dir="ltr">{String.fromCharCode(65+i)}</span><B value={choice} lang={lang}/></button>)}</div>
       {selected!==null&&<div role="status" className={selected===lesson.answer?s.feedback:s.tryAgain}><strong>{tr(selected===lesson.answer?copy.correct:copy.retry,lang)}</strong><p><B value={selected===lesson.answer?lesson.feedback:copy.retryMsg} lang={lang}/></p></div>}
     </section>
     <aside className={s.scope}><strong>{tr(copy.scope,lang)} · </strong><B value={lesson.note} lang={lang}/></aside>
     <section className={s.preview}><h3><B value={copy.nextPreview} lang={lang}/></h3><p className={s.previewTitle}>{tr(nextLesson?nextLesson.title:copy.complete,lang)}</p><p><B value={nextLesson?nextLesson.intro:copy.finalNext} lang={lang}/></p></section>
     <div className={s.lessonActions}><button disabled={active===0} className={s.secondary} onClick={()=>navigate(active-1)}>{lang==='ar'?'→':'←'} {tr(copy.prev,lang)}</button>{nextLesson?<button className={s.primary} onClick={()=>navigate(active+1)}>{tr(copy.next,lang)} {lang==='ar'?'←':'→'}</button>:<a className={s.primary} href={guide} download>{tr(copy.pdf,lang)} ↓</a>}</div>
   </article>
   <section className={s.sources}>
     <h2><B value={copy.sources} lang={lang}/></h2><p><B value={copy.status} lang={lang}/></p>
     <div className={s.sourceLinks}><a href="https://lnkd.in/eXxTA4yU" target="_blank" rel="noreferrer">{tr(copy.initiative,lang)} ↗</a><a href="https://www.theinternetofthings.eu/" target="_blank" rel="noreferrer">{tr(copy.council,lang)} ↗</a><a href="https://iotday.org/" target="_blank" rel="noreferrer">{tr(copy.event,lang)} ↗</a></div>
     <button className={s.reset} onClick={reset}>{tr(copy.reset,lang)}</button>
   </section>
   <footer className={s.footer}><span className={s.brandMark}>TA-14</span><span><B value={copy.contribution} lang={lang}/></span><span lang="en" dir="ltr">IoTDay 2027 · Mauritania</span></footer>
   </div>
 </main>
}
