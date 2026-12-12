{
const app=document.getElementById('app');
const K='compta-appro-v1';
const S={cards:{},qcm:{},wrong:{},ecr:{},err:{},ex:{},read:{},cc:{},pen:0.5};
let RAW={};try{RAW=JSON.parse(localStorage.getItem(K)||'{}')}catch(e){}
const save=()=>{try{localStorage.setItem(K,JSON.stringify(S))}catch(e){}};
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const CH=window.CHAPTERS,AN=window.ANNALES||[];
const QBY={};
CH.forEach(ch=>{ch.cards.forEach((c,i)=>{c.id=ch.id+'-k'+i;c.ch=ch.id});ch.qcm.forEach((q,i)=>{q.id=ch.id+'-q'+i;q.ch=ch.id;QBY[q.id]=q});ch.ecr.forEach((e,i)=>{e.id=ch.id+'-e'+i;e.ch=ch.id});ch.ex.forEach((x,i)=>{x.id=ch.id+'-x'+i;x.ch=ch.id})});
const chOf=id=>CH.find(c=>c.id===id);
const IMS=[0,10*6e4,4*36e5,20*36e5,44*36e5,5*864e5];
const isDue=c=>{const s=S.cards[c.id];return !s||(s.t||0)<=Date.now()};
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const pc=x=>Math.round(x*100)+' %';
const LV={1:'Niveau 1',2:'Niveau 2',3:'Niveau 3'};
const TABS=[['fiche','Fiche de cours'],['cartes','Flashcards'],['qcm','QCM'],['ecritures','Écritures'],['exercices','Exercices']];
const PENS=[0.25,0.5,1];
const penTxt=p=>'+1 / −'+fmt(p);
const num=v=>{const s=String(v??'').replace(/[\s\u00a0\u202f€]/g,'').replace(/,/g,'.').replace(/[×x]/g,'*');if(!s)return 0;let i=0;const pk=()=>s[i];
  const fac=()=>{if(pk()==='-'){i++;return -fac()}if(pk()==='+'){i++;return fac()}if(pk()==='('){i++;const x=ex();if(s[i++]!==')')throw 0;return x}const m=s.slice(i).match(/^(\d+(\.\d*)?|\.\d+)/);if(!m)throw 0;i+=m[0].length;return parseFloat(m[0])};
  const te=()=>{let x=fac();while(pk()==='*'||pk()==='/'){const o=s[i++],y=fac();x=o==='/'?x/y:x*y}return x};
  const ex=()=>{let x=te();while(pk()==='+'||pk()==='-'){const o=s[i++],y=te();x=o==='+'?x+y:x-y}return x};
  try{const r=ex();return i===s.length&&isFinite(r)?Math.round(r*100)/100:NaN}catch(e){return NaN}};

function mastery(ch){
  const f=ch.fiche.filter(s=>S.read[ch.id+'-'+s.id]).length/ch.fiche.length;
  const k=ch.cards.filter(c=>(S.cards[c.id]?.b||0)>=3).length/ch.cards.length;
  const q=S.qcm[ch.id]?.best||0;
  let e=0;ch.ecr.forEach(x=>{const st=S.ecr[x.id]?.st;if(st==='ok')e+=1;else if(st==='aide')e+=.5});e/=ch.ecr.length;
  let g=0,n=0;ch.ex.forEach(x=>x.qs.forEach((_,i)=>{n++;const v=S.ex[x.id]?.g?.[i];if(v==='j')g+=1;else if(v==='p')g+=.5}));
  const x=n?g/n:0;
  return {f,k,q,e,x,all:(f+k+q+e+x)/5};
}
const miniBars=m=>`<div class="mini">${[m.f,m.k,m.q,m.e,m.x].map(v=>`<i><b style="width:${Math.round(v*100)}%"></b></i>`).join('')}</div>`;

/* ---------- Sprint jusqu’à l’examen : planning, chronos, prêt ? ---------- */
const exAt=()=>{const m=(S.examAt||'2026-12-15T09:00').match(/^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})/);return m?new Date(+m[1],m[2]-1,+m[3],+m[4],+m[5]):new Date(2026,11,15,9,0)};
const tsOf=(day,min)=>{const [y,mo,d]=day.split('-').map(Number);return new Date(y,mo-1,d,0,min).getTime()};
const dayKey=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const hm=min=>`${Math.floor(min/60)}h${String(min%60).padStart(2,'0')}`;
const dur=min=>min>=60?`${Math.floor(min/60)} h${min%60?' '+String(min%60).padStart(2,'0'):''}`:`${min} min`;
const clock=ms=>{const neg=ms<0,s=Math.round(Math.abs(ms)/1000);return (neg?'+':'')+`${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`};
const toMin=v=>{const m=String(v||'').match(/^(\d{1,2}):(\d{2})/);return m?+m[1]*60+ +m[2]:null};
const C=id=>chOf(id);
const seenAll=id=>C(id).cards.every(c=>S.cards[c.id]);
const fR=(id,a,b)=>C(id).fiche.slice(a-1,b).every(s=>S.read[id+'-'+s.id]);
const eR=(id,a,b)=>{const l=C(id).ecr.slice(a-1,b);return l.filter(e=>['ok','aide'].includes(S.ecr[e.id]?.st)).length>=Math.ceil(l.length*.75)};
const exDone=(id,i)=>{const x=C(id).ex[i],g=S.ex[x.id]?.g||{};return x.qs.every((_,k)=>g[k])};
const qDone=(id,n=1)=>(S.qcm[id]?.n||0)>=n;
const ccScored=id=>{const a=AN.find(x=>x.id===id),s=S.cc[id];return !!(a&&s&&s.done&&a.qs.every((_,k)=>s.sc[k]!=null))};
const noDue=()=>CH.every(ch=>ch.cards.every(c=>!isDue(c)));
const F=(ch,a,b,lab,m)=>({id:`${ch}f${a}`,t:`Ch. ${ch[2]} · Fiche partie ${a===1?1:a<=4?2:3} : ${lab}`,d:`Sections ${a} à ${b}. Lis, active le mode rappel, récite les notions masquées, coche chaque section.`,m,go:`#${ch}-fiche`,to:C(ch).fiche[a-1].id,auto:()=>fR(ch,a,b)});
const P=(m,t)=>({p:1,id:'p'+Math.random().toString(36).slice(2,7),t:t||'Pause',m});
const eI=(id,arr)=>{const l=arr.map(i=>C(id).ecr[i-1]);return l.filter(e=>['ok','aide'].includes(S.ecr[e.id]?.st)).length>=Math.ceil(l.length*.75)};
const PLAN=[
{day:'2026-12-12',lab:'Samedi 12 décembre',theme:'Vérification express des chapitres 1 et 2, puis début du chapitre 3',start:'13:00',T:[
{id:'v-c1q',t:'Ch. 1 · QCM complet en mode examen (diagnostic)',d:'26 questions, barème −0,5. Note les thèmes des questions ratées.',m:20,go:'#ch1-qcm',auto:()=>qDone('ch1')},
{id:'v-c1e',t:'Ch. 1 · Écritures pièges : 3, 4, 5, 8, 9, 12, 14, 17, 18',d:'Escompte vendeur et acheteur, déclaration de TVA, effet escompté, CCA, FAE, intérêts courus, créance douteuse puis irrécouvrable.',m:30,go:'#ch1-ecritures',ei:['ch1',2],auto:()=>eI('ch1',[3,4,5,8,9,12,14,17,18])},
{id:'v-c1r',t:'Ch. 1 · Relecture ciblée : pièges + sections ratées au QCM',d:'Seulement ce que le QCM et les écritures ont révélé. Coche ensuite la fiche (bouton « Tout cocher »).',m:15,go:'#ch1-fiche',to:'pieges',auto:()=>mastery(C('ch1')).f>=1},
{id:'v-c1k',t:'Ch. 1 · Flashcards express (35 cartes)',d:'Rythme rapide ; les cartes ratées reviendront ce soir.',m:15,go:'#ch1-cartes',auto:()=>seenAll('ch1')},
{id:'p-v1',p:1,t:'Pause',m:10},
{id:'v-c2q',t:'Ch. 2 · QCM complet en mode examen (diagnostic)',d:'27 questions, barème −0,5.',m:20,go:'#ch2-qcm',auto:()=>qDone('ch2')},
{id:'v-c2e',t:'Ch. 2 · Écritures pièges : 1, 4, 6, 7, 9, 10, 11, 12, 13',d:'Démantèlement, production immobilisée, prorata, dérogatoire, dépréciation, cession en 3 étapes, composant.',m:30,go:'#ch2-ecritures',ei:['ch2',0],auto:()=>eI('ch2',[1,4,6,7,9,10,11,12,13])},
{id:'v-c2x',t:'Ch. 2 · Exercice « Plan d’amortissement, dégressif et dérogatoire »',d:'Le classique du CC, à faire en temps limité.',m:35,go:'#ch2-exercices',xo:['ch2',2],auto:()=>exDone('ch2',2)},
{id:'v-c2r',t:'Ch. 2 · Relecture ciblée + flashcards express (30 cartes)',d:'Pièges du chapitre, puis toutes les cartes. Coche la fiche quand c’est bon.',m:20,go:'#ch2-cartes',auto:()=>seenAll('ch2')&&mastery(C('ch2')).f>=1},
{id:'p-v2',p:1,t:'Pause',m:15},
F('ch3',1,2,'capitaux propres, apports et libération',25),
F('ch3',3,5,'augmentation de capital, IS, affectation du résultat',30),
F('ch3',6,9,'subventions, provisions, change, pièges',30),
{id:'d-c3k',t:'Ch. 3 · Flashcards, premier passage (27 cartes)',d:'',m:15,go:'#ch3-cartes',auto:()=>seenAll('ch3')},
{id:'s-rev',t:'Révision du jour : cartes dues',d:'Les cartes ratées de l’après-midi.',m:10,go:'#revision'}]},
{day:'2026-12-13',lab:'Dimanche 13 décembre',theme:'Chapitres 3 et 4 : capitaux propres et emprunts',start:'09:30',T:[
{id:'d-rev1',t:'Révision du jour : cartes dues',d:'Le rappel du lendemain, celui qui ancre.',m:15,go:'#revision'},
{id:'d-c3e1',t:'Ch. 3 · Écritures 1 à 7 : constitution, augmentation, incorporation',d:'1011 → 1012 → 1013, 109, 4563, prime.',m:30,go:'#ch3-ecritures',ei:['ch3',0],auto:()=>eR('ch3',1,7)},
{id:'d-c3e2',t:'Ch. 3 · Écritures 8 à 13 : affectation, IS, subvention, provisions, change',d:'',m:30,go:'#ch3-ecritures',ei:['ch3',7],auto:()=>eR('ch3',8,13)},
{id:'d-c3q',t:'Ch. 3 · QCM complet en mode examen (26 questions)',d:'',m:20,go:'#ch3-qcm',auto:()=>qDone('ch3')},
{id:'d-c3x',t:'Ch. 3 · Exercice « Affectation avec augmentation de capital »',d:'Réserve légale plafonnée, premier dividende au prorata, superdividende arrondi.',m:35,go:'#ch3-exercices',xo:['ch3',2],auto:()=>exDone('ch3',2)},
{id:'p-d2',p:1,t:'Pause déjeuner',m:45},
F('ch4',1,2,'paysage de la dette, emprunt bancaire',25),
F('ch4',3,4,'emprunt obligataire, exemple Capco',30),
F('ch4',5,8,'OCA, dettes hybrides, crédit-bail, BSO, pièges',25),
{id:'d-c4k',t:'Ch. 4 · Flashcards, premier passage (24 cartes)',d:'',m:15,go:'#ch4-cartes',auto:()=>seenAll('ch4')},
{id:'p-d3',p:1,t:'Pause',m:15},
{id:'d-c4e1',t:'Ch. 4 · Écritures 1 à 9 : emprunt bancaire, émission obligataire',d:'',m:30,go:'#ch4-ecritures',ei:['ch4',0],auto:()=>eR('ch4',1,9)},
{id:'d-c4e2',t:'Ch. 4 · Écritures 10 à 18 : prime, frais, intérêts courus, OCA',d:'',m:30,go:'#ch4-ecritures',ei:['ch4',9],auto:()=>eR('ch4',10,18)},
{id:'d-c4q',t:'Ch. 4 · QCM complet en mode examen (25 questions)',d:'',m:20,go:'#ch4-qcm',auto:()=>qDone('ch4')},
{id:'d-c4x',t:'Ch. 4 · Exercice « Emprunt obligataire de la société Iroise »',d:'Émission, frais activés, prime, intérêts courus sur deux exercices.',m:35,go:'#ch4-exercices',xo:['ch4',2],auto:()=>exDone('ch4',2)},
{id:'p-d4',p:1,t:'Pause',m:15},
{id:'d-x3',t:'Ch. 3 · Exercice « Constitution de la SA Ty Glaz »',d:'Apport à titre onéreux, appel, bilan.',m:25,go:'#ch3-exercices',xo:['ch3',1],auto:()=>exDone('ch3',1)},
{id:'d-x4',t:'Ch. 4 · Exercice « Conversion d’OCA »',d:'Provision, conversion, reprise.',m:20,go:'#ch4-exercices',xo:['ch4',3],auto:()=>exDone('ch4',3)},
{id:'d-err',t:'Révision du jour + QCM ratés (Mes erreurs)',d:'',m:15,go:'#erreurs'}]},
{day:'2026-12-14',lab:'Lundi 14 décembre',theme:'Conditions d’examen et consolidation',start:'09:00',T:[
{id:'l-sb2',t:'Sujet blanc n°2 (chapitres 3 et 4) en conditions réelles',d:'1 h 30, chrono lancé, aucune aide.',m:90,go:'#sb2-kerhuel',auto:()=>!!S.cc['sb2-kerhuel']?.done},
{id:'l-sb2c',t:'Correction du sujet blanc n°2',d:'Auto-notation, puis reprends les écritures ratées.',m:30,go:'#sb2-kerhuel',auto:()=>ccScored('sb2-kerhuel')},
{id:'p-l1',p:1,t:'Pause',m:15},
{id:'l-qb1',t:'Examen blanc QCM (20 questions, 4 chapitres)',d:'Objectif : 15 / 20.',m:20,go:'#examen',auto:()=>qDone('exam')},
{id:'l-mix',t:'Écritures mixtes des 4 chapitres (objectif : 10 justes)',d:'Sans savoir de quel chapitre vient l’opération, comme le jour J.',m:40,go:'#mix',auto:()=>(S.mixok||0)>=10},
{id:'p-l2',p:1,t:'Pause déjeuner',m:60},
{id:'l-cc1',t:'Annale CC1 2026 en conditions réelles',d:'Ton vrai format d’examen (chapitres 1 et 2) : chrono d’une heure, aucune aide.',m:60,go:'#cc1-2026',auto:()=>!!S.cc['cc1-2026']?.done},
{id:'l-cc1c',t:'Correction du CC1 et auto-notation',d:'Ne reprends que les questions sous la moitié des points.',m:20,go:'#cc1-2026',auto:()=>ccScored('cc1-2026')},
{id:'l-err',t:'Mes erreurs : QCM ratés, écritures à reprendre, cartes en boîte 1',d:'',m:30,go:'#erreurs'},
{id:'l-rev',t:'Révision du jour jusqu’à 0 carte due',d:'',m:15,go:'#revision',auto:noDue},
{id:'l-exp',t:'Fiche express : pièges, formules, comptes',d:'Une lecture active, puis soirée calme et coucher tôt.',m:20,go:'#express'}]},
{day:'2026-12-15',lab:'Mardi 15 décembre',theme:'Jour J : échauffement, aucune nouvelle notion',start:'07:30',T:[
{id:'m-exp',t:'Fiche express : relire les pièges',d:'',m:10,go:'#express'},
{id:'m-rev',t:'20 cartes de la révision du jour',d:'Juste pour chauffer la mémoire.',m:10,go:'#revision'}]}
];
const ALLT=PLAN.flatMap(p=>p.T.map(t=>({...t,day:p.day})));
const TBY={};PLAN.forEach(p=>p.T.forEach(t=>{t.day=p.day;TBY[t.id]=t}));
function sched(p){let m=toMin(S.start?.[p.day])??toMin(p.start);return p.T.map(t=>{const s=m;m+=t.m;return {t,s,e:m}})}
const isAuto=t=>t.auto?!!t.auto():false;
const isDone=t=>!!S.plan?.[t.id]||isAuto(t);
const spent=id=>(S.spent?.[id]||0)+(S.tm?.id===id&&S.tm.run?Date.now()-S.tm.run:0);
function tStart(id){S.spent=S.spent||{};if(S.tm?.run&&S.tm.id!==id){S.spent[S.tm.id]=(S.spent[S.tm.id]||0)+Date.now()-S.tm.run}if(!(S.tm?.id===id&&S.tm.run))S.tm={id,run:Date.now()};save()}
function tPause(){if(S.tm?.run){S.spent=S.spent||{};S.spent[S.tm.id]=(S.spent[S.tm.id]||0)+Date.now()-S.tm.run;S.tm.run=null;save()}}
function tDone(id){if(S.tm?.id===id)tPause();S.plan=S.plan||{};S.plan[id]=true;if(S.tm?.id===id)S.tm=null;save()}
function applyNav(t){if(t.ei)EI[t.ei[0]]=t.ei[1];if(t.xo)XO[t.xo[0]]=t.xo[1];if(t.to)PEND=t.to}
let PEND=null;
function taskRow(r,now){
  const t=r.t,done=isDone(t),auto=isAuto(t),st=tsOf(t.day,r.s),en=tsOf(t.day,r.e),cur=now>=st&&now<en,late=!done&&!t.p&&now>=en;
  const on=S.tm?.id===t.id,run=on&&S.tm.run,sp=spent(t.id),left=t.m*6e4-sp;
  const btn=run?`<button class="b g" data-act="tpause">Pause</button>`:`<button class="b ${cur&&!done?'':'g'}" data-act="tgo" data-id="${t.id}">${on||sp>0?'Reprendre':'Démarrer'}</button>`;
  return `<div class="blk ${cur?'cur':''} ${done?'done':''} ${t.p?'pz':''}"><div class="bt">${hm(r.s)}<span class="muted"> – ${hm(r.e)}</span></div>
<div>${t.p?`<b>${t.t}</b>`:`<a href="${t.go}" data-act="tlink" data-id="${t.id}"><b>${t.t}</b></a>`} <span class="tag">${dur(t.m)}</span>${cur?' <span class="tag now">Maintenant</span>':''}${late?' <span class="tag late">En retard</span>':''}${t.d?`<div class="small muted">${t.d}</div>`:''}
<div class="tline"><span class="tclock ${left<0?'ko':''}" data-tid="${t.id}">${sp>0||on?`${clock(sp)} écoulées · ${left>=0?clock(left)+' restantes':clock(left)+' de dépassement'}`:'Pas commencé'}</span></div></div>
<div class="tact">${btn}<label class="chk" title="${auto?'Détecté automatiquement':'Coche quand c’est fait'}"><input type="checkbox" data-act="tcheck" data-id="${t.id}" ${done?'checked':''} ${auto?'disabled':''} aria-label="Fait : ${esc(t.t)}"><span class="small">${auto?'Fait (détecté)':'Fait'}</span></label></div></div>`;
}
function countdown(){
  const E=exAt(),now=new Date(),jd=Math.round((new Date(E.getFullYear(),E.getMonth(),E.getDate())-new Date(now.getFullYear(),now.getMonth(),now.getDate()))/864e5);
  const h=Math.max(0,Math.floor((E-now)/36e5));
  return {jl:jd>0?'J-'+jd:jd===0&&E>now?'Jour J':'Terminé',h,txt:E.toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long'})+' à '+E.getHours()+' h'+(E.getMinutes()?String(E.getMinutes()).padStart(2,'0'):'')};
}
const RQ=[['f','Fiche',1,'100 % des sections'],['k','Cartes',.8,'80 % en boîte 3+'],['q','QCM',.7,'14 / 20'],['e','Écritures',.8,'80 % réussies'],['x','Exercices',.7,'70 % justes']];
function readyRow(ch){
  const m=mastery(ch),ok=RQ.filter(([k,,th])=>m[k]>=th-1e-9).length,lab=ok===5?'Prêt':ok>=3?'Presque':'À travailler';
  return `<a class="rd" href="#${ch.id}"><span class="num">${ch.n}</span><span><b>${ch.title}</b><span class="crit">${RQ.map(([k,l,th,o])=>`<span class="cr ${m[k]>=th-1e-9?'y':''}" title="Objectif : ${o}">${m[k]>=th-1e-9?'✓ ':''}${l} ${k==='q'?fmt(Math.round(m.q*200)/10)+'/20':pc(m[k])}</span>`).join('')}</span></span><span class="st ${ok===5?'st-ok':ok>=3?'st-mid':'st-ko'}">${lab}</span></a>`;
}
function home(){
  const dueAll=CH.reduce((s,ch)=>s+ch.cards.filter(isDue).length,0),cd=countdown(),now=Date.now(),dk=dayKey(new Date());
  const pd=PLAN.find(p=>p.day===dk)||(dk<PLAN[0].day?PLAN[0]:null);
  const rows=pd?sched(pd):[];const nxt=rows.find(r=>!isDone(r.t)&&!r.t.p)||rows.find(r=>!isDone(r.t));
  const doneMin=rows.filter(r=>isDone(r.t)&&!r.t.p).reduce((s,r)=>s+r.t.m,0),totMin=rows.filter(r=>!r.t.p).reduce((s,r)=>s+r.t.m,0);
  const late=PLAN.flatMap(p=>sched(p).filter(r=>!r.t.p&&!isDone(r.t)&&tsOf(p.day,r.e)<=now&&p.day!==dk).map(r=>r.t));
  const pen=S.pen||0.5;
  const evRows=[0,1,2].map(el=>{const k=4-el,p=1/k,E=p-(1-p)*pen;const w=Math.min(50,Math.abs(E)*50);
    return `<div class="ev"><div><b>${el===0?'Aucune option éliminée':el===1?'1 option éliminée':'2 options éliminées'}</b><div class="small muted">1 chance sur ${k}</div></div><div class="evb"><i style="${E>=0?`left:50%;width:${w}%;background:var(--ok)`:`right:50%;width:${w}%;background:var(--ko)`}"></i></div><div><b class="${E>0?'ok':E<0?'ko':''}">${E>0?'+':''}${fmt(Math.round(E*100)/100)} pt</b><div class="small">${Math.abs(E)<1e-9?'Neutre':E>0?'Réponds':'Abstiens-toi'}</div></div></div>`}).join('');
  app.innerHTML=`
<section class="wrap band">
<h1>Compta approfondie : prêt pour mardi</h1>
<p class="muted" style="font-size:18px;max-width:780px;margin:0 0 26px">Un planning minuté jusqu’à l’examen, avec un chrono par tâche. Suis-le dans l’ordre : chaque tâche ouvre directement la bonne page.</p>
<div class="hero">
<div class="slab"><div><div class="fig">${cd.jl}</div><div style="font-size:20px;font-weight:800">Examen ${cd.txt}</div><p style="margin:.4em 0 0">${cd.h} heures restantes · ${dueAll} flashcard${dueAll>1?'s':''} dues maintenant</p></div>
${nxt?`<div style="border-top:1.5px solid #101418;padding-top:14px"><div class="small" style="font-weight:800">${S.tm?.id===nxt.t.id?'Tâche en cours':'Prochaine tâche'} · ${hm(nxt.s)} · ${dur(nxt.t.m)}</div><div style="font-size:19px;font-weight:800;margin:4px 0 12px">${nxt.t.t}</div>
<div class="row"><button class="b" data-act="tgo" data-id="${nxt.t.id}">${S.tm?.id===nxt.t.id&&S.tm.run?'Continuer':'Démarrer le chrono'}</button><a class="b g" href="#plan">Plan complet</a></div></div>`:`<div class="row"><a class="b" href="#revision">Réviser les cartes</a><a class="b g" href="#plan">Plan complet</a></div>`}</div>
<div>${pd?`<div class="row" style="justify-content:space-between;align-items:baseline"><h2 style="margin:0">${pd.lab}</h2><span class="small muted">${dur(doneMin)} faites sur ${dur(totMin)}</span></div><p class="muted" style="margin:4px 0 6px">${pd.theme}</p><div class="bar" style="margin-bottom:6px"><i style="width:${totMin?Math.round(doneMin/totMin*100):0}%"></i></div>
${rows.map(r=>taskRow(r,now)).join('')}`:'<h2>Planning terminé</h2><p class="muted">Bonne chance pour ton examen.</p>'}</div></div></section>
${late.length?`<section class="wrap" style="padding-bottom:20px"><div class="box" style="border-color:var(--ko)"><h3>À rattraper (${late.length})</h3>${late.map(t=>`<p style="margin:6px 0"><a href="${t.go}" data-act="tlink" data-id="${t.id}">${t.t}</a> <span class="small muted">(${dur(t.m)})</span></p>`).join('')}<p class="small muted" style="margin-bottom:0">Glisse-les dans une pause ou réduis le temps des tâches déjà maîtrisées.</p></div></section>`:''}
<section class="wrap band" style="padding-top:0"><h2>Prêt pour mardi ?</h2><p class="muted" style="margin-top:0">Objectifs : fiche cochée à 100 %, 80 % des cartes en boîte 3+, 14 / 20 au QCM, 80 % des écritures réussies, 70 % des exercices justes.</p>
${CH.map(readyRow).join('')}</section>
<section class="wrap band" style="padding-top:0"><div class="grid2">
<div><h2>Points négatifs : répondre ou s’abstenir ?</h2><p class="muted">Espérance de gain d’une réponse au hasard sur 4 options, selon le barème et le nombre d’options éliminées.</p>
<div class="row" role="group" aria-label="Barème">${PENS.map(p=>`<button class="chip ${p===pen?'on':''}" data-act="pen" data-v="${p}">${penTxt(p)}</button>`).join('')}</div>
<div style="margin-top:10px">${evRows}</div><p class="small muted">Réponds si ta probabilité d’avoir juste dépasse ${pc(pen/(1+pen))} avec ce barème.</p></div>
<div><h2>En conditions réelles</h2>
<a class="box xcard" href="#examen" style="margin-bottom:12px"><b style="font-size:18px">Examen blanc QCM</b><p class="muted" style="margin:.3em 0 0">20 questions des 4 chapitres, 20 minutes, note sur 20.</p></a>
${AN.map(a=>`<a class="box xcard" href="#${a.id}" style="margin-bottom:12px"><b style="font-size:18px">${a.t}</b><p class="muted" style="margin:.3em 0 0">${a.kind||'Annale'} · ${a.dur} min · corrigé et barème sur 20.${S.cc[a.id]?.note!=null?` Dernière note : <b>${fmt(S.cc[a.id].note)} / 20</b>.`:''}</p></a>`).join('')}
<a class="box xcard" href="#mix"><b style="font-size:18px">Écritures mixtes</b><p class="muted" style="margin:.3em 0 0">15 écritures des 4 chapitres mélangées, les non réussies d’abord.</p></a></div></div></section>`;
}
function plan(){
  const cd=countdown(),now=Date.now();
  const tot=ALLT.filter(t=>!t.p),dn=tot.filter(isDone);
  app.innerHTML=`<section class="chead band"><div class="wrap"><h1>Plan jusqu’à l’examen</h1><p class="lead">${cd.jl} · examen ${cd.txt} · ${cd.h} h restantes. Chaque tâche a une durée et un chrono : « Démarrer » lance le chrono et ouvre la page de travail ; le chrono reste visible en bas de l’écran.</p>
<div class="metrics"><div class="metric"><small>Tâches faites</small><b>${dn.length} / ${tot.length}</b></div><div class="metric"><small>Temps de travail prévu</small><b>${dur(tot.reduce((s,t)=>s+t.m,0))}</b></div><div class="metric"><small>Temps passé (chronos)</small><b>${dur(Math.round(ALLT.reduce((s,t)=>s+spent(t.id),0)/6e4))}</b></div>
<div class="metric"><small>Date et heure de l’examen</small><input type="datetime-local" id="examAt" data-ch="examAt" value="${esc(S.examAt||'2026-12-15T09:00')}"></div></div></div></section>
<section class="wrap band">${PLAN.map(p=>{const rows=sched(p),wm=rows.filter(r=>!r.t.p).reduce((s,r)=>s+r.t.m,0),dm=rows.filter(r=>!r.t.p&&isDone(r.t)).reduce((s,r)=>s+r.t.m,0),sp=Math.round(rows.reduce((s,r)=>s+spent(r.t.id),0)/6e4);
return `<div class="day" id="d-${p.day}"><div class="row" style="justify-content:space-between;align-items:flex-end"><div><h2 style="margin:0">${p.lab}</h2><p class="muted" style="margin:4px 0 0">${p.theme}</p></div>
<div class="row"><label class="small" for="st-${p.day}" style="font-weight:700">Début</label><input type="time" id="st-${p.day}" data-ch="dstart" data-day="${p.day}" value="${esc(S.start?.[p.day]||p.start)}"><button class="b g" data-act="dnow" data-day="${p.day}">Commencer maintenant</button></div></div>
<p class="small muted" style="margin:8px 0 4px">Travail prévu ${dur(wm)} · fait ${dur(dm)} · chronométré ${dur(sp)} · fin prévue ${hm(rows[rows.length-1].e)}</p><div class="bar"><i style="width:${wm?Math.round(dm/wm*100):0}%"></i></div>
${rows.map(r=>taskRow(r,now)).join('')}</div>`}).join('')}</section>
<section class="wrap band" style="padding-top:0"><div class="box" style="max-width:760px"><h2>Transférer ma progression</h2><p class="muted">Ta progression reste dans ce navigateur : rien n’est envoyé sur un serveur. Pour changer d’appareil, copie ton code ici et colle-le sur l’autre appareil.</p>
<div class="row"><button class="b" data-act="xpcopy">Copier mon code</button></div>
<textarea id="xpin" style="margin-top:12px" placeholder="Colle ici le code venant de ton autre appareil" aria-label="Code de progression"></textarea>
<div class="row" style="margin-top:8px"><button class="b g" data-act="xpimp">${XPARM?'Confirmer : remplacer ma progression':'Importer ce code'}</button><span id="xpmsg" class="small" role="status"></span></div></div></section>`;
}
/* Barre du chrono, visible sur toutes les pages */
const tbar=document.createElement('div');tbar.id='tbar';tbar.setAttribute('role','status');document.body.appendChild(tbar);
const BASE_TITLE=document.title;
function paintBar(){
  const t=S.tm&&TBY[S.tm.id];
  if(!t){tbar.className='';tbar.innerHTML='';document.title=BASE_TITLE;return}
  const sp=spent(t.id),left=t.m*6e4-sp,run=!!S.tm.run;
  tbar.className='on'+(left<0?' over':'');
  const sig=t.id+'|'+run;
  if(tbar.dataset.sig!==sig){tbar.dataset.sig=sig;tbar.innerHTML=`<div class="wrap tb"><div class="tbt"><span class="small">${run?'Chrono en cours':'Chrono en pause'} · ${dur(t.m)}</span><b>${t.t}</b></div><span class="tbc" id="tbc"></span><div class="row"><button class="b g" data-act="${run?'tpause':'tgo'}" data-id="${t.id}">${run?'Pause':'Reprendre'}</button><button class="b" data-act="tdone" data-id="${t.id}">Terminé</button><a class="b g" href="#plan">Plan</a></div></div><div class="tbp"><i id="tbp"></i></div>`}
  document.getElementById('tbc').textContent=left>=0?clock(left):clock(left)+' dépassé';
  document.getElementById('tbp').style.width=Math.min(100,sp/(t.m*6e4)*100)+'%';
  document.title=(run?clock(Math.max(0,left)):'Pause')+' · '+t.t.split(' · ').slice(-1)[0].slice(0,40);
  document.querySelectorAll('.tclock[data-tid="'+t.id+'"]').forEach(el=>{el.textContent=`${clock(sp)} écoulées · ${left>=0?clock(left)+' restantes':clock(left)+' de dépassement'}`;el.classList.toggle('ko',left<0)});
}
tbar.addEventListener('click',ev=>{const b=ev.target.closest('[data-act]');if(!b)return;const a=b.dataset.act;
  if(a==='tpause'){tPause();paintBar();if(/#(plan|accueil)?$/.test(location.hash||'#'))keepScroll(()=>{})}
  else if(a==='tgo'){tStart(b.dataset.id);paintBar()}
  else if(a==='tdone'){tDone(b.dataset.id);paintBar();keepScroll(()=>{})}});
setInterval(paintBar,1000);
/* Fiche express */
const FORM=[
['TVA','HT = TTC / 1,2 ; TVA à décaisser = collectée − déductible (immo + ABS) − crédit antérieur'],
['Facture','Brut → rabais, remises, ristournes → net commercial → escompte → net financier (base de la TVA) → TTC'],
['Prorata linéaire','Depuis la mise en service, en jours : année 360, mois 30 (du 10/08 : 20 + 4 × 30 = 140 jours)'],
['Dégressif','Taux linéaire × 1,25 (3-4 ans), 1,75 (5-6), 2,25 (+6) ; depuis le 1er du mois d’acquisition, en mois ; bascule si 1 / années restantes > taux'],
['Stocks','Consommation = achats + SI − SF ; production stockée = SF − SI'],
['Dépréciation','Valeur actuelle = max(valeur vénale, valeur d’usage) ; créance : base HT ; immobilisation : nouvelle base = VA sur la durée restante'],
['Cession','Complément d’amortissement → sortie (28 + 675 / 2) → reprises (29, 145) → prix (462 / 775 + 44571) ; résultat = 775 − 675'],
['Capital','Constitution : 1/2 (SA) ou 1/5 (SARL), nature 100 % ; augmentation : 1/4 du nominal + 100 % de la prime ; SA : 37 000 € minimum'],
['Affectation','RAN débiteur → RL (5 % × (bénéfice − pertes), plafond 10 % du capital) → statutaires → 1er dividende (capital libéré, prorata) → facultatives → superdividende → RAN'],
['Subvention','Reprise au rythme de l’amortissement ; terrain sans clause : 1/10 par an ; cession : reliquat en 777 puis 131 / 139'],
['Change','Créance ↓ ou dette ↑ = perte (476 + provision 6865 / 1515) ; gain = 477 sans produit ; contrepassation à l’ouverture'],
['Emprunts','Coupon = VN × taux ; 163 = PR × n ; 169 = (PR − PE) × n ; annuité constante a = C × i / (1 − (1 + i)⁻ⁿ)'],
['OCA','512 / 161 au prix d’émission ; provision pour prime (6865 / 15) ; conversion : 161 / 1013 (nominal) + 1044 ; reprise 15 / 786'],
['QCM négatif','Réponds si P(juste) > pénalité / (1 + pénalité) : 33 % à −0,5 (une option éliminée suffit)']];
const ACCS=[
['Ch. 1','44566 · 44562 · 44571 · 44551 · 44567 · 44586 · 44587 · 665 · 765 · 413 · 403 · 5114 · 486 · 487 · 4081 · 4181 · 1688 · 6037 · 6031 · 7135 · 416 · 491 · 6817 · 7817 · 654'],
['Ch. 2','2_ · 404 · 1581 · 721 · 722 · 6811 · 28_ · 68725 · 145 · 78725 · 1572 · 6815 · 7815 · 6816 · 29_ · 7816 · 675 · 775 · 462'],
['Ch. 3','4561 · 4562 · 4563 · 109 · 1011 · 1012 · 1013 · 1041 · 1061 · 1063 · 1068 · 110 · 119 · 120 · 457 · 444 · 695 · 131 · 139 · 777 · 15_ · 6815 · 6865 · 7865 · 476 · 477 · 1515'],
['Ch. 4','164 · 661 · 627 · 163 · 169 · 471 · 6861 · 4816 · 791 · 6812 · 6611 · 161 · 1044 · 786 · 612']];
function express(){
  app.innerHTML=`<section class="chead band"><div class="wrap"><h1>Fiche express</h1><p class="lead">À relire lundi soir et mardi matin : les formules, les comptes et les pièges des 4 chapitres sur une seule page.</p></div></section>
<section class="wrap band"><h2>Formules et règles chiffrées</h2>${T(['Thème','À savoir'],FORM,'stack')}
<h2 style="margin-top:30px">Comptes à reconnaître sans hésiter</h2><p class="muted small">Clique sur un numéro pour voir son intitulé ; récite-le avant.</p>
${ACCS.map(([c,l])=>`<p><b>${c}</b> · ${l.split(' · ').map(n=>`<button class="acc" data-act="acc" data-n="${n}">${n}</button>`).join(' ')}</p>`).join('')}
<h2 style="margin-top:30px">Les pièges, chapitre par chapitre</h2><div class="grid2">${CH.map(ch=>{const s=ch.fiche.find(f=>f.id==='pieges');return `<div class="box"><h3>Ch. ${ch.n} · ${ch.title}</h3>${s?s.b:''}</div>`}).join('')}</div></section>`;
}
/* Écritures mixtes */
let MIX=null;
function mixCh(){if(!MIX){const all=CH.flatMap(ch=>ch.ecr);const todo=shuffle(all.filter(e=>S.ecr[e.id]?.st!=='ok')),rest=shuffle(all.filter(e=>S.ecr[e.id]?.st==='ok'));MIX={id:'mix',n:'mixte',title:'Écritures mixtes',ecr:[...todo,...rest].slice(0,15)}}return MIX}
function mix(){
  const ch=mixCh();
  app.innerHTML=`<section class="chead band"><div class="wrap"><h1>Écritures mixtes</h1><p class="lead">15 écritures tirées des 4 chapitres, celles que tu n’as pas encore réussies sans aide d’abord. Comme le jour de l’examen, il faut d’abord reconnaître le mécanisme.</p>
<div class="row" style="margin-top:14px"><button class="b g" data-act="mixnew">Nouvelle série</button><span class="small muted">${S.mixok||0} écriture${(S.mixok||0)>1?'s':''} juste${(S.mixok||0)>1?'s':''} en mode mixte (objectif : 12)</span></div></div></section><section class="wrap band" id="body">${ecritures(ch)}</section>`;
}

/* ---------- Chapitre ---------- */
let CS=null,CF={tag:'Toutes',scope:'due'},QZ=null,QSET={n:20,mode:'exam'},XO={},XH={},EI={},ED={},EH={},ESOL={},EFB={};
function chapter(id,tab){
  const ch=chOf(id),m=mastery(ch);
  const nq=ch.ex.reduce((s,x)=>s+x.qs.length,0);
  const head=`<section class="chead band"><div class="wrap"><p class="small muted" style="margin:0 0 6px;font-weight:700">Chapitre ${ch.n}</p><h1>${ch.title}</h1><p class="lead">${ch.sub}</p>
<div class="metrics">${[['Fiche',m.f,`${ch.fiche.filter(s=>S.read[ch.id+'-'+s.id]).length} / ${ch.fiche.length} sections`],['Flashcards',m.k,`${ch.cards.filter(c=>(S.cards[c.id]?.b||0)>=3).length} / ${ch.cards.length} en boîte 3+`],['QCM',m.q,S.qcm[ch.id]?`meilleure note ${fmt(Math.round(m.q*200)/10)} / 20`:'pas encore fait'],['Écritures',m.e,`${ch.ecr.filter(x=>S.ecr[x.id]?.st==='ok').length} / ${ch.ecr.length} sans aide`],['Exercices',m.x,`${nq} questions`]].map(([l,v,s])=>`<div class="metric"><small>${l}</small><b>${pc(v)}</b><div class="bar" style="margin:6px 0 4px"><i style="width:${Math.round(v*100)}%"></i></div><span class="small muted">${s}</span></div>`).join('')}</div></div></section>
<div class="tabs"><div class="wrap scroll">${TABS.map(([k,l])=>`<a href="#${ch.id}-${k}" class="${k===tab?'on':''}">${l}</a>`).join('')}</div></div>`;
  let body='';
  if(tab==='fiche')body=fiche(ch);
  else if(tab==='cartes')body=cards(ch);
  else if(tab==='qcm')body=qcmView(ch.id,()=>chapterQcmSetup(ch));
  else if(tab==='ecritures')body=ecritures(ch);
  else body=exercices(ch);
  app.innerHTML=head+`<section class="wrap band" id="body">${body}</section>`;
  if(tab==='qcm'&&QZ)startTimer();
}

/* Fiche */
let RAPPEL=false;
function fiche(ch){
  return `<div class="row" style="justify-content:space-between;align-items:flex-start;gap:16px"><div style="max-width:640px"><p style="margin:0">Lis une section, puis active le <b>mode rappel</b> : les notions clés sont masquées, retrouve-les de tête avant de cliquer pour vérifier.</p></div>
<div class="row"><label class="chk"><input type="checkbox" id="rappel" data-act="rappel" ${RAPPEL?'checked':''}> Mode rappel</label><button class="b g" data-act="readall" data-ch="${ch.id}">${ch.fiche.every(f=>S.read[ch.id+'-'+f.id])?'Tout décocher':'Tout cocher (déjà maîtrisé)'}</button></div></div>
<nav class="secnav scroll" aria-label="Sections">${ch.fiche.map((s,i)=>`<a href="#${ch.id}-fiche" data-act="jump" data-to="s-${s.id}">${i+1}. ${s.h.split(':')[0]}</a>`).join('')}</nav>
<div class="fbody ${RAPPEL?'rappel':''}" id="fb">${ch.fiche.map(s=>`<article class="fsec" id="s-${s.id}"><h2>${s.h}</h2>${s.b}
<label class="chk"><input type="checkbox" data-act="read" data-id="${ch.id}-${s.id}" ${S.read[ch.id+'-'+s.id]?'checked':''}> J’ai compris cette section</label></article>`).join('')}</div>
<div class="row" style="margin-top:22px"><a class="b" href="#${ch.id}-cartes">Passer aux flashcards</a><a class="b g" href="#${ch.id}-qcm">Faire le QCM</a></div>`;
}

/* Flashcards */
function cardPool(ch){
  return ch.cards.filter(c=>(CF.tag==='Toutes'||c.t===CF.tag)&&(CF.scope==='all'||isDue(c)));
}
function boxStats(list){const b=[0,0,0,0,0,0];list.forEach(c=>b[S.cards[c.id]?.b||0]++);return `<div class="boxes">${['Nouvelles','Boîte 1','Boîte 2','Boîte 3','Boîte 4','Boîte 5'].map((l,i)=>`<div><b>${b[i]}</b>${l}</div>`).join('')}</div>`}
function cards(ch){
  if(CS&&CS.ch===ch.id)return cardSession();
  const tags=['Toutes',...new Set(ch.cards.map(c=>c.t))];
  const pool=cardPool(ch);
  return `<div class="grid2"><div><h2>Flashcards du chapitre ${ch.n}</h2><p class="muted">Lis la question, formule ta réponse à voix haute ou par écrit, puis retourne la carte. Sois sévère : « Je savais » veut dire la réponse complète.</p>
<p class="small" style="font-weight:700;margin-bottom:6px">Type</p><div class="row">${tags.map(t=>`<button class="chip ${CF.tag===t?'on':''}" data-act="ctag" data-v="${t}">${t}</button>`).join('')}</div>
<p class="small" style="font-weight:700;margin:14px 0 6px">Cartes</p><div class="row"><button class="chip ${CF.scope==='due'?'on':''}" data-act="cscope" data-v="due">À revoir aujourd’hui</button><button class="chip ${CF.scope==='all'?'on':''}" data-act="cscope" data-v="all">Toutes</button></div>
<div class="row" style="margin-top:18px"><button class="b" data-act="cstart" data-ch="${ch.id}" ${pool.length?'':'disabled'}>Commencer (${pool.length} carte${pool.length>1?'s':''})</button></div>
${pool.length?'':'<p class="muted small">Rien à revoir aujourd’hui avec ce filtre : choisis « Toutes » pour t’entraîner quand même.</p>'}</div>
<div><h3>Répartition dans les boîtes</h3>${boxStats(ch.cards)}<p class="small muted">Mode sprint jusqu’à l’examen : une carte sue revient après 10 min, 4 h, 20 h puis 44 h. Boîte 3 et plus = notion ancrée. Une erreur la renvoie en boîte 1.</p></div></div>`;
}
function startCards(list,title,chid){CS={ch:chid,q:list,i:0,flip:false,ok:0,mid:0,ko:0,re:new Set(),title}}
function cardSession(){
  if(CS.i>=CS.q.length){const t=CS.ok+CS.mid+CS.ko;return `<div class="box soft" style="max-width:720px"><h2>Série terminée</h2><p>${t} réponses : <b class="ok">${CS.ok} sues</b>, ${CS.mid} hésitantes, <b class="ko">${CS.ko} à revoir</b>.</p><div class="row"><button class="b" data-act="cend">Retour</button></div></div>`}
  const c=CS.q[CS.i],ch=chOf(c.ch),box=S.cards[c.id]?.b||0;
  return `<div style="max-width:820px"><div class="row" style="justify-content:space-between"><span class="small muted"><b>${CS.title}</b> · carte ${CS.i+1} / ${CS.q.length}</span><button class="b g" data-act="cend">Arrêter</button></div>
<div class="prog"><i style="width:${Math.round(CS.i/CS.q.length*100)}%"></i></div>
<button class="fc" data-act="flip" aria-label="Retourner la carte"><span class="row"><span class="tag">${c.t}</span><span class="tag">Ch. ${ch.n}</span><span class="tag">${box?'Boîte '+box:'Nouvelle'}</span></span><span class="q">${c.q}</span>${CS.flip?`<span class="a">${c.a}</span>`:'<span class="muted small">Clique ou appuie sur Espace pour retourner</span>'}</button>
${CS.flip?`<div class="row" style="margin-top:14px"><button class="b g" data-act="grade" data-v="ko">1 · Pas su</button><button class="b g" data-act="grade" data-v="mid">2 · Hésitant</button><button class="b" data-act="grade" data-v="ok">3 · Je savais</button></div>`:''}</div>`;
}
function grade(v){
  const c=CS.q[CS.i];const s=S.cards[c.id]||{b:0,d:0};
  if(v==='ok'){s.b=Math.min(5,(s.b||0)+1);s.t=Date.now()+IMS[s.b];CS.ok++}
  else if(v==='mid'){s.b=Math.max(1,s.b||1);s.t=Date.now()+IMS[1];CS.mid++}
  else{s.b=1;s.t=Date.now();CS.ko++;if(!CS.re.has(c.id)){CS.re.add(c.id);CS.q.push(c)}}
  S.cards[c.id]=s;save();CS.i++;CS.flip=false;
}

/* QCM */
function chapterQcmSetup(ch){
  return `<div class="grid2"><div><h2>QCM du chapitre ${ch.n}</h2><p class="muted">${ch.qcm.length} questions, options mélangées à chaque série. Une bonne réponse rapporte 1 point, une mauvaise en retire selon le barème, l’abstention vaut 0.</p>
${qcmOptions()}
<div class="row" style="margin-top:18px"><button class="b" data-act="qstart" data-ch="${ch.id}">Lancer le QCM</button></div></div>
<div class="box soft"><h3>Ton historique</h3>${S.qcm[ch.id]?`<p>Meilleure note : <b>${fmt(Math.round(S.qcm[ch.id].best*200)/10)} / 20</b><br>Dernière note : ${fmt(Math.round(S.qcm[ch.id].last*200)/10)} / 20<br>Séries passées : ${S.qcm[ch.id].n}</p>`:'<p class="muted">Aucune série pour l’instant.</p>'}
<p class="small muted">Questions de ce chapitre dans « Mes erreurs » : ${ch.qcm.filter(q=>S.wrong[q.id]).length}</p></div></div>`;
}
function qcmOptions(){
  return `<p class="small" style="font-weight:700;margin:14px 0 6px">Nombre de questions</p><div class="row">${[10,20,0].map(n=>`<button class="chip ${QSET.n===n?'on':''}" data-act="qn" data-v="${n}">${n||'Toutes'}</button>`).join('')}</div>
<p class="small" style="font-weight:700;margin:14px 0 6px">Barème</p><div class="row">${PENS.map(p=>`<button class="chip ${(S.pen||0.5)===p?'on':''}" data-act="pen" data-v="${p}">${penTxt(p)}</button>`).join('')}</div>
<p class="small" style="font-weight:700;margin:14px 0 6px">Mode</p><div class="row"><button class="chip ${QSET.mode==='exam'?'on':''}" data-act="qmode" data-v="exam">Examen : correction à la fin</button><button class="chip ${QSET.mode==='train'?'on':''}" data-act="qmode" data-v="train">Entraînement : correction immédiate</button></div>`;
}
function startQcm(list,o){
  QZ={key:o.key,title:o.title,back:o.back,mode:o.mode,pen:o.pen,qs:list.map(q=>({src:q,o:shuffle(q.o.map((t,j)=>({t,ok:j===q.a})))})),i:0,ans:Array(list.length).fill(null),chk:Array(list.length).fill(false),end:o.min?Date.now()+o.min*60000:0,done:false,res:null};
}
function qcmView(scope,setup){
  if(!QZ||QZ.scope!==scope)return setup();
  if(QZ.done)return qcmResults();
  const z=QZ,q=z.qs[z.i],a=z.ans[z.i],ck=z.chk[z.i],L='ABCD';
  const opt=(o,j)=>{let c='opt';if(ck){if(o.ok)c+=' good';else if(a===j)c+=' bad'}else if(a===j)c+=' sel';return `<button class="${c}" data-act="pick" data-j="${j}" ${ck?'disabled':''}><span class="l">${L[j]}</span><span>${o.t}</span></button>`};
  const answered=z.ans.filter(x=>x!==null).length;
  return `<div style="max-width:860px"><div class="row" style="justify-content:space-between"><span class="small muted"><b>${z.title}</b> · ${z.mode==='exam'?'mode examen':'mode entraînement'} · barème ${penTxt(z.pen)}</span>${z.end?'<span class="timer" id="tm"></span>':''}</div>
<div class="prog"><i style="width:${Math.round((z.i)/z.qs.length*100)}%"></i></div>
<p class="small muted" style="margin:0">Question ${z.i+1} / ${z.qs.length} · ${answered} répondue${answered>1?'s':''}${q.src.ch?` · chapitre ${chOf(q.src.ch).n}`:''}</p>
<p class="qtext">${q.src.q}</p>
${q.o.map(opt).join('')}
<button class="opt pass ${a===-1&&!ck?'sel':''}" data-act="pick" data-j="-1" ${ck?'disabled':''}><span class="l">–</span><span>Je ne réponds pas (0 point)</span></button>
${ck?`<div class="fb ${a===-1?'':q.o[a]?.ok?'good':'bad'}"><b>${a===-1?'Abstention : 0 point.':q.o[a]?.ok?'Bonne réponse : +1.':`Mauvaise réponse : −${fmt(z.pen)}.`}</b> ${q.src.e}</div>`:''}
<div class="row" style="margin-top:16px;justify-content:space-between"><div class="row">${z.mode==='exam'&&z.i>0?'<button class="b g" data-act="qprev">Précédente</button>':''}
${z.mode==='train'&&!ck?`<button class="b" data-act="qcheck" ${a===null?'disabled':''}>Valider</button>`:''}
${(z.mode==='exam'||ck)&&z.i<z.qs.length-1?`<button class="b" data-act="qnext">Suivante</button>`:''}
${(z.mode==='exam'||ck)&&z.i===z.qs.length-1?`<button class="b" data-act="qfinish">Terminer et voir la note</button>`:''}</div>
<button class="b g" data-act="qquit">Abandonner</button></div></div>`;
}
function finishQcm(){
  const z=QZ;let good=0,bad=0,pass=0;
  z.qs.forEach((q,i)=>{const a=z.ans[i];if(a===null||a===-1){pass++;S.wrong[q.src.id]=(S.wrong[q.src.id]||0)+1}else if(q.o[a].ok){good++;delete S.wrong[q.src.id]}else{bad++;S.wrong[q.src.id]=(S.wrong[q.src.id]||0)+1}});
  const raw=good-bad*z.pen,ratio=Math.max(0,raw)/z.qs.length;
  z.res={good,bad,pass,raw,ratio};z.done=true;
  if(z.key){const r=S.qcm[z.key]||{best:0,n:0};r.best=Math.max(r.best,ratio);r.last=ratio;r.n++;S.qcm[z.key]=r}
  save();stopTimer();
}
function qcmResults(){
  const z=QZ,r=z.res,L='ABCD';
  const wrongs=z.qs.filter((q,i)=>{const a=z.ans[i];return a===null||a===-1||!q.o[a].ok});
  return `<div class="grid2" style="align-items:start"><div><p class="small muted" style="margin:0"><b>${z.title}</b> · barème ${penTxt(z.pen)}</p><div class="score">${fmt(Math.round(r.ratio*200)/10)}<span style="font-size:.4em"> / 20</span></div>
<p>${fmt(r.raw)} point${Math.abs(r.raw)>1?'s':''} sur ${z.qs.length} : <b class="ok">${r.good} justes</b>, <b class="ko">${r.bad} fausses</b> (−${fmt(r.bad*z.pen)}), ${r.pass} sans réponse.</p>
<div class="row">${wrongs.length?`<button class="b" data-act="qredo">Refaire mes ${wrongs.length} erreur${wrongs.length>1?'s':''}</button>`:''}${wrongs.length?`<button class="b g" data-act="tgodiag">${SAMPLE?'Faire analyser mes erreurs par le tuteur':'Envoyer mes erreurs au tuteur'}</button>`:''}<button class="b g" data-act="qquit">Nouvelle série</button></div></div>
<div class="box soft"><h3>Lecture</h3><p class="small">${r.bad>r.good/2?'Beaucoup de réponses fausses : avec ce barème, une réponse au hasard te coûte des points. Abstiens-toi tant que tu ne peux pas éliminer au moins une option.':r.pass>z.qs.length/3?'Beaucoup d’abstentions : retourne aux flashcards du chapitre pour fixer les définitions, puis refais la série.':'Bon équilibre. Repasse les questions ratées dans quelques jours pour vérifier que c’est acquis.'}</p></div></div>
<h2 style="margin-top:30px">Correction</h2>
${z.qs.map((q,i)=>{const a=z.ans[i],ok=a!==null&&a!==-1&&q.o[a].ok,ci=q.o.findIndex(o=>o.ok);return `<div class="res"><p style="margin:0 0 6px"><b class="${ok?'ok':a===null||a===-1?'':'ko'}">${ok?'Juste':a===null||a===-1?'Sans réponse':'Faux'}</b> · ${i+1}. ${q.src.q}</p>
<p class="small" style="margin:0">${a!==null&&a!==-1&&!ok?`Ta réponse : ${L[a]}. ${q.o[a].t}<br>`:''}<b>Bonne réponse : ${L[ci]}. ${q.o[ci].t}</b></p><p class="small muted" style="margin:4px 0 0">${q.src.e}</p></div>`}).join('')}`;
}
function startTimer(){
  stopTimer();if(!QZ||!QZ.end||QZ.done)return;
  const tick=()=>{const el=document.getElementById('tm');const s=Math.max(0,Math.round((QZ.end-Date.now())/1000));if(el)el.textContent=`${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`;if(s<=0){finishQcm();render()}};
  tick();TIMER=setInterval(tick,1000);
}
let TIMER=null;
function stopTimer(){if(TIMER){clearInterval(TIMER);TIMER=null}}

/* Écritures */
function evalEntry(e,lines){
  const alt=e.alt||{};
  const okAcc=(u,x)=>!!u&&(u===x||u.startsWith(x)||(alt[x]||[]).some(a=>u===a||u.startsWith(a)));
  const U=[],bad=[];
  lines.forEach(l=>{const c=l.c.trim(),d=num(l.d),k=num(l.k);if(!c&&!d&&!k)return;
    if(isNaN(d)||isNaN(k)){bad.push(`Le montant de la ligne ${esc(c)||'sans compte'} est illisible.`);return}
    if(d&&k){bad.push(`La ligne ${esc(c)} a un débit et un crédit : une ligne n’a qu’un seul sens.`);return}
    if(!c){bad.push('Une ligne a un montant mais pas de compte.');return}
    if(!d&&!k){bad.push(`Le compte ${esc(c)} n’a pas de montant.`);return}
    U.push({c,side:d?'D':'C',amt:d||k,used:false})});
  const E=e.L.map(l=>({c:l[0],side:l[1]?'D':'C',amt:l[1]||l[2],r:null}));
  for(const x of E){const u=U.find(u=>!u.used&&okAcc(u.c,x.c)&&u.side===x.side&&Math.abs(u.amt-x.amt)<0.015);if(u){u.used=true;x.r='ok'}}
  for(const x of E.filter(x=>!x.r)){const u=U.find(u=>!u.used&&okAcc(u.c,x.c)&&u.side===x.side);if(u){u.used=true;x.r='mnt';x.u=u}}
  for(const x of E.filter(x=>!x.r)){const u=U.find(u=>!u.used&&okAcc(u.c,x.c));if(u){u.used=true;x.r='sens';x.u=u}}
  for(const x of E.filter(x=>!x.r)){const u=U.find(u=>!u.used&&u.side===x.side);if(u){u.used=true;x.r='cpt';x.u=u}}
  E.filter(x=>!x.r).forEach(x=>x.r='manque');
  const extra=U.filter(u=>!u.used);
  const td=U.reduce((s,u)=>s+(u.side==='D'?u.amt:0),0),tc=U.reduce((s,u)=>s+(u.side==='C'?u.amt:0),0);
  return {E,extra,bad,td,tc,ok:!bad.length&&E.every(x=>x.r==='ok')&&!extra.length};
}
const SIDE={D:'débit',C:'crédit'};
function feedback(e,res){
  if(res.ok)return `<div class="fb good"><b>Écriture juste.</b> ${e.x}</div>`;
  const m=[],types=new Set();
  res.bad.forEach(b=>{m.push(b);types.add('saisie')});
  if(Math.abs(res.td-res.tc)>0.015){m.push(`Écriture déséquilibrée : débit ${fmt(res.td)}, crédit ${fmt(res.tc)} (écart ${fmt(Math.abs(res.td-res.tc))}).`);types.add('equi')}
  res.E.forEach(x=>{
    if(x.r==='mnt'){m.push(`<b>${esc(x.u.c)}</b> est le bon compte, du bon côté, mais le montant est faux. Reprends ton calcul (HT ou TTC ? prorata ? base ?).`);types.add('mnt')}
    if(x.r==='sens'){m.push(`<b>${esc(x.u.c)}</b> est le bon compte mais il est au ${SIDE[x.u.side]} : vérifie le sens (ressource ou emploi ? augmentation ou diminution ?).`);types.add('sens')}
    if(x.r==='cpt'){m.push(`Au ${SIDE[x.side]}, <b>${esc(x.u.c)}</b>${accName(x.u.c)?' ('+esc(accName(x.u.c))+')':''} ne convient pas : quel compte traduit vraiment cette opération ?`);types.add('cpt')}
  });
  const miss={D:0,C:0};res.E.filter(x=>x.r==='manque').forEach(x=>miss[x.side]++);
  ['D','C'].forEach(s=>{if(miss[s]){m.push(`Il manque ${miss[s]} ligne${miss[s]>1?'s':''} au ${SIDE[s]}.`);types.add('manque')}});
  res.extra.forEach(u=>{m.push(`La ligne <b>${esc(u.c)}</b> au ${SIDE[u.side]} est en trop.`);types.add('trop')});
  const n=res.E.filter(x=>x.r==='ok').length;
  return {html:`<div class="fb bad"><b>${n} ligne${n>1?'s':''} juste${n>1?'s':''} sur ${res.E.length}.</b><ul>${m.map(x=>`<li>${x}</li>`).join('')}</ul></div>`,types};
}
const ETYPES={cpt:'Choix du compte',sens:'Sens débit / crédit',mnt:'Montant ou calcul',manque:'Ligne oubliée',trop:'Ligne en trop',equi:'Déséquilibre',saisie:'Saisie incomplète'};
function draft(e){if(!ED[e.id])ED[e.id]=Array.from({length:Math.max(3,e.L.length)},()=>({c:'',d:'',k:''}));return ED[e.id]}
function ecritures(ch){
  const i=Math.min(EI[ch.id]||0,ch.ecr.length-1),e=ch.ecr[i],r=S.ecr[e.id]||{},lines=draft(e),hs=EH[e.id]||0;
  const st=x=>S.ecr[x.id]?.st;
  let td=0,tc=0;lines.forEach(l=>{const d=num(l.d),k=num(l.k);if(!isNaN(d))td+=d;if(!isNaN(k))tc+=k});
  const canSol=(r.att||0)>=1||hs>=e.h.length;
  const err=(ch.id==='mix'||ch.id==='tuto')?CH.reduce((o,c)=>{Object.entries(S.err[c.id]||{}).forEach(([k,v])=>o[k]=(o[k]||0)+v);return o},{}):S.err[ch.id]||{};const errN=Object.values(err).reduce((s,v)=>s+v,0);
  return `<div class="row" style="justify-content:space-between;align-items:flex-end"><div><h2 style="margin:0">Écritures à passer</h2><p class="muted small" style="margin:4px 0 0">Saisis le compte (le libellé s’affiche) et le montant. Tu peux taper un calcul : 8000*1,2.</p></div>
<span class="small muted">${ch.ecr.filter(x=>st(x)==='ok').length} / ${ch.ecr.length} réussies sans aide</span></div>
<div class="ilist scroll" style="margin-top:14px" role="tablist">${ch.ecr.map((x,j)=>`<button class="${j===i?'cur':''} ${st(x)?'s-'+st(x):''}" data-act="esel" data-i="${j}" title="${esc(x.t)}" aria-label="Écriture ${j+1} : ${esc(x.t)}">${j+1}</button>`).join('')}</div>
<div class="ew">
<div><div class="row"><span class="lv">${LV[e.lvl]}</span>${r.st?`<span class="tag">${{ok:'Réussie sans aide',aide:'Réussie avec indices',vu:'Corrigé consulté',ko:'À reprendre'}[r.st]}</span>`:''}</div>
<h3 style="margin-top:10px">${i+1}. ${e.t}</h3><div class="enonce">${e.txt}</div>
<div class="jg" id="jg"><div class="jh"><span>Compte</span><span>Intitulé</span><span style="text-align:right">Débit</span><span style="text-align:right">Crédit</span><span></span></div>
${lines.map((l,j)=>`<div class="jl"><input id="c-${j}" data-f="c" data-j="${j}" value="${esc(l.c)}" inputmode="numeric" placeholder="Compte" aria-label="Compte ligne ${j+1}" autocomplete="off"><span class="nm" id="nm-${j}">${esc(accName(l.c))}</span><input class="n" data-f="d" data-j="${j}" value="${esc(l.d)}" inputmode="decimal" placeholder="Débit" aria-label="Débit ligne ${j+1}" autocomplete="off"><input class="n" data-f="k" data-j="${j}" value="${esc(l.k)}" inputmode="decimal" placeholder="Crédit" aria-label="Crédit ligne ${j+1}" autocomplete="off"><button class="x" data-act="edel" data-j="${j}" aria-label="Supprimer la ligne ${j+1}">×</button></div>`).join('')}
<div class="jt"><span>Totaux</span><span class="small" id="ecart">${Math.abs(td-tc)>0.015?`<span class="ko">Écart ${fmt(Math.abs(td-tc))}</span>`:''}</span><span class="n" id="td">${fmt(td)}</span><span class="n" id="tc">${fmt(tc)}</span><span></span></div></div>
<div class="row" style="margin-top:12px"><button class="b" data-act="echeck">Vérifier</button><button class="b g" data-act="eadd">+ Ligne</button><button class="b g" data-act="ehint" ${hs>=e.h.length?'disabled':''}>Indice ${Math.min(hs+1,e.h.length)} / ${e.h.length}</button><button class="b g" data-act="esol" ${canSol?'':'disabled'}>Voir le corrigé</button><button class="b g" data-act="ereset">Recommencer</button></div>
${canSol?'':'<p class="small muted">Le corrigé se débloque après une première vérification ou tous les indices.</p>'}
${e.h.slice(0,hs).map((h,j)=>`<div class="hint"><b>Indice ${j+1}.</b> ${h}</div>`).join('')}
<div id="efb">${EFB[e.id]||''}${EFB[e.id]&&EFB[e.id].includes('fb bad')&&ch.id!=='tuto'?`<div class="row" style="margin-top:10px"><button class="b g" data-act="tecr">${SAMPLE?'Explique-moi mon erreur (tuteur)':'Envoyer cette erreur au tuteur'}</button></div>`:''}</div>
${ESOL[e.id]?`<div class="sol"><h4>Corrigé</h4>${J({L:e.L})}<p style="margin:0">${e.x}</p></div>`:''}
<div class="row" style="margin-top:16px">${i>0?`<button class="b g" data-act="esel" data-i="${i-1}">Précédente</button>`:''}${i<ch.ecr.length-1?`<button class="b g" data-act="esel" data-i="${i+1}">Suivante</button>`:''}</div></div>
<aside class="box soft"><h3>Ton profil d’erreurs</h3>${errN?Object.keys(ETYPES).filter(k=>err[k]).sort((a,b)=>err[b]-err[a]).map(k=>`<div class="erow" style="grid-template-columns:minmax(0,1fr) 40px"><span class="small">${ETYPES[k]}</span><b>${err[k]}</b><div class="bar" style="grid-column:1/-1"><i style="width:${Math.round(err[k]/errN*100)}%"></i></div></div>`).join('')+`<p class="small muted">${advice(err)}</p>`:'<p class="small muted">Vide pour l’instant. Chaque vérification classe tes erreurs : compte, sens, montant, oubli.</p>'}</aside></div>`;
}
function advice(err){
  const top=Object.keys(ETYPES).filter(k=>err[k]).sort((a,b)=>err[b]-err[a])[0];
  return {cpt:'Tu hésites surtout sur les comptes : revois les cartes de type « Compte » et la section « écritures de base » de la fiche.',sens:'Tu inverses souvent débit et crédit : demande-toi pour chaque compte s’il augmente ou diminue, et s’il est à l’actif ou au passif.',mnt:'Tes comptes sont bons mais tes montants dérivent : pose le calcul (HT/TTC, prorata en jours de 360) avant de saisir.',manque:'Tu oublies des lignes : vérifie systématiquement TVA, contrepartie et écritures liées (dépréciation, reprise).',trop:'Tu ajoutes des lignes inutiles : chaque compte doit traduire un fait de l’énoncé.',equi:'Contrôle l’équilibre débit = crédit avant de valider.',saisie:'Complète chaque ligne : un compte, un seul sens, un montant.'}[top]||'';
}

/* Exercices */
function exercices(ch){
  const open=XO[ch.id];
  if(open==null)return `<h2>Exercices et sujets type CC</h2><p class="muted">Rédige ta réponse (brouillon enregistré dans ce navigateur), demande un indice si tu bloques, puis compare au corrigé et note-toi.</p>
<div class="grid3">${ch.ex.map((x,i)=>{const g=S.ex[x.id]?.g||{};const done=Object.keys(g).length;return `<button class="box xcard" data-act="xopen" data-i="${i}"><span class="row"><span class="lv">${LV[x.lvl]}</span><span class="tag">${x.qs.length} question${x.qs.length>1?'s':''}</span></span><b style="display:block;font-size:18px;margin:10px 0 6px">${x.t}</b><span class="small muted">${done?`${done} / ${x.qs.length} auto-évaluée${done>1?'s':''} · ${Object.values(g).filter(v=>v==='j').length} juste${Object.values(g).filter(v=>v==='j').length>1?'s':''}`:'Pas encore commencé'}</span></button>`}).join('')}</div>`;
  const x=ch.ex[open],st=S.ex[x.id]||{d:{},g:{},s:{}};
  return `<button class="b g" data-act="xclose">← Tous les exercices</button>
<div class="row" style="margin-top:16px"><span class="lv">${LV[x.lvl]}</span></div><h2 style="margin-top:10px">${x.t}</h2><div class="enonce">${x.txt}</div>
${x.qs.map((q,i)=>{const h=XH[x.id+'-'+i]||0,d=st.d?.[i]||'',shown=st.s?.[i],g=st.g?.[i];const can=d.trim().length>=15||h>=q.h.length;
return `<div class="xq"><p style="font-weight:700;font-size:17px;margin:0 0 10px">Question ${i+1}. ${q.q}</p>
<textarea data-xd="${x.id}" data-i="${i}" placeholder="Ta réponse : calculs, comptes, justification…" aria-label="Réponse à la question ${i+1}">${esc(d)}</textarea>
<div class="row" style="margin-top:8px"><button class="b g" data-act="xhint" data-i="${i}" ${h>=q.h.length?'disabled':''}>Indice ${Math.min(h+1,q.h.length)} / ${q.h.length}</button><button class="b ${shown?'g':''}" data-act="xsol" data-i="${i}" ${can?'':'disabled'}>${shown?'Masquer le corrigé':'Voir le corrigé'}</button>${can?'':'<span class="small muted">Écris au moins une ébauche ou consulte les indices.</span>'}</div>
${q.h.slice(0,h).map((t,j)=>`<div class="hint"><b>Indice ${j+1}.</b> ${t}</div>`).join('')}
${shown?`<div class="sol"><h4>Corrigé</h4>${q.s}<p class="small" style="font-weight:700;margin:14px 0 0">Ta réponse était :</p><div class="ptsel">${[['j','Juste'],['p','Partielle'],['f','Fausse']].map(([v,l])=>`<button class="chip ${g===v?'on':''}" data-act="xgrade" data-i="${i}" data-v="${v}">${l}</button>`).join('')}</div></div>`:''}</div>`}).join('')}
<div class="row" style="margin-top:10px">${open>0?`<button class="b g" data-act="xopen" data-i="${open-1}">Exercice précédent</button>`:''}${open<ch.ex.length-1?`<button class="b" data-act="xopen" data-i="${open+1}">Exercice suivant</button>`:''}</div>`;
}

/* Examens */
function exams(){
  const r=S.qcm.exam;
  app.innerHTML=`<section class="chead band"><div class="wrap"><h1>Examens</h1><p class="lead">Mets-toi en conditions réelles : chrono, aucune aide, correction seulement à la fin.</p></div></section>
<section class="wrap band" id="body">${qcmView('exam',()=>`<div class="grid2" style="align-items:start"><div class="box"><h2>Examen blanc QCM</h2><p>20 questions tirées des 4 chapitres (5 par chapitre), 20 minutes, points négatifs, correction à la fin.</p>
<p class="small" style="font-weight:700;margin:14px 0 6px">Barème</p><div class="row">${PENS.map(p=>`<button class="chip ${(S.pen||0.5)===p?'on':''}" data-act="pen" data-v="${p}">${penTxt(p)}</button>`).join('')}</div>
<div class="row" style="margin-top:18px"><button class="b" data-act="xstart">Lancer l’examen blanc</button></div>
${r?`<p class="small muted">Meilleure note : ${fmt(Math.round(r.best*200)/10)} / 20 · ${r.n} tentative${r.n>1?'s':''}</p>`:''}</div>
<div>${AN.map(a=>`<a class="box xcard" href="#${a.id}"><span class="tag">${a.kind||'Annale'}</span><b style="display:block;font-size:20px;margin:10px 0 6px">${a.t}</b><p class="muted" style="margin:0">${a.qs.length} questions, ${a.dur} minutes. Sujet seul, puis corrigé détaillé, barème sur 20 et auto-notation.${S.cc[a.id]?.note!=null?` Dernière note : <b>${fmt(S.cc[a.id].note)} / 20</b>.`:''}</p></a>`).join('<div style="height:12px"></div>')}<div style="height:12px"></div><a class="box xcard" href="#mix"><span class="tag">Écritures</span><b style="display:block;font-size:20px;margin:10px 0 6px">Écritures mixtes des 4 chapitres</b><p class="muted" style="margin:0">15 écritures mélangées, les non réussies d’abord.</p></a></div></div>`)}</section>`;
  if(QZ&&QZ.scope==='exam')startTimer();
}
let CCT={};
function annale(id){
  const a=AN.find(x=>x.id===id),st=S.cc[id]||(S.cc[id]={d:{},sc:{},done:false});
  const tot=a.qs.reduce((s,q)=>s+q.pts,0);
  const note=a.qs.reduce((s,q,i)=>s+(st.sc[i]||0),0);
  app.innerHTML=`<section class="chead band"><div class="wrap"><p class="small muted" style="margin:0 0 6px;font-weight:700">${a.kind||'Annale'} · ${a.dur} minutes · barème sur ${tot}</p><h1>${a.t}</h1>${a.intro}
<div class="row">${st.done?`<span class="tag">Copie rendue</span><button class="b g" data-act="ccreset">Recommencer le sujet</button>`:CCT[id]?`<span class="timer" id="cct"></span><button class="b" data-act="ccdone">Rendre ma copie</button>`:`<button class="b" data-act="ccgo">Démarrer le chrono</button><button class="b g" data-act="ccdone">Rendre ma copie</button>`}</div></div></section>
<section class="wrap band">${st.done?`<div class="slab" style="max-width:520px;margin-bottom:24px"><div><div class="fig">${fmt(note)}<span style="font-size:.4em"> / ${tot}</span></div><p style="margin:.4em 0 0">Note-toi question par question avec le barème ci-dessous ; la note se met à jour.</p></div></div>`:''}
${a.qs.map((q,i)=>`<div class="xq"><div class="row" style="justify-content:space-between"><span class="tag">${fmt(q.pts)} point${q.pts>1?'s':''}</span></div><div style="font-size:17px;margin:10px 0">${q.q}</div>
<textarea data-ccd="${id}" data-i="${i}" placeholder="Ta copie pour cette question" aria-label="Réponse question ${i+1}" ${st.done?'readonly':''}>${esc(st.d[i]||'')}</textarea>
${st.done?`<div class="sol"><h4>Corrigé</h4>${q.s}<p class="small" style="font-weight:700;margin:14px 0 0">Tes points :</p><div class="ptsel">${Array.from({length:q.pts*2+1},(_,k)=>k/2).map(v=>`<button class="chip ${(st.sc[i]??-1)===v?'on':''}" data-act="ccsc" data-i="${i}" data-v="${v}">${fmt(v)}</button>`).join('')}</div></div>`:''}</div>`).join('')}
${st.done?'':'<div class="row" style="margin-top:18px"><button class="b" data-act="ccdone">Rendre ma copie</button></div>'}</section>`;
  if(CCT[id]&&!st.done){const tick=()=>{const el=document.getElementById('cct');const s=Math.round((CCT[id]-Date.now())/1000);if(el)el.textContent=s>=0?`${Math.floor(s/60)}:${String(s%60).padStart(2,'0')} restantes`:`Temps dépassé de ${Math.floor(-s/60)} min`};tick();TIMER=setInterval(tick,1000)}
}

/* Révision du jour et erreurs */
function revision(){
  const all=CH.flatMap(ch=>ch.cards.filter(isDue));
  if(!CS||CS.ch!=='all'){if(all.length){const ord=shuffle(all).sort((a,b)=>(S.cards[a.id]?.b||0)-(S.cards[b.id]?.b||0));startCards(ord.slice(0,40),'Révision du jour','all')}}
  app.innerHTML=`<section class="chead band"><div class="wrap"><h1>Révision du jour</h1><p class="lead">Les cartes dues des 4 chapitres, les plus fragiles d’abord (40 au maximum par série).</p></div></section><section class="wrap band" id="body">${CS&&CS.ch==='all'?cardSession():'<p>Aucune carte à revoir aujourd’hui. Reviens demain, ou entraîne-toi chapitre par chapitre.</p><a class="b" href="#accueil">Accueil</a>'}</section>`;
}
function errors(){
  const wq=Object.keys(S.wrong).filter(id=>QBY[id]);
  const ecrTodo=CH.flatMap(ch=>ch.ecr.filter(e=>{const s=S.ecr[e.id]?.st;return s&&s!=='ok'}));
  const b1=CH.flatMap(ch=>ch.cards.filter(c=>S.cards[c.id]?.b===1));
  const err={};CH.forEach(ch=>Object.entries(S.err[ch.id]||{}).forEach(([k,v])=>err[k]=(err[k]||0)+v));
  const errN=Object.values(err).reduce((s,v)=>s+v,0);
  const exF=CH.flatMap(ch=>ch.ex.flatMap(x=>x.qs.map((q,i)=>({ch,x,i,g:S.ex[x.id]?.g?.[i]})).filter(o=>o.g==='f'||o.g==='p')));
  app.innerHTML=`<section class="chead band"><div class="wrap"><h1>Mes erreurs</h1><p class="lead">Ce que tu as raté, à refaire jusqu’à le réussir sans aide.</p></div></section>
<section class="wrap band" id="body">${qcmView('err',()=>`<div class="grid2" style="align-items:start">
<div class="box"><h2>QCM ratés</h2><p><b style="font-size:28px">${wq.length}</b> question${wq.length>1?'s':''} fausse${wq.length>1?'s':''} ou sans réponse.</p>
${CH.map(ch=>{const n=ch.qcm.filter(q=>S.wrong[q.id]).length;return n?`<p class="small" style="margin:2px 0">Chapitre ${ch.n} : ${n}</p>`:''}).join('')}
<div class="row" style="margin-top:12px"><button class="b" data-act="werr" ${wq.length?'':'disabled'}>Les refaire en entraînement</button></div><p class="small muted">Une question réussie sort de la liste.</p></div>
<div class="box"><h2>Profil d’erreurs aux écritures</h2>${errN?Object.keys(ETYPES).filter(k=>err[k]).sort((a,b)=>err[b]-err[a]).map(k=>`<div class="erow"><span class="small">${ETYPES[k]}</span><div class="bar"><i style="width:${Math.round(err[k]/errN*100)}%"></i></div><b>${err[k]}</b></div>`).join('')+`<p class="small muted">${advice(err)}</p>`:'<p class="muted">Aucune erreur enregistrée.</p>'}</div>
<div class="box"><h2>Écritures à reprendre</h2>${ecrTodo.length?ecrTodo.map(e=>`<p style="margin:6px 0"><a href="#${e.ch}-ecritures" data-act="egoto" data-ch="${e.ch}" data-i="${chOf(e.ch).ecr.indexOf(e)}">Ch. ${chOf(e.ch).n} · ${e.t}</a> <span class="small muted">(${{aide:'avec indices',vu:'corrigé vu',ko:'non réussie'}[S.ecr[e.id].st]})</span></p>`).join(''):'<p class="muted">Rien à reprendre.</p>'}</div>
<div class="box"><h2>Cartes en boîte 1</h2><p><b style="font-size:28px">${b1.length}</b> carte${b1.length>1?'s':''} ratée${b1.length>1?'s':''} récemment.</p><div class="row"><button class="b" data-act="b1" ${b1.length?'':'disabled'}>Les revoir</button></div>
${exF.length?`<h3 style="margin-top:20px">Questions d’exercices à refaire</h3>${exF.map(o=>`<p style="margin:6px 0"><a href="#${o.ch.id}-exercices" data-act="xgoto" data-ch="${o.ch.id}" data-i="${o.ch.ex.indexOf(o.x)}">Ch. ${o.ch.n} · ${o.x.t}, question ${o.i+1}</a> <span class="small muted">(${o.g==='f'?'fausse':'partielle'})</span></p>`).join('')}`:''}</div></div>`)}</section>`;
  if(QZ&&QZ.scope==='err')startTimer();
}

/* ---------- Tuteur : Claude analyse les erreurs et crée des exercices sur mesure ---------- */
let SAMPLE=null,TQ={};const TUT={busy:false,err:'',ans:'',ask:'',ch:'ch1',mode:'',focus:null,auto:null};
try{const u=window.claude&&window.claude.use;if(typeof u==='function')u('sample').then(s=>{SAMPLE=s||null;if(SAMPLE&&/^#(tuteur|ch\d-qcm|ch\d-ecritures|mix)$/.test(location.hash))keepScroll(()=>{})}).catch(()=>{})}catch(e){}
const txt=h=>{try{return new DOMParser().parseFromString(String(h),'text/html').body.textContent.replace(/\s+/g,' ').trim()}catch(e){return String(h)}};
function validL(L){if(!Array.isArray(L)||L.length<2||L.length>10)return null;const out=[];let d=0,c=0;
  for(const l of L){if(!Array.isArray(l)||l.length<3)return null;const a=String(l[0]).trim(),dv=+l[1]||0,cv=+l[2]||0;
    if(!/^\d{2,7}$/.test(a)||!isFinite(dv)||!isFinite(cv)||dv<0||cv<0||(dv>0)===(cv>0))return null;out.push([a,Math.round(dv*100)/100,Math.round(cv*100)/100]);d+=dv;c+=cv}
  return Math.abs(d-c)>0.011?null:out}
function cleanTuto(t){
  if(!isO(t))return null;const arr=x=>Array.isArray(x)?x:[];const S2=(v,n)=>Str(v).slice(0,n);const chn=v=>Nb(+v,1,4)?Math.round(+v):1;
  const r={stamp:Nb(t.stamp)?t.stamp:Date.now(),resume:S2(t.resume,2000),notions:[],qcm:[],ecritures:[]};
  arr(t.notions).slice(0,6).forEach(n=>{if(isO(n))r.notions.push({titre:S2(n.titre,200),diagnostic:S2(n.diagnostic,2000),explication:S2(n.explication,4000),piege:S2(n.piege,1000)})});
  arr(t.qcm).slice(0,8).forEach(q=>{if(!isO(q))return;const o=arr(q.o).filter(x=>typeof x==='string').slice(0,5).map(x=>x.slice(0,400));if(o.length<2||!Nb(q.a,0,o.length-1)||!Str(q.q))return;r.qcm.push({chapitre:chn(q.chapitre),q:S2(q.q,1500),o,a:Math.round(q.a),e:S2(q.e,1500)})});
  arr(t.ecritures).slice(0,4).forEach(e=>{if(!isO(e))return;const L=validL(e.L);if(!L||!Str(e.txt))return;r.ecritures.push({chapitre:chn(e.chapitre),t:S2(e.t,160)||'Écriture sur mesure',txt:S2(e.txt,2000),L,h:arr(e.h).filter(x=>typeof x==='string').slice(0,4).map(x=>x.slice(0,500)),x:S2(e.x,2000)})});
  return r}
let TUTOCH=null;
function tutoCh(){const t=S.tuto;if(!t)return {id:'tuto',n:'tuteur',title:'Exercices sur mesure',ecr:[]};
  if(!TUTOCH||TUTOCH.stamp!==t.stamp){TUTOCH={id:'tuto',n:'tuteur',title:'Exercices sur mesure',stamp:t.stamp,ecr:t.ecritures.map((e,i)=>({id:`tuto-${t.stamp}-${i}`,ch:'ch'+e.chapitre,lvl:2,t:esc(e.t),txt:esc(e.txt),L:e.L,h:e.h.length?e.h.map(esc):['Relis l’énoncé : quel tiers, quelle charge ou quel produit, quelle TVA ?'],x:esc(e.x)}))}}
  return TUTOCH}
const CONV=`Conventions du cours (PCG français, à respecter) : ${ACCS.map(([c,l])=>c+' : '+l).join(' | ')}. Règles : ${FORM.map(([a,b])=>a+' : '+b).join(' | ')}. TVA 20 %. Prorata en jours (année 360, mois 30) pour le linéaire.`;
const ROLE='Tu es le professeur particulier de comptabilité approfondie d’un étudiant de L3 (Magistère Finance, Paris 1) qui passe son examen mardi. Exigeant, pédagogue, bienveillant. Tu expliques la logique économique et comptable plutôt que de faire apprendre par cœur. Français, phrases courtes, sans markdown.';
const JSONRULES='Réponds UNIQUEMENT par un objet JSON valide, sans aucun texte autour. Dans "L", chaque ligne est [compte PCG en chiffres, débit, crédit] avec une seule valeur non nulle, total des débits = total des crédits, montants arrondis au centime. Les QCM ont 4 options et une seule bonne réponse ("a" = index de 0 à 3). Les énoncés d’écritures donnent tous les montants nécessaires.';
function errData(){
  const qs=Object.keys(S.wrong).filter(id=>QBY[id]).slice(0,15).map(id=>{const q=QBY[id];return {chapitre:chOf(q.ch).n,question:txt(q.q),bonne_reponse:txt(q.o[q.a]),explication_du_site:txt(q.e),fois_ratee:S.wrong[id]}});
  const ec=CH.flatMap(ch=>ch.ecr.filter(e=>['ko','vu','aide'].includes(S.ecr[e.id]?.st)).map(e=>({chapitre:ch.n,enonce:txt(e.txt),ecriture_attendue:e.L.map(l=>`${l[0]} ${l[1]?'débit '+l[1]:'crédit '+l[2]}`).join(' ; '),statut:{ko:'non réussie',vu:'corrigé consulté',aide:'réussie avec indices'}[S.ecr[e.id].st]}))).slice(0,10);
  const prof={};CH.forEach(ch=>Object.entries(S.err[ch.id]||{}).forEach(([k,v])=>prof[ETYPES[k]]=(prof[ETYPES[k]]||0)+v));
  const notes=CH.map(ch=>({chapitre:ch.n,titre:ch.title,meilleure_note_qcm:S.qcm[ch.id]?Math.round(S.qcm[ch.id].best*200)/10:'pas fait'}));
  return {qcm_rates:qs,ecritures_ratees:ec,profil_erreurs_aux_ecritures:prof,notes_qcm:notes};
}
function summaryText(){const d=errData();
  return `Analyse mes erreurs en comptabilité approfondie, explique-moi ce que je n’ai pas compris et fais-moi des exercices ciblés.\n\nQCM ratés :\n${d.qcm_rates.map(q=>`- (ch. ${q.chapitre}) ${q.question} → bonne réponse : ${q.bonne_reponse} (ratée ${q.fois_ratee} fois)`).join('\n')||'aucun'}\n\nÉcritures non réussies :\n${d.ecritures_ratees.map(e=>`- (ch. ${e.chapitre}) ${e.enonce} [${e.statut}]`).join('\n')||'aucune'}\n\nProfil d’erreurs aux écritures : ${Object.entries(d.profil_erreurs_aux_ecritures).map(([k,v])=>k+' '+v).join(', ')||'vide'}\nNotes QCM : ${d.notes_qcm.map(n=>`ch. ${n.chapitre} ${n.meilleure_note_qcm}`).join(', ')}`}
async function askJSON(prompt){
  if(typeof SAMPLE.json==='function')return await SAMPLE.json(prompt,{modelTier:'complex'});
  const r=await SAMPLE(prompt,{modelTier:'complex'});const m=String(r.text).match(/\{[\s\S]*\}/);return JSON.parse(m?m[0]:r.text);
}
async function tutorRun(mode){
  if(!SAMPLE||TUT.busy)return;TUT.busy=true;TUT.err='';TUT.mode=mode;if(location.hash==='#tuteur')keepScroll(()=>{});
  try{
    if(mode==='ask'){
      const ch=chOf(TUT.ch),fiche=ch.fiche.map(f=>f.h+' : '+txt(f.b)).join('\n').slice(0,14000);TUT.ans='';
      const r=await SAMPLE(`${ROLE}\n${CONV}\n\nFiche du chapitre ${ch.n} (${ch.title}) telle que l’étudiant l’a apprise :\n${fiche}\n\nQuestion de l’étudiant : ${TUT.ask}\n\nRéponds en 250 mots au plus : explique le mécanisme, donne un mini exemple chiffré avec l’écriture si c’est utile, signale le piège classique, puis termine par une courte question pour vérifier qu’il a compris. Si sa question porte sur la correction d’un exercice qu’il n’a pas encore tenté, donne d’abord un indice plutôt que la solution.`,
        {modelTier:'default',cache:false,onText:({text})=>{TUT.ans=text;const el=document.getElementById('tans');if(el)el.textContent=text}});
      TUT.ans=r.text;
    }else{
      let prompt;
      if(mode==='ecr'&&TUT.focus){const f=TUT.focus;
        prompt=`${ROLE}\n${CONV}\n\nL’étudiant vient de rater cette écriture.\nÉnoncé : ${f.enonce}\nSa proposition : ${f.saisie}\nCe que le correcteur automatique a relevé : ${f.retours}\nÉcriture attendue (pour toi seulement : ne la recopie pas et ne la révèle pas) : ${f.attendu}\n\nTâche : identifie précisément son erreur de raisonnement (choix du compte, sens, calcul, TVA, période…), explique le mécanisme sans donner l’écriture corrigée de cet exercice, pose une question qui le guide, puis crée 2 écritures NOUVELLES et proches (autres montants, autre contexte) pour s’entraîner sur ce point, et 2 QCM sur la même notion.\n${JSONRULES}\nFormat : {"resume":"ce qui coince, en 1 ou 2 phrases","notions":[{"titre":"","diagnostic":"","explication":"","piege":"la question qui le guide"}],"qcm":[{"chapitre":1,"q":"","o":["","","",""],"a":0,"e":""}],"ecritures":[{"chapitre":1,"t":"titre court","txt":"énoncé","L":[["607",8000,0],["44566",1600,0],["401",0,9600]],"h":["indice 1","indice 2"],"x":"explication du corrigé"}]}`;
      }else{
        prompt=`${ROLE}\n${CONV}\n\nVoici ce que l’étudiant a raté sur son site de révision (JSON) :\n${JSON.stringify(errData())}\n\nTâche : identifie les 2 à 4 notions qu’il ne maîtrise pas et la cause de chaque erreur (mécanisme, choix du compte, sens, calcul, TVA, période). Explique chaque mécanisme simplement avec un mini exemple chiffré. Puis crée des exercices NOUVEAUX, ciblés sur ces notions (jamais les mêmes énoncés) : 4 QCM et 2 écritures à passer au journal.\n${JSONRULES}\nFormat : {"resume":"bilan en 2 phrases","notions":[{"titre":"","diagnostic":"","explication":"","piege":""}],"qcm":[{"chapitre":1,"q":"","o":["","","",""],"a":0,"e":""}],"ecritures":[{"chapitre":1,"t":"titre court","txt":"énoncé","L":[["607",8000,0],["44566",1600,0],["401",0,9600]],"h":["indice 1","indice 2"],"x":"explication du corrigé"}]}`;
      }
      const t=cleanTuto({...(await askJSON(prompt)),stamp:Date.now()});
      if(!t||(!t.notions.length&&!t.qcm.length&&!t.ecritures.length))throw {message:'vide'};
      Object.keys(S.ecr).filter(k=>k.startsWith('tuto-')).forEach(k=>delete S.ecr[k]);S.tuto=t;TQ={};EI.tuto=0;save();
    }
  }catch(e){const c=e&&e.code;TUT.err=c==='not_granted'?'Le tuteur n’a pas été autorisé pour cette page.':c==='rate_limited'?'Trop de demandes d’affilée : réessaie dans une minute.':'Le tuteur n’a pas pu produire une réponse exploitable. Réessaie.';if(c==='not_granted')SAMPLE=null}
  TUT.busy=false;if(location.hash==='#tuteur')keepScroll(()=>{});
}
function tuteur(){
  const d=errData(),t=S.tuto,nq=d.qcm_rates.length,ne=d.ecritures_ratees.length;
  if(TUT.auto&&SAMPLE&&!TUT.busy){const m=TUT.auto;TUT.auto=null;setTimeout(()=>tutorRun(m),0)}
  const busy=TUT.busy?`<p class="small" role="status"><b>Le tuteur réfléchit…</b> L’analyse et la création des exercices prennent jusqu’à une minute.</p>`:'';
  app.innerHTML=`<section class="chead band"><div class="wrap"><h1>Tuteur</h1><p class="lead">Claude lit ce que tu as raté sur le site, identifie ce que tu n’as pas compris, te l’explique et te crée des exercices sur mesure, corrigés ici même.</p></div></section>
<section class="wrap band">${!SAMPLE?`<div class="box" style="max-width:820px"><h2>Le tuteur intégré n’est pas disponible ici</h2><p>Il fonctionne dans la version Claude du site. Sur cette version, copie le résumé de tes erreurs et colle-le dans ta conversation avec Claude : il t’expliquera et te fera des exercices ciblés.</p><div class="row"><button class="b" data-act="tcopy">Copier le résumé de mes erreurs</button><span id="tcmsg" class="small" role="status"></span></div><textarea id="tctext" style="margin-top:12px" readonly aria-label="Résumé des erreurs">${esc(summaryText())}</textarea></div>`:`
<div class="grid2" style="align-items:start">
<div class="box"><h2>Diagnostic de mes erreurs</h2><p>${nq} question${nq>1?'s':''} de QCM et ${ne} écriture${ne>1?'s':''} à retravailler.</p>
<div class="row"><button class="b" data-act="tdiag" ${TUT.busy||(!nq&&!ne)?'disabled':''}>Analyser mes erreurs</button></div>${!nq&&!ne?'<p class="small muted">Fais d’abord un QCM ou des écritures : le tuteur travaille sur tes erreurs réelles.</p>':''}
${TUT.mode!=='ask'?busy:''}${TUT.err&&TUT.mode!=='ask'?`<p class="small ko">${esc(TUT.err)}</p>`:''}</div>
<div class="box"><h2>Pose ta question</h2><div class="row">${CH.map(c=>`<button class="chip ${TUT.ch===c.id?'on':''}" data-act="tch" data-v="${c.id}">Ch. ${c.n}</button>`).join('')}</div>
<textarea id="task" style="margin-top:10px" placeholder="Ex. : pourquoi la TVA se calcule sur le net financier ? Je ne comprends pas le 109." aria-label="Ta question au tuteur">${esc(TUT.ask)}</textarea>
<div class="row" style="margin-top:8px"><button class="b" data-act="task" ${TUT.busy?'disabled':''}>Demander</button></div>
${TUT.mode==='ask'?busy:''}${TUT.err&&TUT.mode==='ask'?`<p class="small ko">${esc(TUT.err)}</p>`:''}
<div id="tans" class="tans">${esc(TUT.ans)}</div></div></div>`}
${t?`<div style="margin-top:34px"><h2>${TUT.focus&&TUT.mode==='ecr'?'Ce qui coince dans ton écriture':'Ton diagnostic'}</h2><p style="font-size:18px;max-width:860px">${esc(t.resume)}</p>
<div class="grid2">${t.notions.map(n=>`<div class="box"><h3>${esc(n.titre)}</h3><p><b>Diagnostic.</b> ${esc(n.diagnostic)}</p><p><b>Le mécanisme.</b> ${esc(n.explication)}</p>${n.piege?`<p class="note" style="margin-bottom:0">${esc(n.piege)}</p>`:''}</div>`).join('')}</div>
${t.qcm.length?`<h2 style="margin-top:30px">QCM sur mesure</h2>${t.qcm.map((q,i)=>{const a=TQ[i];return `<div class="res"><p class="qtext" style="font-size:18px">${i+1}. ${esc(q.q)}</p>${q.o.map((o,j)=>{let c='opt';if(a!=null){if(j===q.a)c+=' good';else if(a===j)c+=' bad'}return `<button class="${c}" data-act="tqpick" data-i="${i}" data-j="${j}" ${a!=null?'disabled':''}><span class="l">${'ABCDE'[j]}</span><span>${esc(o)}</span></button>`}).join('')}${a!=null?`<div class="fb ${a===q.a?'good':'bad'}"><b>${a===q.a?'Juste.':'Faux.'}</b> ${esc(q.e)}</div>`:''}</div>`}).join('')}`:''}
${t.ecritures.length?`<h2 style="margin-top:30px">Écritures sur mesure</h2>${ecritures(tutoCh())}`:''}
<p class="small muted" style="margin-top:20px">Exercices générés par Claude à partir de tes erreurs : le site vérifie l’équilibre de chaque écriture, mais signale-moi tout doute sur une solution.</p></div>`:''}
</section>`;
}

/* ---------- Routage ---------- */
let ROUTE='';
function render(){
  stopTimer();
  const h=(location.hash||'#accueil').slice(1);let m;
  if(m=h.match(/^(ch[1-4])(?:-(fiche|cartes|qcm|ecritures|exercices))?$/))chapter(m[1],m[2]||'fiche');
  else if(h==='examen')exams();
  else if(h==='plan')plan();
  else if(h==='express')express();
  else if(h==='mix')mix();
  else if(h==='tuteur')tuteur();
  else if(h==='revision')revision();
  else if(h==='erreurs')errors();
  else if(AN.some(a=>a.id===h))annale(h);
  else home();
  const top=h.split('-')[0];
  document.querySelectorAll('#nav a').forEach(a=>a.classList.toggle('on',a.dataset.r===top||(top==='revision'&&a.dataset.r==='accueil')||((AN.some(x=>x.id===h)||h==='mix')&&a.dataset.r==='examen')));
}
function go(){
  const h=(location.hash||'#accueil').slice(1);
  stopTimer();
  if(h!==ROUTE){
    const scope=h.startsWith('ch')&&h.endsWith('-qcm')?h.split('-')[0]:h==='examen'?'exam':h==='erreurs'?'err':null;
    if(QZ&&QZ.scope!==scope)QZ=null;
    if(CS&&!(h===CS.ch+'-cartes'||(h==='revision'&&CS.ch==='all')||(h==='erreurs'&&CS.ch==='b1')))CS=null;
    ROUTE=h;window.scrollTo(0,0);
  }
  render();
  if(PEND){const el=document.getElementById('s-'+PEND);PEND=null;if(el)setTimeout(()=>el.scrollIntoView(),30)}
  paintBar();
}
addEventListener('hashchange',go);

/* ---------- Actions ---------- */
const curCh=()=>{if(location.hash==='#mix')return mixCh();if(location.hash==='#tuteur')return tutoCh();const m=(location.hash||'').match(/^#(ch[1-4])/);return m?chOf(m[1]):null};
const keepScroll=fn=>{const y=window.scrollY;fn();render();window.scrollTo(0,y)};
app.addEventListener('click',ev=>{
  const t=ev.target.closest('[data-act]');if(!t||t.disabled)return;
  const a=t.dataset.act,v=t.dataset.v,i=+t.dataset.i;
  const ch=curCh();
  switch(a){
    case 'pen':keepScroll(()=>{S.pen=+v;save()});break;
    case 'rappel':RAPPEL=t.checked;document.getElementById('fb').classList.toggle('rappel',RAPPEL);document.querySelectorAll('.k.v').forEach(k=>k.classList.remove('v'));return;
    case 'read':S.read[t.dataset.id]=t.checked;save();keepScroll(()=>{});break;
    case 'jump':ev.preventDefault();document.getElementById(t.dataset.to)?.scrollIntoView({behavior:'smooth'});break;
    case 'ctag':keepScroll(()=>{CF.tag=v});break;
    case 'cscope':keepScroll(()=>{CF.scope=v});break;
    case 'cstart':{const c=chOf(t.dataset.ch);const pool=cardPool(c);startCards(shuffle(pool).sort((x,y)=>(S.cards[x.id]?.b||0)-(S.cards[y.id]?.b||0)),'Chapitre '+c.n,c.id);render();break}
    case 'flip':CS.flip=!CS.flip;render();break;
    case 'grade':grade(v);render();break;
    case 'cend':CS=null;if(location.hash==='#revision')location.hash='#accueil';else render();break;
    case 'qn':keepScroll(()=>{QSET.n=+v});break;
    case 'qmode':keepScroll(()=>{QSET.mode=v});break;
    case 'qstart':{const c=chOf(t.dataset.ch);let l=shuffle(c.qcm);if(QSET.n)l=l.slice(0,QSET.n);startQcm(l,{key:c.id,title:'QCM chapitre '+c.n,mode:QSET.mode,pen:S.pen||0.5});QZ.scope=c.id;render();window.scrollTo(0,0);break}
    case 'xstart':{const l=shuffle(CH.flatMap(c=>shuffle(c.qcm).slice(0,5)));startQcm(l,{key:'exam',title:'Examen blanc',mode:'exam',pen:S.pen||0.5,min:20});QZ.scope='exam';render();break}
    case 'werr':{const l=shuffle(Object.keys(S.wrong).filter(id=>QBY[id]).map(id=>QBY[id]));startQcm(l,{key:null,title:'Mes erreurs',mode:'train',pen:S.pen||0.5});QZ.scope='err';render();break}
    case 'pick':{const z=QZ;if(z.chk[z.i])return;z.ans[z.i]=+t.dataset.j;keepScroll(()=>{});break}
    case 'qcheck':QZ.chk[QZ.i]=true;keepScroll(()=>{});break;
    case 'qnext':QZ.i++;render();window.scrollTo(0,0);break;
    case 'qprev':QZ.i--;render();window.scrollTo(0,0);break;
    case 'qfinish':finishQcm();render();window.scrollTo(0,0);break;
    case 'qquit':{const sc=QZ?.scope;QZ=null;stopTimer();render();break}
    case 'qredo':{const z=QZ;const l=z.qs.filter((q,k)=>{const x=z.ans[k];return x===null||x===-1||!q.o[x].ok}).map(q=>q.src);const sc=z.scope;startQcm(l,{key:null,title:'Reprise des erreurs',mode:'train',pen:z.pen});QZ.scope=sc;render();window.scrollTo(0,0);break}
    case 'esel':EI[ch.id]=i;render();document.querySelector('.ilist')?.scrollIntoView({block:'nearest'});break;
    case 'eadd':{const e=ch.ecr[EI[ch.id]||0];draft(e).push({c:'',d:'',k:''});keepScroll(()=>{});break}
    case 'edel':{const e=ch.ecr[EI[ch.id]||0];const l=draft(e);l.splice(+t.dataset.j,1);if(!l.length)l.push({c:'',d:'',k:''});keepScroll(()=>{});break}
    case 'ehint':{const e=ch.ecr[EI[ch.id]||0];EH[e.id]=(EH[e.id]||0)+1;const r=S.ecr[e.id]||{};r.h=Math.max(r.h||0,EH[e.id]);S.ecr[e.id]=r;save();keepScroll(()=>{});break}
    case 'esol':{const e=ch.ecr[EI[ch.id]||0];ESOL[e.id]=true;const r=S.ecr[e.id]||{};if(r.st!=='ok')r.st='vu';S.ecr[e.id]=r;save();keepScroll(()=>{});break}
    case 'ereset':{const e=ch.ecr[EI[ch.id]||0];delete ED[e.id];EH[e.id]=0;ESOL[e.id]=false;EFB[e.id]='';keepScroll(()=>{});break}
    case 'echeck':{const e=ch.ecr[EI[ch.id]||0];const res=evalEntry(e,draft(e));const r=S.ecr[e.id]||{};r.att=(r.att||0)+1;
      if(res.ok){EFB[e.id]=feedback(e,res);if(ch.id==='mix')S.mixok=(S.mixok||0)+1;r.st=ESOL[e.id]?(r.st==='ok'?'ok':'vu'):(EH[e.id]||0)>0?(r.st==='ok'?'ok':'aide'):'ok'}
      else{const f=feedback(e,res);EFB[e.id]=f.html;if(!r.st)r.st='ko';const er=S.err[e.ch]||(S.err[e.ch]={});f.types.forEach(k=>er[k]=(er[k]||0)+1)}
      S.ecr[e.id]=r;save();keepScroll(()=>{});document.getElementById('efb')?.scrollIntoView({block:'nearest',behavior:'smooth'});break}
    case 'xopen':XO[ch.id]=i;render();window.scrollTo(0,0);break;
    case 'xclose':XO[ch.id]=null;render();break;
    case 'xhint':{const x=ch.ex[XO[ch.id]];XH[x.id+'-'+i]=(XH[x.id+'-'+i]||0)+1;keepScroll(()=>{});break}
    case 'xsol':{const x=ch.ex[XO[ch.id]];const st=S.ex[x.id]||(S.ex[x.id]={d:{},g:{},s:{}});st.s=st.s||{};st.s[i]=!st.s[i];save();keepScroll(()=>{});break}
    case 'xgrade':{const x=ch.ex[XO[ch.id]];const st=S.ex[x.id];st.g=st.g||{};st.g[i]=v;save();keepScroll(()=>{});break}
    case 'tgo':{const tk=TBY[t.dataset.id];tStart(tk.id);paintBar();if(!tk.p&&tk.go){applyNav(tk);if(location.hash===tk.go)go();else location.hash=tk.go}else keepScroll(()=>{});break}
    case 'tpause':tPause();paintBar();keepScroll(()=>{});break;
    case 'tlink':applyNav(TBY[t.dataset.id]);break;
    case 'tcheck':S.plan=S.plan||{};S.plan[t.dataset.id]=t.checked;if(t.checked&&S.tm?.id===t.dataset.id){tPause();S.tm=null}save();paintBar();keepScroll(()=>{});break;
    case 'dnow':{const d=new Date();S.start=S.start||{};S.start[t.dataset.day]=`${String(d.getHours()).padStart(2,'0')}:${String(d.getMinutes()).padStart(2,'0')}`;save();keepScroll(()=>{});break}
    case 'mixnew':MIX=null;render();break;
    case 'tdiag':TUT.focus=null;tutorRun('diag');break;
    case 'tgodiag':TUT.focus=null;TUT.auto='diag';location.hash='#tuteur';break;
    case 'tecr':{const e=ch.ecr[EI[ch.id]||0];const ls=draft(e).filter(l=>l.c||l.d||l.k);
      TUT.focus={enonce:txt(e.txt),saisie:ls.map(l=>`${l.c||'?'} ${l.d?'débit '+l.d:'crédit '+l.k}`).join(' ; ')||'vide',retours:txt(EFB[e.id]||''),attendu:e.L.map(l=>`${l[0]} ${l[1]?'débit '+l[1]:'crédit '+l[2]}`).join(' ; ')};
      TUT.auto='ecr';location.hash='#tuteur';break}
    case 'tch':TUT.ch=v;TUT.ask=document.getElementById('task')?.value||TUT.ask;keepScroll(()=>{});break;
    case 'task':{TUT.ask=(document.getElementById('task')?.value||'').trim().slice(0,1500);if(!TUT.ask)break;tutorRun('ask');break}
    case 'tqpick':TQ[i]=+t.dataset.j;keepScroll(()=>{});break;
    case 'tcopy':{const ta=document.getElementById('tctext'),m=document.getElementById('tcmsg');const fb=()=>{ta.select();m.textContent='Sélectionné : copie-le à la main.'};try{navigator.clipboard.writeText(ta.value).then(()=>{m.textContent='Copié. Colle-le dans ta conversation avec Claude.'},fb)}catch(e){fb()}break}
    case 'xpcopy':{const code=enc(JSON.stringify(S)),msg=document.getElementById('xpmsg'),ta=document.getElementById('xpin');
      const fb=()=>{ta.value=code;ta.select();msg.textContent='Copie automatique impossible : le code est sélectionné, copie-le à la main.'};
      try{navigator.clipboard.writeText(code).then(()=>{msg.textContent='Code copié. Colle-le sur ton autre appareil.'},fb)}catch(e){fb()}break}
    case 'xpimp':{const msg=document.getElementById('xpmsg'),ta=document.getElementById('xpin');const v=ta.value.trim();
      if(!v){msg.textContent='Colle d’abord un code.';break}
      let d;try{d=JSON.parse(dec(v))}catch(e){msg.textContent='Code illisible : vérifie qu’il est complet.';XPARM=false;break}
      if(!XPARM){XPARM=true;t.textContent='Confirmer : remplacer ma progression';msg.textContent='Cela remplace la progression de cet appareil.';break}
      XPARM=false;const c=clean(d);for(const k in S)delete S[k];Object.assign(S,c);save();CS=null;QZ=null;render();
      const m2=document.getElementById('xpmsg');if(m2)m2.textContent='Progression importée.';break}
    case 'readall':{const c=chOf(t.dataset.ch);const all=c.fiche.every(f=>S.read[c.id+'-'+f.id]);c.fiche.forEach(f=>S.read[c.id+'-'+f.id]=!all);save();keepScroll(()=>{});break}
    case 'acc':t.textContent=t.dataset.n+' · '+(accName(t.dataset.n)||'—');t.classList.add('open');break;
    case 'egoto':EI[t.dataset.ch]=i;break;
    case 'xgoto':XO[t.dataset.ch]=i;break;
    case 'b1':{const l=shuffle(CH.flatMap(c=>c.cards.filter(k=>S.cards[k.id]?.b===1)));startCards(l,'Cartes en boîte 1','b1');app.querySelector('#body').innerHTML=cardSession();break}
    case 'ccgo':{const id=location.hash.slice(1);const an=AN.find(x=>x.id===id);CCT[id]=Date.now()+an.dur*60000;render();break}
    case 'ccdone':{const id=location.hash.slice(1);S.cc[id].done=true;delete CCT[id];S.cc[id].note=AN.find(x=>x.id===id).qs.reduce((s,q,k)=>s+(S.cc[id].sc[k]||0),0);save();stopTimer();render();window.scrollTo(0,0);break}
    case 'ccreset':{const id=location.hash.slice(1);S.cc[id]={d:S.cc[id].d,sc:{},done:false};save();render();break}
    case 'ccsc':{const id=location.hash.slice(1);S.cc[id].sc[i]=+v;S.cc[id].note=AN.find(x=>x.id===id).qs.reduce((s,q,k)=>s+(S.cc[id].sc[k]||0),0);save();stopTimer();keepScroll(()=>{});break}
  }
  if(a==='b1'||a==='grade'||a==='flip'||a==='cend'){if(CS&&CS.ch==='b1'){const b=app.querySelector('#body');if(b)b.innerHTML=cardSession()}}
});
app.addEventListener('change',ev=>{const t=ev.target;
  if(t.dataset.ch==='examAt'&&t.value){S.examAt=t.value;save();keepScroll(()=>{})}
  if(t.dataset.ch==='dstart'&&t.value){S.start=S.start||{};S.start[t.dataset.day]=t.value;save();keepScroll(()=>{})}});
/* Révéler une notion masquée en mode rappel */
app.addEventListener('click',ev=>{const k=ev.target.closest('.rappel .k');if(k)k.classList.toggle('v')});
/* Saisie : écritures, brouillons */
app.addEventListener('input',ev=>{
  const t=ev.target;
  if(t.dataset.f){const ch=curCh();const e=ch.ecr[EI[ch.id]||0];const l=draft(e)[+t.dataset.j];l[t.dataset.f]=t.value;
    if(t.dataset.f==='c'){const nm=document.getElementById('nm-'+t.dataset.j);if(nm)nm.textContent=accName(t.value)}
    let td=0,tc=0;draft(e).forEach(x=>{const d=num(x.d),k=num(x.k);if(!isNaN(d))td+=d;if(!isNaN(k))tc+=k});
    document.getElementById('td').textContent=fmt(td);document.getElementById('tc').textContent=fmt(tc);
    document.getElementById('ecart').innerHTML=Math.abs(td-tc)>0.015?`<span class="ko">Écart ${fmt(Math.abs(td-tc))}</span>`:'';return}
  if(t.dataset.xd){const id=t.dataset.xd,i=+t.dataset.i;const st=S.ex[id]||(S.ex[id]={d:{},g:{},s:{}});st.d=st.d||{};const before=(st.d[i]||'').trim().length>=15;st.d[i]=t.value;save();
    if(before!==(t.value.trim().length>=15)){const pos=t.selectionStart;keepScroll(()=>{});const nt=app.querySelector(`textarea[data-xd="${id}"][data-i="${i}"]`);if(nt){nt.focus();nt.setSelectionRange(pos,pos)}}return}
  if(t.dataset.ccd){const id=t.dataset.ccd;S.cc[id].d[+t.dataset.i]=t.value;save()}
});
/* Clavier : flashcards et QCM */
addEventListener('keydown',ev=>{
  if(ev.target.closest('input,textarea,select'))return;
  if(ev.target.closest('button,a')&&(ev.key===' '||ev.key==='Enter'))return;
  if(CS&&document.querySelector('.fc')){
    if(ev.key===' '||ev.key==='Enter'){ev.preventDefault();CS.flip=!CS.flip;rerenderCards()}
    else if(CS.flip&&['1','2','3'].includes(ev.key)){grade({1:'ko',2:'mid',3:'ok'}[ev.key]);rerenderCards()}
    return}
  if(QZ&&!QZ.done&&document.querySelector('.qtext')){
    const k=ev.key.toUpperCase(),j='ABCD'.indexOf(k);
    if(j>=0&&j<QZ.qs[QZ.i].o.length&&!QZ.chk[QZ.i]){QZ.ans[QZ.i]=j;keepScroll(()=>{})}
  }
});
function rerenderCards(){if(CS.ch==='b1'){const b=app.querySelector('#body');if(b)b.innerHTML=cardSession()}else render()}


/* ---------- Données enregistrées : tout est revérifié (chargement et import) ---------- */
const isO=o=>!!o&&typeof o==='object'&&!Array.isArray(o);
const Nb=(v,a=-Infinity,b=Infinity)=>typeof v==='number'&&isFinite(v)&&v>=a&&v<=b;
const Int=(v,a=0,b=1e7)=>Nb(v,a,b)?Math.round(v):0;
const Str=v=>typeof v==='string'?v.slice(0,20000):'';
function clean(d){
  const o={cards:{},qcm:{},wrong:{},ecr:{},err:{},ex:{},read:{},cc:{},pen:0.5,plan:{},spent:{},start:{}};
  if(!isO(d))return o;
  const ent=x=>isO(x)?Object.entries(x):[];
  const cardIds=new Set(CH.flatMap(c=>c.cards.map(k=>k.id))),ecrIds=new Set(CH.flatMap(c=>c.ecr.map(e=>e.id)));
  const exQ=new Map(CH.flatMap(c=>c.ex.map(x=>[x.id,x.qs.length]))),readIds=new Set(CH.flatMap(c=>c.fiche.map(f=>c.id+'-'+f.id)));
  const anM=new Map(AN.map(a=>[a.id,a])),days=new Set(PLAN.map(p=>p.day));
  for(const [k,v] of ent(d.cards))if(cardIds.has(k)&&isO(v)&&Nb(v.b,0,5))o.cards[k]={b:Math.round(v.b),t:Nb(v.t)?v.t:0};
  for(const [k,v] of ent(d.qcm))if((chOf(k)||k==='exam')&&isO(v))o.qcm[k]={best:Nb(v.best,0,1)?v.best:0,last:Nb(v.last,0,1)?v.last:0,n:Int(v.n)};
  for(const [k,v] of ent(d.wrong))if(QBY[k])o.wrong[k]=Int(v);
  for(const [k,v] of ent(d.ecr))if(ecrIds.has(k)&&isO(v)){const r={att:Int(v.att),h:Int(v.h)};if(['ok','aide','vu','ko'].includes(v.st))r.st=v.st;o.ecr[k]=r}
  for(const [k,v] of ent(d.err))if(chOf(k)){o.err[k]={};for(const [t,n] of ent(v))if(ETYPES[t])o.err[k][t]=Int(n)}
  for(const [k,v] of ent(d.ex))if(exQ.has(k)&&isO(v)){const n=exQ.get(k),r={d:{},g:{},s:{}};
    for(const [i,x] of ent(v.d))if(+i<n)r.d[+i]=Str(x);for(const [i,x] of ent(v.g))if(+i<n&&['j','p','f'].includes(x))r.g[+i]=x;for(const [i,x] of ent(v.s))if(+i<n&&x===true)r.s[+i]=true;o.ex[k]=r}
  for(const [k,v] of ent(d.read))if(readIds.has(k)&&v===true)o.read[k]=true;
  for(const [k,v] of ent(d.cc))if(anM.has(k)&&isO(v)){const a=anM.get(k),r={d:{},sc:{},done:v.done===true};
    for(const [i,x] of ent(v.d))if(+i<a.qs.length)r.d[+i]=Str(x);for(const [i,x] of ent(v.sc))if(+i<a.qs.length&&Nb(x,0,a.qs[+i].pts))r.sc[+i]=x;
    if(Nb(v.note,0,20))r.note=v.note;o.cc[k]=r}
  if(PENS.includes(d.pen))o.pen=d.pen;
  for(const [k,v] of ent(d.plan))if(TBY[k]&&v===true)o.plan[k]=true;
  for(const [k,v] of ent(d.spent))if(TBY[k]&&Nb(v,0,864e5))o.spent[k]=v;
  for(const [k,v] of ent(d.start))if(days.has(k)&&typeof v==='string'&&/^\d{2}:\d{2}$/.test(v))o.start[k]=v;
  if(typeof d.examAt==='string'&&/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(d.examAt))o.examAt=d.examAt;
  if(Nb(d.mixok,0,1e5))o.mixok=Math.round(d.mixok);
  if(isO(d.tuto)){const tt=cleanTuto(d.tuto);if(tt)o.tuto=tt}
  if(isO(d.tm)&&TBY[d.tm.id]&&(d.tm.run===null||Nb(d.tm.run,0)))o.tm={id:d.tm.id,run:d.tm.run};
  return o;
}
const enc=str=>{const b=new TextEncoder().encode(str);let s='';for(let i=0;i<b.length;i+=8192)s+=String.fromCharCode.apply(null,b.subarray(i,i+8192));return btoa(s)};
const dec=code=>new TextDecoder().decode(Uint8Array.from(atob(code.replace(/\s/g,'')),c=>c.charCodeAt(0)));
let XPARM=false;

for(const k in S)delete S[k];Object.assign(S,clean(RAW));
go();
}
