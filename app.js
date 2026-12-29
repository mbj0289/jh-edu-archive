'use strict';
const $=id=>document.getElementById(id);
const BIBLE=[["창세기",[31,25,24,26,32,22,24,22,29,32,32,20,18,24,21,16,27,33,38,18,34,24,20,67,34,35,46,22,35,43,55,32,20,31,29,43,36,30,23,23,57,38,34,34,28,34,31,22,33,26]],["출애굽기",[22,25,22,31,23,30,25,32,35,29,10,51,22,31,27,36,16,27,25,26,36,31,33,18,40,37,21,43,46,38,18,35,23,35,35,38,29,31,43,38]],["레위기",[17,16,17,35,19,30,38,36,24,20,47,8,59,57,33,34,16,30,37,27,24,33,44,23,55,46,34]],["민수기",[54,34,51,49,31,27,89,26,23,36,35,16,33,45,41,50,13,32,22,29,35,41,30,25,18,65,23,31,40,16,54,42,56,29,34,13]],["신명기",[46,37,29,49,33,25,26,20,29,22,32,32,18,29,23,22,20,22,21,20,23,30,25,22,19,19,26,68,29,20,30,52,29,12]],["여호수아",[18,24,17,24,15,27,26,35,27,43,23,24,33,15,63,10,18,28,51,9,45,34,16,33]],["사사기",[36,23,31,24,31,40,25,35,57,18,40,15,25,20,20,31,13,31,30,48,25]],["룻기",[22,23,18,22]],["사무엘상",[28,36,21,22,12,21,17,22,27,27,15,25,23,52,35,23,58,30,24,42,15,23,29,22,44,25,12,25,11,31,13]],["사무엘하",[27,32,39,12,25,23,29,18,13,19,27,31,39,33,37,23,29,33,43,26,22,51,39,25]],["열왕기상",[53,46,28,34,18,38,51,66,28,29,43,33,34,31,34,34,24,46,21,43,29,53]],["열왕기하",[18,25,27,44,27,33,20,29,37,36,21,21,25,29,38,20,41,37,37,21,26,20,37,20,30]],["역대상",[54,55,24,43,26,81,40,40,44,14,47,40,14,17,29,43,27,17,19,8,30,19,32,31,31,32,34,21,30]],["역대하",[17,18,17,22,14,42,22,18,31,19,23,16,22,15,19,14,19,34,11,37,20,12,21,27,28,23,9,27,36,27,21,33,25,33,27,23]],["에스라",[11,70,13,24,17,22,28,36,15,44]],["느헤미야",[11,20,32,23,19,19,73,18,38,39,36,47,31]],["에스더",[22,23,15,17,14,14,10,17,32,3]],["욥기",[22,13,26,21,27,30,21,22,35,22,20,25,28,22,35,22,16,21,29,29,34,30,17,25,6,14,23,28,25,31,40,22,33,37,16,33,24,41,30,24,34,17]],["시편",[6,12,8,8,12,10,17,9,20,18,7,8,6,7,5,11,15,50,14,9,13,31,6,10,22,12,14,9,11,12,24,11,22,22,28,12,40,22,13,17,13,11,5,26,17,11,9,14,20,23,19,9,6,7,23,13,11,11,17,12,8,12,11,10,13,20,7,35,36,5,24,20,28,23,10,12,20,72,13,19,16,8,18,12,13,17,7,18,52,17,16,15,5,23,11,13,12,9,9,5,8,28,22,35,45,48,43,13,31,7,10,10,9,8,18,19,2,29,176,7,8,9,4,8,5,6,5,6,8,8,3,18,3,3,21,26,9,8,24,13,10,7,12,15,21,10,20,14,9,6]],["잠언",[33,22,35,27,23,35,27,36,18,32,31,28,25,35,33,33,28,24,29,30,31,29,35,34,28,28,27,28,27,33,31]],["전도서",[18,26,22,16,20,12,29,17,18,20,10,14]],["아가",[17,17,11,16,16,13,13,14]],["이사야",[31,22,26,6,30,13,25,22,21,34,16,6,22,32,9,14,14,7,25,6,17,25,18,23,12,21,13,29,24,33,9,20,24,17,10,22,38,22,8,31,29,25,28,28,25,13,15,22,26,11,23,15,12,17,13,12,21,14,21,22,11,12,19,12,25,24]],["예레미야",[19,37,25,31,31,30,34,22,26,25,23,17,27,22,21,21,27,23,15,18,14,30,40,10,38,24,22,17,32,24,40,44,26,22,19,32,21,28,18,16,18,22,13,30,5,28,7,47,39,46,64,34]],["예레미야애가",[22,22,66,22,22]],["에스겔",[28,10,27,17,17,14,27,18,11,22,25,28,23,23,8,63,24,32,14,49,32,31,49,27,17,21,36,26,21,26,18,32,33,31,15,38,28,23,29,49,26,20,27,31,25,24,23,35]],["다니엘",[21,49,30,37,31,28,28,27,27,21,45,13]],["호세아",[11,23,5,19,15,11,16,14,17,15,12,14,16,9]],["요엘",[20,32,21]],["아모스",[15,16,15,13,27,14,17,14,15]],["오바댜",[21]],["요나",[17,10,10,11]],["미가",[16,13,12,13,15,16,20]],["나훔",[15,13,19]],["하박국",[17,20,19]],["스바냐",[18,15,20]],["학개",[15,23]],["스가랴",[21,13,10,14,11,15,14,23,17,12,17,14,9,21]],["말라기",[14,17,18,6]],["마태복음",[25,23,17,25,48,34,29,34,38,42,30,50,58,36,39,28,27,35,30,34,46,46,39,51,46,75,66,20]],["마가복음",[45,28,35,41,43,56,37,38,50,52,33,44,37,72,47,20]],["누가복음",[80,52,38,44,39,49,50,56,62,42,54,59,35,35,32,31,37,43,48,47,38,71,56,53]],["요한복음",[51,25,36,54,47,71,53,59,41,42,57,50,38,31,27,33,26,40,42,31,25]],["사도행전",[26,47,26,37,42,15,60,40,43,48,30,25,52,28,41,40,34,28,41,38,40,30,35,27,27,32,44,31]],["로마서",[32,29,31,25,21,23,25,39,33,21,36,21,14,23,33,27]],["고린도전서",[31,16,23,21,13,20,40,13,27,33,34,31,13,40,58,24]],["고린도후서",[24,17,18,18,21,18,16,24,15,18,33,21,14]],["갈라디아서",[24,21,29,31,26,18]],["에베소서",[23,22,21,32,33,24]],["빌립보서",[30,30,21,23]],["골로새서",[29,23,25,18]],["데살로니가전서",[10,20,13,18,28]],["데살로니가후서",[12,17,18]],["디모데전서",[20,15,16,16,25,21]],["디모데후서",[18,26,17,22]],["디도서",[16,15,15]],["빌레몬서",[25]],["히브리서",[14,18,19,16,14,20,28,13,28,39,40,29,25]],["야고보서",[27,26,18,17,20]],["베드로전서",[25,25,22,19,14]],["베드로후서",[21,22,18]],["요한일서",[10,29,24,21,21]],["요한이서",[13]],["요한삼서",[15]],["유다서",[25]],["요한계시록",[20,29,22,11,14,17,17,13,21,11,19,17,18,20,8,21,18,24,21,15,27,21]]];
const HOL={'2027-01-01':'신정','2027-02-06':'설날 연휴','2027-02-07':'설날','2027-02-08':'설날 연휴','2027-02-09':'설날 대체공휴일','2027-03-01':'3·1절','2027-05-01':'노동절','2027-05-03':'노동절 대체공휴일','2027-05-05':'어린이날','2027-05-13':'부처님오신날','2027-06-06':'현충일','2027-07-17':'제헌절','2027-07-19':'제헌절 대체공휴일','2027-08-15':'광복절','2027-08-16':'광복절 대체공휴일','2027-09-14':'추석 연휴','2027-09-15':'추석','2027-09-16':'추석 연휴','2027-10-03':'개천절','2027-10-04':'개천절 대체공휴일','2027-10-09':'한글날','2027-10-11':'한글날 대체공휴일','2027-12-25':'성탄절','2027-12-27':'성탄절 대체공휴일'};
const DEPTS=['유치부','초등부','중등부','고등부'];
const KINDS=['전체 회의','임원 회의'],OLD='이전 기록',kindOf=x=>KINDS.includes(x.kind)?x.kind:OLD;
const START='2027-01-03';
const ls={get(k){try{return localStorage.getItem(k)}catch(e){return null}},set(k,v){try{v==null?localStorage.removeItem(k):localStorage.setItem(k,v)}catch(e){}}};
const json=(k,d)=>{try{return JSON.parse(ls.get(k))||d}catch(e){return d}};
const EMPTY=()=>({students:[],attendance:[],prayers:[],events:[],sermons:[],notices:[],visitex:[],bdays:[],minutes:[],scores:[],visits:[],periods:[],requests:[]});
let ME=json('jh_me',null),PEND=0;
const ROLE_LABEL={student:'학생',teacher:'교사',head:'부장',pastor:'교역자',treasurer:'회계',clerk:'서기',manager:'총무',admin:'관리자'};
const isTeacherRole=()=>['teacher','treasurer','clerk'].includes(ME?.role);
const mineClass=g=>!isTeacherRole()||(ME.classes||[]).includes(g);
const can=(k,l='view')=>{const v=ME?.perms?.[k];return !!ME&&(!!ME.admin||v==='edit'||(l==='view'&&(v==='view'||v==='own')))};
/* 출결 3단계: view=전체 보기, own=전체 보기+담당 학생 수정, edit=전체 보기+수정 */
const myClasses=()=>ME?.classes||[];
const isMine=s=>s.type==='student'&&myClasses().includes(grade(s));
const attEdit=()=>!!ME&&(!!ME.admin||ME.perms?.att==='edit'||ME.perms?.att==='own');
const canMark=s=>!!ME&&(!!ME.admin||ME.perms?.att==='edit'||(ME.perms?.att==='own'&&isMine(s)));
const ed=k=>can(k||page,'edit');
const allowed=p=>p==='home'||p==='settings'?true:p==='users'?!!ME?.admin:p==='myatt'?(can('att')||can('log'))&&ME?.role!=='student'&&myClasses().length>0:GROUPS[p]?GROUPS[p].items.some(i=>can(i[0])):can(p);
let token=ls.get('jh_token'),D={...EMPTY(),...json('jh_data',{})},outbox=json('jh_outbox',[]);

/* ---------- 파일 캐시 (IndexedDB) ---------- */
const mem=new Map();
const idb=new Promise(ok=>{try{const r=indexedDB.open('jh',1);r.onupgradeneeded=()=>r.result.createObjectStore('f');r.onsuccess=()=>ok(r.result);r.onerror=()=>ok(null)}catch(e){ok(null)}});
async function cget(k){if(mem.has(k))return mem.get(k);const db=await idb;if(!db)return;return new Promise(ok=>{const r=db.transaction('f').objectStore('f').get(k);r.onsuccess=()=>ok(r.result);r.onerror=()=>ok()})}
async function cset(k,v){mem.set(k,v);const db=await idb;if(db)try{db.transaction('f','readwrite').objectStore('f').put(v,k)}catch(e){}}
async function cclear(){mem.clear();const db=await idb;if(db)db.transaction('f','readwrite').objectStore('f').clear()}

/* ---------- 서버 ---------- */
let active=0;
async function api(fn,args,quiet){
  if(!window.API_URL)throw new Error('config.js에 Apps Script 주소를 넣어 주세요.');
  if(!quiet){active++;$('bar').hidden=false}
  try{
    let r,res,txt;
    try{res=await fetch(window.API_URL,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({fn,args})});txt=await res.text()}
    catch(e){const x=new Error('서버에 연결하지 못했습니다. 인터넷 또는 Apps Script 주소(config.js)를 확인해 주세요.');x.offline=true;throw x}
    try{r=JSON.parse(txt)}
    catch(e){const why=String(txt).replace(/<style[\s\S]*?<\/style>|<script[\s\S]*?<\/script>|<[^>]*>/g,' ').replace(/\s+/g,' ').trim().slice(0,140);const x=new Error('서버 응답이 올바르지 않습니다 ('+res.status+'): '+(why||'빈 응답'));x.offline=true;throw x}
    if(!r.ok){if(r.error==='AUTH'){lock();throw new Error('다시 로그인해 주세요.')}throw new Error(r.error)}
    return r.data;
  }finally{if(!quiet&&!--active)$('bar').hidden=true}
}
/* 서버가 다른 작업 때문에 잠겨 있으면(잠금 시간 초과) 실행 전에 실패하므로 안전하게 몇 번 다시 시도합니다 */
const isLockErr=e=>/잠금|lock timeout|another process/i.test(String(e&&e.message||e));
const retryLock=async f=>{for(let i=0;;i++){try{return await f()}catch(e){if(i>=2||!isLockErr(e))throw e;await new Promise(r=>setTimeout(r,2500*(i+1)))}}};
const call=(fn,...a)=>retryLock(()=>api(fn,[token,...a]));
let toastTimer;
function toast(m){$('toast').textContent=m;$('toast').hidden=!m;clearTimeout(toastTimer);if(m)toastTimer=setTimeout(()=>$('toast').hidden=true,6000)}
const keep=()=>ls.set('jh_data',JSON.stringify(D));

/* 저장은 화면에 먼저 반영하고, 서버에는 순서대로 보낸다. 끊기면 보관했다가 다시 보냄 */
function applyOp(op){const[fn,a]=op;
  if(fn==='setPresent'){const[date,sid,on]=a,id=date+'_'+sid;put('attendance',{id,date,sid,mark:on?'p':''})}
  if(fn==='saveItem')put(a[0],{...D[a[0]].find(x=>x.id===a[1].id),...a[1]});
  if(fn==='deleteItem')D[a[0]]=D[a[0]].filter(x=>x.id!==a[1]);
  if(fn==='addPerson')put('students',{active:'1',src:'',...a[0]});
  if(fn==='updatePerson'){const s=D.students.find(x=>x.id===a[0]);if(s)Object.assign(s,a[1])}
  if(fn==='swapPrayers'){const px=D.prayers.find(p=>p.date===a[0]),py=D.prayers.find(p=>p.date===a[1]);if(px&&py){const t=px.person;px.person=py.person;py.person=t}}
  if(fn==='deletePerson')D.students=D.students.filter(x=>x.id!==a[0]);}
function put(t,o){const i=D[t].findIndex(x=>x.id===o.id);if(i<0)D[t].push(o);else D[t][i]=o}
const saveBox=()=>ls.set('jh_outbox',JSON.stringify(outbox));
function change(fn,...a){const op=[fn,a];applyOp(op);outbox.push(op);saveBox();keep();render();flush()}
let flushing=false;
async function flush(){if(flushing||!token)return;flushing=true;let bad=false;
  while(outbox.length&&token){const[fn,a]=outbox[0];
    try{const r=await retryLock(()=>api(fn,[token,...a],true));if(r&&r.warn)toast(r.warn);if(['swapPrayers','addPerson','updatePerson','deletePerson'].includes(fn)||((fn==='saveItem'||fn==='deleteItem')&&a[0]==='prayers'))bad=true}
    catch(e){if(e.offline){toast('연결이 끊겨 기기에 보관했습니다. 연결되면 자동으로 저장합니다.');break}if(!token)break;toast('저장하지 못했습니다: '+e.message);bad=true}
    outbox.shift();saveBox()}
  flushing=false;if(bad)setTimeout(sync,400)}
let syncing=false,lastSync=0;
async function sync(){if(syncing||!token)return;syncing=true;
  try{await flush();if(outbox.length)return;const d=await api('getData',[token],true);
    const{warn,me,pendingCount,...rest}=d;const before=JSON.stringify([D,ME,PEND]);D={...EMPTY(),...rest};PEND=pendingCount||0;if(me){ME=me;ls.set('jh_me',JSON.stringify(me))}outbox.forEach(applyOp);keep();lastSync=Date.now();
    if(warn)toast(warn);if(before!==JSON.stringify([D,ME,PEND])&&!form&&!typing())render()}
  catch(e){if(token&&!e.offline)toast(e.message)}finally{syncing=false}}
const typing=()=>/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)sync()});
addEventListener('online',sync);
setInterval(()=>{if(!document.hidden)sync()},45000);

/* ---------- 도우미 ---------- */
function el(t,p={},...k){const e=document.createElement(t);for(const[a,v]of Object.entries(p)){if(a.startsWith('on'))e[a]=v;else if(a in e&&a!=='list')e[a]=v;else e.setAttribute(a,v)}e.append(...k.flat(Infinity).filter(x=>x!=null&&x!==false));return e}
const ICON={home:'M3 11l9-8 9 8M5 10v10h5v-6h4v6h5V10',check:'M9 11l3 3 8-8M20 12v7a1 1 0 01-1 1H5a1 1 0 01-1-1V5a1 1 0 011-1h10',people:'M9 11a4 4 0 100-8 4 4 0 000 8zM2 21c0-4 3-6 7-6s7 2 7 6M16 4a3.5 3.5 0 010 7M18 15c3 .5 4 3 4 6',
 cal:'M4 5h16v16H4zM4 10h16M8 3v4M16 3v4',book:'M12 6C9 4 6 4 3 5v14c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1zM12 6v14',music:'M9 18V5l11-2v13M9 18a3 3 0 11-6 0 3 3 0 016 0zM20 16a3 3 0 11-6 0 3 3 0 016 0z',
 pen:'M4 20l4-1L19 8l-3-3L5 16zM14 7l3 3',slides:'M3 4h18v12H3zM12 16v4M8 20h8',bell:'M6 16v-5a6 6 0 1112 0v5l2 2H4zM10 20a2 2 0 004 0',folder:'M3 6h6l2 2h10v11H3z',coin:'M12 3a9 9 0 100 18 9 9 0 000-18zM15 9.500c-.4-1-1.500-1.500-3-1.500-1.800 0-3 .8-3 2s1.200 1.700 3 2 3 .8 3 2-1.200 2-3 2c-1.500 0-2.600-.5-3-1.500M12 6v2M12 16v2',upload:'M12 16V5M7 10l5-5 5 5M4 19h16',chev:'M6 9l6 6 6-6',photo:'M4 5h16v14H4zM8 11a1.5 1.5 0 100-3 1.5 1.5 0 000 3zM20 16l-5-5-8 8',gear:'M12 15a3 3 0 100-6 3 3 0 000 6zM12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2',
 pray:'M12 21.500v-17.500c0-1.100-1.700-1.100-1.700.2V8.500c-1.300-.6-2.300.1-2.300 1.200v3.800c-1.100-.3-2.200.5-1.800 1.800l1.600 4.700 4.200 2zM12 21.500v-17.500c0-1.100 1.700-1.100 1.700.2V8.500c1.300-.6 2.300.1 2.300 1.200v3.800c1.100-.3 2.200.5 1.800 1.800l-1.600 4.700-4.200 2z',church:'M12 2v5M9.500 4.500h5M5 22V13l7-4.500 7 4.500v9M9 22v-5h6v5',mic:'M12 3a3 3 0 00-3 3v5a3 3 0 006 0V6a3 3 0 00-3-3zM6 11a6 6 0 0012 0M12 17v4M9 21h6',download:'M12 4v11M7.500 11l4.500 4.500 4.500-4.500M5 20h14',share:'M12 15V3M8 7l4-4 4 4M5 13v7h14v-7',close:'M6 6l12 12M18 6L6 18',file:'M6 3h8l4 4v14H6zM14 3v4h4',menu:'M4 6h16M4 12h16M4 18h16',heart:'M12 20s-8-5-8-11a4.5 4.5 0 018-2.5A4.5 4.5 0 0120 9c0 6-8 11-8 11z',phone:'M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z',list:'M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01',x:'M12 21a9 9 0 100-18 9 9 0 000 18zM9 9l6 6M15 9l-6 6',ok:'M12 21a9 9 0 100-18 9 9 0 000 18zM8 12l3 3 5-6',chart:'M4 20V11M10 20V5M16 20v-7M2 20h20'};
const NS='http://www.w3.org/2000/svg';
function svg(t,a={},...k){const e=document.createElementNS(NS,t);for(const[n,v]of Object.entries(a))e.setAttribute(n,v);e.append(...k);return e}
const icon=n=>svg('svg',{viewBox:'0 0 24 24',class:'i','aria-hidden':'true'},svg('path',{d:ICON[n]}));
const card=(...k)=>el('div',{className:'card'},k),ucard=(...k)=>el('div',{className:'card ucard'},k),sec=(i,t)=>el('h3',{className:'sec'},el('i',{},icon(i)),t),muted=t=>el('p',{className:'muted'},t),h2=(i,t)=>el('h2',{},icon(i),t);
/* 파일 선택: 기본 파일 입력 대신 앱의 다른 버튼과 같은 모양 */
/* 파일 끌어다 놓기(데스크톱): accept 에 맞는 파일만 골라 onFiles 로 넘깁니다 */
const acceptOk=(f,acc)=>!acc||acc.split(',').map(t=>t.trim().toLowerCase()).filter(Boolean).some(t=>t.startsWith('.')?f.name.toLowerCase().endsWith(t):t.endsWith('/*')?f.type.startsWith(t.slice(0,-1)):f.type===t);
const dropify=(box,input,onFiles)=>{let n=0;const on=v=>box.classList.toggle('over',v);
  box.addEventListener('dragenter',e=>{if(input.disabled)return;e.preventDefault();n++;on(true)});box.addEventListener('dragover',e=>{if(input.disabled)return;e.preventDefault();e.dataTransfer.dropEffect='copy'});
  box.addEventListener('dragleave',()=>{if(--n<=0){n=0;on(false)}});
  box.addEventListener('drop',e=>{e.preventDefault();n=0;on(false);if(input.disabled)return;const all=[...(e.dataTransfer?.files||[])],ok=all.filter(f=>acceptOk(f,input.accept));if(!ok.length)return toast(all.length?'올릴 수 없는 파일 형식입니다.':'파일을 끌어다 놓아 주세요.');if(ok.length<all.length)toast((all.length-ok.length)+'개는 형식이 맞지 않아 제외했습니다.');onFiles(input.multiple?ok:ok.slice(0,1))})};
const pick=(input,text,ic='upload',onFiles)=>{const nm=el('span',{className:'grow'},text);input.style.display='none';input.addEventListener('change',()=>{if(input.files&&input.files.length)nm.textContent=input.files.length>1?input.files.length+'개 선택됨':input.files[0].name});
  const box=el('div',{className:'pick'+(onFiles?' dz':'')},el('button',{type:'button',className:'withicon pickbtn',disabled:input.disabled,onclick:()=>input.click()},icon(ic),nm),input,onFiles?el('span',{className:'dzhint'},'또는 파일을 여기로 끌어다 놓으세요'):null);if(onFiles)dropify(box,input,onFiles);return box};
let fpOpen=false;
/* 활동 폴더 선택: 앱 아이콘을 쓰는 목록 */
function folderPick(want,onpick){const opts=[{id:'',path:'분류 없음 (맨 위)'},...tree],cur=opts.find(o=>o.id===want)||opts[0];
  return el('div',{className:'fp'},el('button',{type:'button',className:'withicon fpbtn','aria-label':'저장할 활동 폴더','aria-expanded':String(fpOpen),onclick:()=>{fpOpen=!fpOpen;render()}},icon('folder'),el('span',{className:'grow'},cur.path),icon('chev')),
    fpOpen?el('div',{className:'fplist',role:'listbox'},opts.map(o=>el('button',{type:'button',role:'option','aria-selected':String(o.id===cur.id),className:'withicon fpopt',style:'padding-left:'+(14+(o.id?o.path.split(' / ').length-1:0)*16)+'px',onclick:()=>onpick(o.id)},icon('folder'),el('span',{className:'grow'},o.id?o.path.split(' / ').pop():o.path)))):null)}
/* 개역개정 본문 보기: 본문을 앱에 저장하지 않고, 대한성서공회 성경 읽기 페이지(개역개정)를 새 창으로 엽니다 */
const BCODE='gen exo lev num deu jos jdg rut 1sa 2sa 1ki 2ki 1ch 2ch ezr neh est job psa pro ecc sng isa jer lam ezk dan hos jol amo oba jon mic nam hab zep hag zec mal mat mrk luk jhn act rom 1co 2co gal eph php col 1th 2th 1ti 2ti tit phm heb jas 1pe 2pe 1jn 2jn 3jn jud rev'.split(' ');
const bibleUrl=p=>{const m=String(p||'').match(/^(.+?) (\d+):(\d+)(?:-(\d+))?$/),i=m?BIBLE.findIndex(b=>b[0]===m[1]):-1;return i<0?null:`https://www.bskorea.or.kr/bible/korbibReadpage.php?version=GAE&book=${BCODE[i]}&chap=${m[2]}&sec=${m[3]}`};
const bibleBtn=p=>{const get=()=>{try{return bibleUrl(typeof p==='function'?p():p)}catch(e){return null}};if(typeof p!=='function'&&!get())return null;
  return el('button',{type:'button',className:'withicon',onclick:()=>{const u=get();u?window.open(u,'_blank','noopener'):toast('성경 본문을 확인해 주세요.')}},icon('book'),el('span',{className:'grow'},'개역개정 본문 보기'))};
const dlBtn=(t,f,c='')=>el('button',{type:'button',onclick:f,className:c+' withicon'},icon('download'),el('span',{className:'grow'},t));
const btn=(t,f,c='')=>el('button',{type:'button',onclick:f,className:c},t);
const seg=(opts,cur,set)=>el('div',{className:'seg'},opts.map(([v,t])=>el('button',{type:'button','aria-pressed':String(v===cur),onclick:()=>{set(v);render()}},t)));
const pad=n=>String(n).padStart(2,'0'),iso=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
const today=()=>iso(new Date()),add=(s,n)=>{const d=new Date(s+'T12:00');d.setDate(d.getDate()+n);return iso(d)};
const nice=s=>{const d=new Date(s+'T12:00');return `${d.getFullYear()}년 ${d.getMonth()+1}월 ${d.getDate()}일 (${'일월화수목금토'[d.getDay()]})`};
const nextSunday=()=>add(today(),(7-new Date().getDay())%7);
const clampSun=s=>s<START?START:s;
const lastSunday=()=>clampSun(add(today(),-new Date().getDay()));
const sundays=()=>{const out=[];for(let d=clampSun(nextSunday());d>=START;d=add(d,-7))out.push(d);return out};
const uid=()=>crypto.randomUUID?crypto.randomUUID():Date.now().toString(36)+Math.random().toString(36).slice(2,12);
function twice(label,fn,c='danger'){let sure=false;const b=btn(label,()=>{if(!sure){sure=true;b.textContent='한 번 더 누르면 '+label;return}fn()},c);return b}

/* ---------- 파일 ---------- */
const bytesOf=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
const b64=blob=>new Promise((ok,no)=>{const r=new FileReader();r.onload=()=>ok(r.result.split(',')[1]);r.onerror=no;r.readAsDataURL(blob)});
async function getFile(kind,id){const hit=await cget('file:'+id);if(hit)return hit;
  const r=await call('download',kind,id),f={name:r.name,blob:new Blob([bytesOf(r.data)],{type:r.type})};if(f.blob.size<8e6)cset('file:'+id,f);return f}
function saveBlob(blob,name){const a=el('a',{href:URL.createObjectURL(blob),download:name});document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),60000)}
let ready=null; /* 받은 파일: 눌러서 저장 */
const isPdf=f=>f.blob?.type==='application/pdf'||/\.pdf$/i.test(f.name||'');
/* PDF 미리보기: 컴퓨터는 브라우저 기본 뷰어, 폰·태블릿은 pdf.js 로 쪽마다 그려 줍니다 */
const PDFJS='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf';
let pdfLib=null;
const loadPdfJs=()=>pdfLib||(pdfLib=new Promise((ok,no)=>{const sc=document.createElement('script');sc.src=PDFJS+'.min.js';sc.onload=()=>{try{const w=URL.createObjectURL(new Blob([`importScripts("${PDFJS}.worker.min.js")`],{type:'text/javascript'}));window.pdfjsLib.GlobalWorkerOptions.workerSrc=w;ok(window.pdfjsLib)}catch(e){no(e)}};sc.onerror=()=>{pdfLib=null;no(new Error('load'))};document.head.append(sc)}));
function pdfPreview(r){
  if(matchMedia('(pointer:fine)').matches)return el('iframe',{className:'pdfview',src:r.url,title:r.name+' 미리보기'});
  const box=el('div',{className:'pdfpages'},muted('PDF를 불러오는 중…'));
  (async()=>{try{const lib=await loadPdfJs(),doc=await lib.getDocument({data:new Uint8Array(await r.blob.arrayBuffer())}).promise;box.textContent='';
    const w=Math.min(box.clientWidth||360,900),dpr=Math.min(devicePixelRatio||1,2);
    for(let i=1;i<=Math.min(doc.numPages,60);i++){const pg=await doc.getPage(i),vp0=pg.getViewport({scale:1}),sc=w/vp0.width,vp=pg.getViewport({scale:sc*dpr}),cv=el('canvas',{className:'pdfpage','aria-label':i+'쪽'});cv.width=vp.width;cv.height=vp.height;cv.style.width=w+'px';box.append(cv);await pg.render({canvasContext:cv.getContext('2d'),viewport:vp}).promise}
    if(doc.numPages>60)box.append(muted('앞 60쪽까지만 미리 봅니다. 전체는 저장하거나 새 창에서 열어 주세요.'))}
  catch(e){box.textContent='';box.append(muted('미리보기를 불러오지 못했습니다. 아래 "새 창에서 열기" 또는 "기기에 저장하기"를 이용해 주세요.'))}})();
  return box}
async function fetchFile(kind,id){try{const f=await getFile(kind,id);if(isPdf(f)&&f.blob.type!=='application/pdf')f.blob=new Blob([f.blob],{type:'application/pdf'});if(ready)URL.revokeObjectURL(ready.url);ready={...f,kind,id,url:URL.createObjectURL(f.blob),page};render();scrollTo(0,0)}catch(e){toast(e.message)}}
function readyCard(){if(!ready||ready.page!==page)return null;const img=/^image\//.test(ready.blob.type),file=new File([ready.blob],ready.name,{type:ready.blob.type});
  return el('div',{className:'card saved'},el('div',{className:'name'},icon('file'),el('span',{className:'grow'},ready.name),el('button',{type:'button',className:'x','aria-label':'닫기',onclick:()=>{ready=null;render()}},icon('close'))),
    (ready.kind==='photos'||ready.kind==='scores')&&ed(ready.kind)?el('div',{className:'row'},twice(ready.kind==='photos'?'이 사진 삭제':'이 악보 삭제',()=>removeReady())):null,
    img?el('img',{src:ready.url,alt:ready.name}):null,
    isPdf(ready)?pdfPreview(ready):null,
    el('div',{className:'row'},el('a',{className:'dl',href:ready.url,download:ready.name},icon('download'),'기기에 저장하기'),isPdf(ready)?el('a',{className:'dl',href:ready.url,target:'_blank',rel:'noopener'},icon('file'),'새 창에서 열기'):null,
      navigator.canShare?.({files:[file]})?el('button',{type:'button',className:'ghost',onclick:()=>navigator.share({files:[file]}).catch(()=>{})},icon('share'),'공유'):null),
    img?muted('아이폰은 사진을 길게 눌러 사진 앱에 저장할 수도 있습니다.'):null,
    null)}
async function removeReady(){const r=ready;if(!r)return;ready=null;
  try{if(r.kind==='scores'){const s=D.scores.find(x=>x.fileId===r.id);if(s)change('deleteItem','scores',s.id)}
    else{await call('deletePhoto',r.id);const L=drive.photos.list[cur('photos')];if(L)L.files=L.files.filter(f=>f.id!==r.id);toast('사진을 삭제했습니다.');render();openFolder('photos')}}
  catch(e){toast(e.message)}render()}

/* 이미지를 JPEG로 (긴 변 max 픽셀, 흰 배경, 휴대폰 사진 방향 반영) */
async function toJpeg(blob,max=2200,q=.88){const url=URL.createObjectURL(blob);
  try{const img=new Image();img.src=url;await img.decode();const r=Math.min(1,max/Math.max(img.naturalWidth,img.naturalHeight));
    const c=el('canvas',{width:Math.max(1,Math.round(img.naturalWidth*r)),height:Math.max(1,Math.round(img.naturalHeight*r))}),x=c.getContext('2d');
    x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(img,0,0,c.width,c.height);
    return{blob:await new Promise(ok=>c.toBlob(ok,'image/jpeg',q)),w:c.width,h:c.height}}finally{URL.revokeObjectURL(url)}}
/* JPEG 여러 장을 A4 PDF 하나로 묶기 */
async function makePdf(images){const enc=new TextEncoder(),parts=[],offs=[];let len=0;
  const out=x=>{const b=typeof x==='string'?enc.encode(x):x;parts.push(b);len+=b.length};
  const obj=(n,body,stream)=>{offs[n]=len;out(`${n} 0 obj\n${body}\n`);if(stream){out('stream\n');out(stream);out('\nendstream\n')}out('endobj\n')};
  out('%PDF-1.4\n');const n=images.length,kids=images.map((_,i)=>`${3+i*3} 0 R`).join(' ');
  obj(1,'<</Type/Catalog/Pages 2 0 R>>');obj(2,`<</Type/Pages/Count ${n}/Kids[${kids}]>>`);
  for(let i=0;i<n;i++){const m=images[i],data=new Uint8Array(await m.blob.arrayBuffer()),p=3+i*3,W=m.w>m.h?842:595,H=m.w>m.h?595:842,s=Math.min((W-40)/m.w,(H-40)/m.h),w=m.w*s,h=m.h*s;
    const draw=enc.encode(`q ${w.toFixed(2)} 0 0 ${h.toFixed(2)} ${((W-w)/2).toFixed(2)} ${((H-h)/2).toFixed(2)} cm /I Do Q`);
    obj(p,`<</Type/Page/Parent 2 0 R/MediaBox[0 0 ${W} ${H}]/Resources<</XObject<</I ${p+2} 0 R>>>>/Contents ${p+1} 0 R>>`);
    obj(p+1,`<</Length ${draw.length}>>`,draw);
    obj(p+2,`<</Type/XObject/Subtype/Image/Width ${m.w}/Height ${m.h}/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length ${data.length}>>`,data)}
  const x=len,size=3+n*3;out(`xref\n0 ${size}\n0000000000 65535 f \n`);for(let i=1;i<size;i++)out(String(offs[i]).padStart(10,'0')+' 00000 n \n');
  out(`trailer\n<</Size ${size}/Root 1 0 R>>\nstartxref\n${x}\n%%EOF`);return new Blob(parts,{type:'application/pdf'})}

/* ---------- 출석 계산 ---------- */
const school=s=>s.type==='teacher'?'교사':(DEPTS.includes(s.dept)?s.dept:'부서 미지정');
const grade=s=>s.type==='teacher'?['교사',s.cls].filter(Boolean).join(' · '):[s.dept,s.cls].filter(Boolean).join(' ')||'부서 미지정';
const rank=s=>{const i=DEPTS.indexOf(s.dept);return i<0?9:i};
const sortP=l=>[...l].sort((a,b)=>rank(a)-rank(b)||a.cls.localeCompare(b.cls,'ko',{numeric:true})||a.name.localeCompare(b.name,'ko'));
const people=t=>sortP(D.students.filter(s=>s.type===t));
const presentOn=d=>new Set(D.attendance.filter(a=>a.date===d&&(a.mark==='p'||a.mark==='l')).map(a=>a.sid));
const recorded=t=>{const ids=new Set(people(t).map(s=>s.id));return [...new Set(D.attendance.filter(a=>(a.mark==='p'||a.mark==='l')&&ids.has(a.sid)).map(a=>a.date))].sort().reverse()};
function dayStat(t,d){const p=presentOn(d),list=people(t).filter(s=>s.active!=='0'||p.has(s.id));return{list,present:list.filter(s=>p.has(s.id)),total:list.length}}
const bySchool=list=>[...DEPTS,'교사','부서 미지정'].map(g=>[g,list.filter(s=>school(s)===g)]).filter(([,l])=>l.length);

/* ---------- 화면 ---------- */
const PAGES={home:['home','대시보드'],notices:['bell','공지사항'],att:['check','출결 체크'],myatt:['people','목장 출결'],log:['chart','누적 기록'],visits:['phone','전화 심방'],classes:['list','목장 명단'],assign:['people','목장 배정'],roster:['people','전체 명단'],prayers:['pray','대표기도'],requests:['pray','기도제목'],cal:['cal','캘린더'],sermons:['book','설교'],scores:['music','찬양악보'],minutes:['pen','회의록'],ppt:['slides','PPT'],files:['folder','자료실'],photos:['photo','사진첩'],acct:['coin','회계'],settings:['gear','설정'],users:['check','사용자 관리'],worship:['church','예배'],care:['heart','심방·기도'],members:['people','명단']};
const GROUPS={worship:{items:[['prayers','pray','대표기도','이번 주 대표기도 순서'],['scores','music','찬양악보','날짜별 악보 업로드 · PDF 저장 · 출력'],['sermons','book','설교','제목 · 성경 본문 · 첨부 파일'],['ppt','slides','PPT','예배 PPT 올리기 · 내려받기']]},
 care:{items:[['visits','phone','전화 심방','결석 · 특별 심방 확인과 심방 내용'],['requests','pray','기도제목','학생 · 교사 기도제목']]},
 members:{items:[['roster','people','전체 명단','학교급별 학생 · 교사 명단'],['classes','list','목장 명단','학년 · 이름 · 학생/학부모 전화번호'],['assign','people','목장 배정','교사별 담당 목장 지정']]}};
const SUB2G={};for(const[g,x]of Object.entries(GROUPS))x.items.forEach(i=>SUB2G[i[0]]=g);
const MENU=['home','notices','att','myatt','log','worship','cal','care','members','acct','minutes','files','photos','users','settings'];
let group=null;
let page='home',form=null,attType='student',attDate=lastSunday(),filter='',query='',month=today().slice(0,7),day=today(),minuteView='date',minuteKind='';
function go(p,pop){if(!allowed(p))p='home';if(!pop&&(history.state?.page!==p||history.state?.form))history.pushState({page:p},'','#'+(p==='home'?'':p));page=p;if(p==='users'){USERS=null;usersErr=''}group=SUB2G[p]||(GROUPS[p]?p:null);form=null;uploadTarget=null;ready=null;query='';filter='';toast('');drawer(false);render();scrollTo(0,0);if(drive[p])openFolder(p)}
function drawer(on){$('side').classList.toggle('open',on);$('shade').hidden=!on}
$('shade').onclick=()=>drawer(false);
function navButton([k,[i,t]]){const b=el('button',{type:'button',onclick:()=>go(k)},icon(i),el('span',{},t+(k==='users'&&PEND?` (${PEND})`:'')));if(k===page||k===group)b.setAttribute('aria-current','page');return b}
function pendingView(){$('menu').replaceChildren();$('tabs').replaceChildren();$('view').replaceChildren(card(h2('check','승인 대기 중'),el('p',{},(ME.name||'')+' 님, 가입 신청이 접수되었습니다.'),muted('관리자가 구분(학생·교사·부장·교역자)을 정해 승인하면 바로 사용할 수 있습니다. 승인되면 이 화면이 자동으로 바뀝니다.'),el('div',{className:'row'},btn('다시 확인',async()=>{await sync();if(ME?.pending)toast('아직 승인 대기 중입니다.');render()},'primary'),twice('로그아웃',lock))))}
function render(){if(!token)return;
  if(ME?.pending){pendingView();return}
  if(isTeacherRole()&&vTeacher!==ME.pid)vTeacher=ME.pid;
  if(!allowed(page)){page='home';group=null}
  $('menu').replaceChildren(...MENU.filter(allowed).map(k=>[k,PAGES[k]]).map(navButton));
  const tabs=[['home',['home','홈']],['att',['check','출결']],['worship',['church','예배']],['care',['heart','심방']]].filter(([k])=>allowed(k)).map(navButton);
  tabs.push(el('button',{type:'button',onclick:()=>drawer(true)},icon('menu'),el('span',{},'전체')));$('tabs').replaceChildren(...tabs);
  $('title').textContent=page==='home'?'중흥교회 교육부':PAGES[page][1];
  $('subtitle').textContent=page==='home'?'다음 세대를 주님 안에서 세워가는 중흥교회 교육부':'중흥교회 교육부';$('today').textContent=nice(today());
  const v=form?formView():VIEWS[page]();
  if(group&&page!==group&&!form)v.unshift(el('div',{className:'chips'},el('button',{type:'button',onclick:()=>go(group)},'‹ '+PAGES[group][1]),GROUPS[group].items.filter(i=>allowed(i[0])).map(i=>el('button',{type:'button','aria-pressed':String(i[0]===page),onclick:()=>go(i[0])},i[2]))));$('view').replaceChildren(...[readyCard(),...v].filter(Boolean))}

function stat(i,label,n,unit,c,t){return el('div',{className:'stat',style:`--c:${c};--t:${t}`},el('i',{},icon(i)),el('div',{},el('span',{},label),el('b',{},String(n),el('small',{},unit))))}
function trend(){const ds=recorded('student').slice(0,5).reverse();if(!ds.length)return muted('출석을 체크하면 주별 추이가 여기에 나타납니다.');
  const v=ds.map(d=>dayStat('student',d).present.length),max=Math.max(5,Math.ceil(Math.max(...v)*1.25/5)*5),X=i=>ds.length===1?210:50+i*(330/(ds.length-1)),Y=n=>180-n/max*150;
  const s=svg('svg',{viewBox:'0 0 420 210',class:'chart',role:'img','aria-label':'주간 출석 추이: '+ds.map((d,i)=>d+' '+v[i]+'명').join(', ')});
  for(const f of[0,.5,1]){s.append(svg('line',{x1:36,x2:400,y1:Y(max*f),y2:Y(max*f),stroke:'#e8ecf6'}),svg('text',{x:28,y:Y(max*f)+4,'text-anchor':'end'},String(Math.round(max*f))))}
  const pts=v.map((n,i)=>X(i)+','+Y(n)).join(' ');s.append(svg('polygon',{points:`${X(0)},180 ${pts} ${X(v.length-1)},180`,fill:'#3b6ff01f'}),svg('polyline',{points:pts,fill:'none',stroke:'#3b6ff0','stroke-width':3}));
  v.forEach((n,i)=>s.append(svg('circle',{cx:X(i),cy:Y(n),r:5,fill:'#3b6ff0',stroke:'#fff','stroke-width':2}),svg('text',{x:X(i),y:Y(n)-11,'text-anchor':'middle'},n+'명'),svg('text',{x:X(i),y:200,'text-anchor':'middle'},`${+ds[i].slice(5,7)}/${+ds[i].slice(8)}`)));return s}
function meetingCard(){const ms=[...D.minutes].sort((a,b)=>b.date.localeCompare(a.date)),t0=today(),old=add(t0,-7),recent=add(t0,-60),tasks=[];
  ms.forEach(m=>{let l=[];try{l=JSON.parse(m.tasks||'[]')}catch(e){}l.forEach(t=>{if(t.t&&(t.due?t.due>=old:m.date>=recent))tasks.push({...t,m})})});
  tasks.sort((a,b)=>(a.due||'9999').localeCompare(b.due||'9999'));const last=ms[0];
  return card(h2('pen','회의 · 해야 할 일'),
    tasks.length?el('div',{},...tasks.slice(0,8).map(t=>el('p',{},el('b',{},t.t),'  ',muted([t.who&&'담당 '+t.who,t.due&&(t.due<t0?'기한 지남 ':'기한 ')+nice(t.due)].filter(Boolean).join(' · '))))):muted('기한이 남은 해야 할 일이 없습니다.'),
    last?el('details',{},el('summary',{},'최근 회의록 · '+(last.kind||'회의')+' '+nice(last.date)),el('p',{className:'pre'},last.content||'내용이 없습니다.'),String(last.attendees||'')?el('p',{className:'muted'},'참석: '+last.attendees.split('|').join(', ')):null):null,
    btn('회의록 열기',()=>go('minutes')))}
function home(){const d=recorded('student')[0],all=people('student').filter(s=>s.active!=='0'),st=d?dayStat('student',d):{present:[],total:all.length,list:all};
  const td=recorded('teacher')[0],tn=td?dayStat('teacher',td).present.length:0;
  const pr=D.prayers.filter(p=>p.date>=today()&&p.date<=nextSunday()),ev=[...allEvents(),...Object.entries(HOL).map(([date,title])=>({date,title,time:''}))].filter(e=>e.date>=today()).sort((a,b)=>(a.date+a.time).localeCompare(b.date+b.time)).slice(0,4);
  const quick=[['att','check','출결 체크','예배 출석을 간편하게'],['worship','church','예배','대표기도 · 찬양악보 · 설교'],['scores','music','찬양악보','날짜별 PDF 저장·출력'],['cal','cal','캘린더','예배 및 교회 행사']];
  const att=ME?.role!=='student'&&(can('att')||can('log'));
  const nt=can('notices')?[...D.notices].sort((a,b)=>b.date.localeCompare(a.date)).slice(0,3):[];
  return[can('notices')&&(nt.length||ed('notices'))?card(h2('bell','공지사항'),...(nt.length?nt.map(x=>el('div',{className:'notice'},el('b',{},x.title),'  ',muted(nice(x.date)),x.content?el('p',{className:'pre'},x.content.length>120?x.content.slice(0,120)+'…':x.content):null,x.fileId?dlBtn(x.note||'PDF 보기',()=>fetchFile('notices',x.fileId)):null)):[muted('등록된 공지가 없습니다.')]),btn('공지사항 열기',()=>go('notices'))):null,
    att?el('div',{className:'stats'},stat('people','전체 등록 학생',all.length,'명','#2459d6','#eaf0ff'),stat('ok','최근 출석 인원',st.present.length,'명','#1f9254','#e6f7ee'),stat('x','결석 인원',d?st.total-st.present.length:0,'명','#c93455','#fdebf0'),stat('check','교사 출석',tn,'명','#6c2bc7','#f1eaff')):null,
    att?el('div',{className:'two'},card(h2('people','출석 현황'),muted(d?nice(d):'아직 출석 기록이 없습니다.'),DEPTS.map(g=>{const t=st.list.filter(s=>s.dept===g).length,n=st.present.filter(s=>s.dept===g).length,p=t?Math.round(n/t*100):0;
      return el('div',{className:'bar'},el('span',{},g),el('div',{className:'track'},el('div',{style:`width:${p}%`})),el('span',{},`${n}/${t}명`),el('span',{className:'pct'},p+'%'))})),
      card(h2('chart','주간 출석 추이 (학생)'),trend())):null,
    ME?.role==='student'?card(h2('check','내 출석'),...(D.attendance.length?[...D.attendance].sort((a,b)=>b.date.localeCompare(a.date)).slice(0,8).map(a=>el('p',{},nice(a.date)+'  ',el('b',{className:a.mark==='p'?'':'danger'},a.mark==='p'?'✓ 출석':'결석'))):[muted('아직 출석 기록이 없습니다.')])):null,
    card(h2('check','빠른 메뉴'),el('div',{className:'quick'},quick.filter(q=>allowed(q[0])).map(([k,i,t,s])=>el('button',{type:'button',onclick:()=>go(k)},icon(i),el('b',{},t),el('span',{},s))))),
    can('minutes')?meetingCard():null,
    el('div',{className:'two'},can('prayers')?card(h2('pray','이번 주 대표기도'),pr.length?pr.map(p=>el('p',{},el('b',{},p.person),'  '+p.service+' · '+nice(p.date))):muted('등록된 기도자가 없습니다.'),btn('대표기도 관리',()=>go('prayers'))):null,
      can('visits')?card(h2('phone','전화 심방'),(()=>{const t=absences().filter(x=>!x.done);return t.length?el('p',{},el('b',{},t.length+'건'),' 대기 중'+(t.some(x=>today()>x.due)?' · 기한 지남 있음':'')):muted('대기 중인 전화 심방이 없습니다.')})(),(()=>{const ap=D.periods.filter(p=>periodState(p)==='진행 중');return ap.length?muted('특별 심방 진행 중: '+ap.map(p=>p.title).join(', ')):null})(),btn('전화 심방 열기',()=>go('visits'))):null,
      can('cal')?card(h2('cal','다가오는 일정'),ev.length?ev.map(e=>el('p',{},el('b',{},e.title),'  '+nice(e.date))):muted('예정된 일정이 없습니다.'),btn('캘린더 열기',()=>go('cal'))):null)]}

const mineStu=s=>!isTeacherRole()||(s.type==='student'&&mineClass(grade(s)));
const typeSeg=()=>seg([['student','학생'],['teacher','교사']],attType,v=>{attType=v;filter=''});
function attendance(){const open=true,list_=sundays();if(!list_.includes(attDate))attDate=lastSunday();const ix=list_.indexOf(attDate);
  const sel=el('select',{'aria-label':'출석 주일',onchange:()=>{attDate=sel.value;render()}},list_.map(d=>el('option',{value:d},nice(d))));sel.value=attDate;
  const prev=btn('‹ 지난 주',()=>{attDate=list_[ix+1];render()}),next=btn('다음 주 ›',()=>{attDate=list_[ix-1];render()});prev.disabled=ix>=list_.length-1;next.disabled=ix<=0;
  const dateRow=el('div',{className:'row'},prev,el('div',{className:'grow'},sel),next);
  if(ME?.role==='student')attType='student';const ds=dayStat(attType,attDate),list=ds.list,present=ds.present,on=new Set(present.map(s=>s.id)),lv=ME?.admin?'edit':ME?.perms?.att;
  const grades=[...new Set(list.map(grade))],hasMine=myClasses().length>0&&attType==='student',pick=s=>(!filter||(filter==='__mine'?isMine(s):grade(s)===filter));
  const box=el('div',{style:'display:flex;flex-direction:column;gap:10px'});
  const fill=()=>{const l=list.filter(s=>pick(s)&&s.name.includes(query));
    box.replaceChildren(...bySchool(l).flatMap(([g,m])=>[el('h3',{className:'group'},g,el('span',{className:'muted'},`${m.filter(s=>on.has(s.id)).length} / ${m.length}명`)),
      el('div',{className:'people'},m.map(s=>{const p=on.has(s.id),b=btn(p?'✓ 출석':'출석',()=>change('setPresent',attDate,s.id,!p),'att');b.setAttribute('aria-pressed',String(p));b.setAttribute('aria-label',s.name+' 출석');b.disabled=!canMark(s);
        return el('div',{className:'person'+(p?' on':'')},el('div',{className:'grow'},el('b',{},s.name),el('span',{className:'muted'},grade(s))),b)}))]));
    if(!l.length)box.append(muted('명단이 없습니다. 지정한 출석 시트의 명단이 자동으로 나타납니다.'))};
  const search=el('input',{type:'search',placeholder:'이름 찾기',value:query,oninput:()=>{query=search.value;fill()}});fill();
  return[ME?.role==='student'?null:typeSeg(),dateRow,
    el('div',{className:'stats'},stat('people','대상',list.length,'명','#2459d6','#eaf0ff'),stat('ok','출석',present.length,'명','#1f9254','#e6f7ee'),stat('x','결석',open?list.length-present.length:0,'명','#c93455','#fdebf0'),stat('chart','출석률',open&&list.length?Math.round(present.length/list.length*100):0,'%','#6c2bc7','#f1eaff')),
    muted('출석한 사람만 누르세요. 누르지 않은 사람은 결석입니다.'),
    el('div',{className:'chips'},['',...(hasMine?['__mine']:[]),...grades].map(g=>el('button',{type:'button','aria-pressed':String(filter===g),onclick:()=>{filter=g;render()}},g==='__mine'?'내 목장':g||'전체'))),search,box]}

/* ---------- 내 반 출결: 담당 학급의 주별 출결 현황 ---------- */
let myWeeks=8;
function myatt(){const cls=myClasses(),ds=recorded('student');
  const out=[muted('담당 목장의 최근 출결 현황입니다. ✓는 출석, 빈칸은 결석입니다.'),seg([[8,'최근 8주'],[16,'최근 16주'],[52,'1년']],myWeeks,v=>{myWeeks=v})];
  if(!ds.length)return[...out,muted('아직 출석 기록이 없습니다.')];
  const cols=ds.slice(0,myWeeks).reverse(),sets=ds.map(d=>[d,presentOn(d)]),set=Object.fromEntries(sets);
  cls.forEach(c=>{const l=people('student').filter(s=>s.active!=='0'&&grade(s)===c);
    const last=ds[0],here=l.filter(s=>set[last].has(s.id)).length;
    const rows=l.map(s=>{const got=cols.map(d=>set[d].has(s.id)),all=ds.filter(d=>set[d].has(s.id)).length;let run=0;for(const d of ds){if(set[d].has(s.id))break;run++}
      return{s,got,rate:ds.length?Math.round(all/ds.length*100):0,run}});
    const tn=people('teacher').filter(t=>String(t.assign||'').split('|').includes(c)).map(t=>t.name);
    const tbl=el('table',{className:'atab'},el('thead',{},el('tr',{},el('th',{},'이름'),...cols.map(d=>el('th',{title:nice(d)},`${+d.slice(5,7)}/${+d.slice(8)}`)),el('th',{},'출석률'))),
      el('tbody',{},...rows.map(({s,got,rate,run})=>el('tr',{},el('th',{},s.name,run>=2?el('small',{className:'danger'},' '+run+'주 연속 결석'):null),...got.map(g=>el('td',{className:g?'on':''},g?'✓':'')),el('td',{},rate+'%')))));
    out.push(card(el('h2',{},icon('people'),c,el('span',{className:'muted',style:'margin-left:auto'},l.length+'명')),muted(tn.length?'담당 목자(교사): '+tn.join(', '):'담당 목자(교사)가 배정되지 않았습니다.'),
      el('div',{className:'stats'},stat('people','학생',l.length,'명','#2459d6','#eaf0ff'),stat('ok',nice(last)+' 출석',here,'명','#1f9254','#e6f7ee'),stat('x','결석',l.length-here,'명','#c93455','#fdebf0')),
      l.length?el('div',{className:'scrollx'},tbl):muted('이 목장에 등록된 학생이 없습니다.'),
      attEdit()?btn('이 목장 출석 체크하러 가기',()=>{attType='student';go('att');filter='__mine';render()}):null))});
  return out}

/* ---------- 회계: 재정장부 시트의 회계장부 탭과 연결 ---------- */
const won=n=>(n<0?'-':'')+Math.abs(Math.round(n)).toLocaleString('ko-KR')+'원';
const A={tab:'in',data:null,err:'',busy:false,load:false,month:0,mon:0,edit:null,f:null};
const acctBlank=()=>({date:today(),kind:'지출',group:'',item:'',memo:'',amt:'',note:''});
const acctKeep=()=>{try{ls.set('jh_acct',JSON.stringify(A.data))}catch(e){}};
async function loadAcct(fresh){if(A.load)return;A.load=true;A.err='';
  try{A.data=await call('listAcct',!!fresh);acctKeep()}catch(e){if(!A.data)A.err=e.message;else toast('최신 내용을 불러오지 못했습니다: '+e.message)}
  A.load=false;if(page==='acct')render()}
/* 기록·수정·삭제는 화면에 먼저 반영하고 뒤에서 시트에 저장 (순서대로 처리) */
A.q=Promise.resolve();
function acctQueue(apply,run,undo,okMsg){apply();render();
  A.q=A.q.then(async()=>{try{const d=await run();if(d&&d.rows){A.data=d;acctKeep()}if(okMsg)toast(okMsg)}catch(x){undo();toast(x.message);await loadAcct(true)}if(page==='acct')render()});return A.q}
const codeList=k=>(A.data?.codes?.[k==='수입'?'income':'expense'])||[];
function acctRows(){let b=0;return(A.data?.rows||[]).map(r=>({...r,kind:r.inc>0?'수입':'지출',bal:(b+=r.inc-r.exp)}))}
/* 기간 합계: 월별결산 시트와 같은 방식 (이월금은 1월은 전년도이월금, 그 뒤는 전월 잔액) */
function acctSum(from,to){const y=A.data.codes.year,rows=(A.data.rows||[]).filter(r=>r.date.slice(0,4)==y),inR=(r,a,b)=>{const m=+r.date.slice(5,7);return m>=a&&m<=b};
  const sum=(kind,fn)=>rows.filter(r=>(kind==='수입'?r.inc>0:r.exp>0)&&fn(r)).reduce((t,r)=>t+(kind==='수입'?r.inc:r.exp),0);
  const CARRY='전년도이월금',carry=from===1?sum('수입',r=>r.item===CARRY&&inR(r,1,to)):acctSum(1,from-1).bal;
  const known=new Set(),mk=kind=>codeList(kind).map(g=>({name:g.name,items:(g.items.length?g.items:[null]).map(it=>{if(it)known.add(kind+'|'+it);
      const skip=kind==='수입'&&it===CARRY;return{name:skip&&from>1?'전월이월금':it||g.name,amt:skip?carry:sum(kind,r=>inR(r,from,to)&&(it?r.item===it:(r.group===g.name&&!r.item)))}})}));
  const inc=mk('수입'),exp=mk('지출');
  const other=kind=>{const t={};rows.filter(r=>(kind==='수입'?r.inc>0:r.exp>0)&&inR(r,from,to)&&!known.has(kind+'|'+r.item)&&!codeList(kind).some(g=>g.name===r.group&&!g.items.length)).forEach(r=>{const k=r.item||r.group||'분류 없음';t[k]=(t[k]||0)+(kind==='수입'?r.inc:r.exp)});return Object.entries(t).map(([name,amt])=>({name,amt}))};
  const oi=other('수입'),oe=other('지출'),tot=g=>g.reduce((a,x)=>a+x.items.reduce((t,i)=>t+i.amt,0),0);
  const income=tot(inc)+oi.reduce((a,x)=>a+x.amt,0),expense=tot(exp)+oe.reduce((a,x)=>a+x.amt,0);
  return{inc,exp,oi,oe,income,expense,bal:income-expense,carry}}
function acctReport(from,to,label){const s=acctSum(from,to),line=(n,a,b)=>el('tr',{className:b||''},el('td',{},n),el('td',{className:'num'},won(a)));
  const block=(title,gs,oth,total,cls)=>[el('tr',{className:'hd '+cls},el('td',{colSpan:2},title)),
    ...gs.flatMap(g=>{const t=g.items.reduce((a,i)=>a+i.amt,0);if(!t&&!g.items.some(i=>i.amt))return[];return[el('tr',{className:'grp'},el('td',{},g.name),el('td',{className:'num'},won(t))),...g.items.filter(i=>i.amt&&(g.items.length>1||i.name!==g.name)).map(i=>el('tr',{className:'sub'},el('td',{},i.name),el('td',{className:'num'},won(i.amt))))]}),
    ...oth.map(o=>el('tr',{className:'sub'},el('td',{},o.name+' (분류 외)'),el('td',{className:'num'},won(o.amt)))),line(title+' 합계',total,'tot')];
  return card(el('h2',{},icon('chart'),label),el('table',{className:'ltab'},el('tbody',{},...block('수입',s.inc,s.oi,s.income,'in'),...block('지출',s.exp,s.oe,s.expense,'out'),line('잔액',s.bal,'tot bal'))),
  )}
function acctForm(){const f=A.f||(A.f=acctBlank()),gs=codeList(f.kind),g=gs.find(x=>x.name===f.group),editing=A.edit;
  const date=el('input',{type:'date',value:f.date,'aria-label':'날짜',oninput:()=>{f.date=date.value}}),
    grp=el('select',{'aria-label':'관',onchange:()=>{f.group=grp.value;f.item='';render()}},el('option',{value:''},'관 (대분류) 선택'),gs.map(x=>el('option',{value:x.name},x.name))),
    item=el('select',{'aria-label':'항목',onchange:()=>{f.item=item.value}},el('option',{value:''},'항목 선택'),(g?.items||[]).map(x=>el('option',{value:x},x))),
    memo=el('input',{type:'text',value:f.memo,maxLength:100,placeholder:'적요 (예: 주일 간식 구입)','aria-label':'적요',oninput:()=>{f.memo=memo.value}}),
    amt=el('input',{type:'text',inputMode:'numeric',value:f.amt?Number(f.amt).toLocaleString('ko-KR'):'',placeholder:'금액 (원)','aria-label':'금액',oninput:()=>{f.amt=amt.value.replace(/\D/g,'').slice(0,10);amt.value=f.amt?Number(f.amt).toLocaleString('ko-KR'):''}}),
    note=el('input',{type:'text',value:f.note,maxLength:200,placeholder:'비고 (선택)','aria-label':'비고',oninput:()=>{f.note=note.value}});
  grp.value=f.group;item.value=f.item;
  const save=()=>{const e={...f};if(!e.memo.trim())return toast('적요를 입력하세요.');if(!(+e.amt>0))return toast('금액을 입력하세요.');if(!e.group)return toast('관을 고르세요.');if(g?.items.length&&!e.item)return toast('항목을 고르세요.');
    const amt=Math.round(+e.amt),row0={row:0,sig:'',date:e.date,memo:e.memo.trim(),inc:e.kind==='수입'?amt:0,exp:e.kind==='지출'?amt:0,note:e.note.trim(),group:e.group,item:e.item,pending:true};
    A.f={...acctBlank(),date:e.date,kind:e.kind};
    if(editing){A.edit=null;A.tab='book';const was=A.data.rows.slice();
      acctQueue(()=>{A.data={...A.data,rows:A.data.rows.map(r=>r===editing||r.row===editing.row?{...row0,row:editing.row,sig:editing.sig}:r)}},()=>call('updateAcct',editing.row,editing.sig,e),()=>{A.data={...A.data,rows:was}},'수정했습니다.')}
    else{const was=A.data.rows;acctQueue(()=>{A.data={...A.data,rows:[...was,row0]}},()=>call('addAcct',e),()=>{A.data={...A.data,rows:A.data.rows.filter(r=>r!==row0)}},`${e.kind} ${won(amt)}을 기록했습니다.`)}};
  return card(h2(editing?'pen':'coin',editing?'기록 수정':'회계 기록'),
    seg([['지출','지출'],['수입','수입']],f.kind,v=>{if(f.kind!==v){f.kind=v;f.group='';f.item=''}}),
    el('div',{className:'fld'},el('span',{className:'muted'},'날짜'),date),el('div',{className:'fld'},el('span',{className:'muted'},'관 · 항목'),grp,g&&g.items.length?item:null),
    el('div',{className:'fld'},el('span',{className:'muted'},'적요 · 금액'),memo,amt),el('div',{className:'fld'},el('span',{className:'muted'},'비고'),note),
    el('div',{className:'row'},btn(editing?'수정 저장':'기록하기',save,'primary'),editing?btn('취소',()=>{A.edit=null;A.f=acctBlank();A.tab='book';render()}):null),
    g&&!g.items.length?muted('이 관은 항목이 없어 관 이름으로만 기록됩니다.'):null)}
function acctBook(){const all=acctRows(),y=A.data.codes.year,ms=[...Array(12)].map((_,i)=>i+1);
  const list=all.filter(r=>!A.month||(+r.date.slice(5,7)===A.month&&r.date.slice(0,4)==y)),inc=list.reduce((t,r)=>t+r.inc,0),exp=list.reduce((t,r)=>t+r.exp,0),bal=all.length?all[all.length-1].bal:0;
  return[card(el('div',{className:'stats one'},stat('coin','현재 잔액',bal.toLocaleString('ko-KR'),'원','#2459d6','#eaf0ff'))),
    el('div',{className:'chips'},[0,...ms].map(m=>el('button',{type:'button','aria-pressed':String(A.month===m),onclick:()=>{A.month=m;render()}},m?m+'월':'전체'))),
    list.length?null:muted('기록이 없습니다.'),
    ...list.slice().reverse().map(r=>card(el('div',{className:'row'},el('b',{className:'grow'},r.memo),el('b',{className:r.kind==='수입'?'inc':'exp'},(r.kind==='수입'?'+':'−')+won(r.inc||r.exp))),
      muted(nice(r.date)+' · '+[r.group,r.item].filter(Boolean).join(' › ')+(r.note?' · '+r.note:'')+' · 잔액 '+won(r.bal)),
      r.pending?muted('저장 중…'):ed('acct')?el('div',{className:'row'},btn('수정',()=>{A.edit=r;A.f={date:r.date,kind:r.kind,group:r.group,item:r.item,memo:r.memo,amt:String(r.inc||r.exp),note:r.note};A.tab='in';render();scrollTo(0,0)}),
        twice('삭제',()=>{const was=A.data.rows;acctQueue(()=>{A.data={...A.data,rows:was.filter(x=>x.row!==r.row)}},()=>call('deleteAcct',r.row,r.sig),()=>{A.data={...A.data,rows:was}},'삭제했습니다.')})):null))]}
function acctPage(){if(!A.data&&!A.err){try{A.data=JSON.parse(ls.get('jh_acct')||'null')}catch(e){}}
  if(!A.fetched&&!A.load&&!A.err){A.fetched=true;loadAcct()}
  const tabs=[...(ed('acct')?[['in','입력']]:[]),['book','장부'],['mon','월별']];if(!tabs.some(t=>t[0]===A.tab))A.tab=tabs[0][0];
  const head=[seg(tabs,A.tab,v=>{A.tab=v;if(v!=='in'){A.edit=null}})];
  if(A.err)return[...head,card(el('p',{className:'err'},A.err),btn('다시 시도',()=>{A.err='';loadAcct();render()},'primary'),muted('재정장부 시트를 이 앱의 관리자 계정(스크립트 배포 계정)이 열 수 있어야 합니다.'))];
  if(!A.data)return[...head,muted('재정장부를 불러오는 중입니다…')];
  const c=A.data.codes,out=[...head,btn('시트에서 다시 불러오기',async()=>{A.err='';render();await loadAcct(true);toast('시트에서 다시 불러왔습니다.')},'withicon')];
  if(A.tab==='in')out.push(acctForm());
  else if(A.tab==='book')out.push(...acctBook());
  else if(A.tab==='mon'){out.push(el('div',{className:'chips'},[...Array(12)].map((_,i)=>el('button',{type:'button','aria-pressed':String((A.mon||1)===i+1),onclick:()=>{A.mon=i+1;render()}},(i+1)+'월'))));const m=A.mon||1;out.push(acctReport(m,m,m+'월 결산'))}
  return out}
let openDay=null;
function log(){const ds=recorded(attType);if(openDay===null)openDay=ds[0]||'';
  const csv=()=>{const q=v=>'"'+String(v).replace(/^([=+\-@])/,"'$1").replace(/"/g,'""')+'"',asc=[...ds].reverse(),sets=asc.map(presentOn);
    const rows=[['이름','학교급·학년',...asc],...people(attType).map(s=>[s.name,grade(s),...sets.map(p=>p.has(s.id)?'출석':'결석')])];saveBlob(new Blob(['﻿'+rows.map(r=>r.map(q).join(',')).join('\r\n')],{type:'text/csv'}),'출석기록_'+today()+'.csv')};
  return[typeSeg(),ds.length?btn('엑셀용 파일(CSV) 받기',csv):muted('아직 출석 기록이 없습니다.'),...ds.map(d=>{const{present,total}=dayStat(attType,d);
    const x=el('details',{className:'card',open:d===openDay},el('summary',{},el('span',{},nice(d)),el('span',{},`출석 ${present.length}명 / ${total}명`)),
      bySchool(present).map(([g,m])=>el('div',{style:'margin-bottom:10px'},el('p',{className:'muted'},`${g} ${m.length}명`),el('div',{className:'names'},m.map(s=>el('span',{},s.name+(s.cls?` (${s.cls})`:'')))))),
      (attEdit()?btn('이 날 출석 수정',()=>{attDate=d;go('att')}):null));x.ontoggle=()=>{if(x.open)openDay=d};return x})]}
function roster(){const list=people(attType);
  return[typeSeg(),(ed('roster')?btn('+ 직접 추가',()=>openForm('person'),'primary'):null),
    ...bySchool(list).flatMap(([g,m])=>[el('h3',{className:'group'},g,el('span',{className:'muted'},m.filter(s=>s.active!=='0').length+'명')),
      el('div',{className:'people'},m.map(s=>el('div',{className:'person'},el('div',{className:'grow'},el('b',{},s.name),el('span',{className:'muted'},grade(s)+(s.active==='0'?' · 쉬는 중':''))),
        s.src==='sheet'||!ed('roster')?null:btn(s.active==='0'?'다시 출석':'쉬는 중',()=>change('updatePerson',s.id,{active:s.active==='0'?'1':'0'})),
        !ed('roster')?null:twice('삭제',()=>change('deletePerson',s.id)))))]),
    list.length?null:muted('명단이 없습니다.')]}

/* ---------- 반, 교사 배정, 연락처, 전화 심방 ---------- */
const classList=()=>[...new Set(people('student').filter(s=>s.active!=='0').map(grade))];
const teacherClasses=t=>String(t.assign||'').split('|').filter(Boolean);
const teachersOf=c=>people('teacher').filter(t=>teacherClasses(t).includes(c));
const telLink=(label,n)=>{const d=String(n||'').replace(/[^0-9+]/g,'');return d?el('a',{href:'tel:'+d},label+' '+n):el('span',{className:'muted'},label+' 번호 없음')};
function classes(){const cl=classList().filter(mineClass);if(cClass&&!cl.includes(cClass))cClass='';
  const chips=el('div',{className:'chips'},['',...cl].map(c=>el('button',{type:'button','aria-pressed':String(cClass===c),onclick:()=>{cClass=c;render()}},c||'전체')));
  const out=[chips];
  cl.filter(c=>!cClass||c===cClass).forEach(c=>{const l=sortP(people('student').filter(s=>s.active!=='0'&&grade(s)===c)),t=teachersOf(c);
    out.push(card(el('h2',{},icon('list'),c,el('span',{className:'muted',style:'margin-left:auto'},l.length+'명')),muted(t.length?'담당 목자(교사): '+t.map(x=>x.name).join(', '):'담당 목자(교사)가 배정되지 않았습니다.'),
      l.map(s=>el('div',{className:'person',style:'flex-wrap:wrap'},
        el('div',{style:'display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:6px 12px;flex:1'},
          el('div',{},el('span',{className:'muted'},'학년'),el('b',{style:'display:block'},grade(s))),el('div',{},el('span',{className:'muted'},'이름'),el('b',{style:'display:block'},s.name)),
          s.type==='teacher'?null:el('div',{},el('span',{className:'muted'},'학교'),el('b',{style:'display:block'},s.school||'-')),
          el('div',{},el('span',{className:'muted'},'학생 전화번호'),el('div',{},telLink('📞',s.phone))),el('div',{},el('span',{className:'muted'},'학부모 전화번호'),el('div',{},telLink('📞',s.parent))),el('div',{style:'grid-column:1/-1'},el('span',{className:'muted'},'주소'),el('div',{},s.address||'-'))),
        (ed('classes')||ed('roster')||(ME?.perms?.classes==='own'&&isMine(s))?btn('수정',()=>openForm('contact',s)):null)))))});
  if(!cl.length)out.push(muted('등록된 학생이 없습니다.'));return out}
function assignPage(){const ts=people('teacher').filter(t=>t.active!=='0'),cl=classList(),free=cl.filter(c=>!teachersOf(c).length);
  return[free.length?card(el('b',{className:'danger'},'담당 목자(교사)가 없는 목장'),el('div',{className:'names'},free.map(c=>el('span',{},c)))):null,
    ...ts.map(t=>card(el('h2',{},t.name),el('div',{className:'names'},teacherClasses(t).length?teacherClasses(t).map(c=>el('span',{},c)):[muted('배정된 목장 없음')]),(ed('assign')?btn('목장 배정',()=>openForm('assign',t),'primary'):null))),
    ts.length?null:muted('등록된 교사가 없습니다.')]}
let vStatus='todo',vClass='',vTeacher='',vMode='regular';
let vEx=null;
function exceptionCard(){const ex=D.visitex,stu=people('student').filter(mineStu).filter(s=>!ex.some(x=>x.sid===s.id)).sort((a,b)=>a.name.localeCompare(b.name,'ko'));
  const rows=ex.map(x=>({x,s:D.students.find(s=>s.id===x.sid)})).filter(r=>r.s).sort((a,b)=>a.s.name.localeCompare(b.s.name,'ko'));
  let form=null;
  if(ed('visits')){const sel=el('select',{'aria-label':'예외 학생'},el('option',{value:''},'학생 선택'),...stu.map(s=>el('option',{value:s.id},s.name+' ('+grade(s)+')'))),why=el('input',{type:'text',placeholder:'사유 (예: 장기 결석 중 · 해외 체류 · 이사)',maxLength:100,'aria-label':'예외 사유'});
    if(vEx){sel.value=vEx.sid;if(!sel.value){const s=D.students.find(x=>x.id===vEx.sid);if(s)sel.append(el('option',{value:s.id},s.name));sel.value=vEx.sid}}
    form=el('div',{className:'fld'},sel,why,btn('예외 학생으로 등록',()=>{if(!sel.value)return toast('학생을 선택해 주세요.');vEx=null;change('saveItem','visitex',{id:'ex_'+sel.value,sid:sel.value,reason:why.value.trim()});toast('심방 예외 학생으로 등록했습니다.')},'primary'))}
  return card(h2('phone','심방 예외 학생'),...(rows.length?rows.map(({x,s})=>el('div',{className:'row',style:'align-items:center'},el('div',{className:'grow'},el('b',{},s.name),muted(grade(s)+(x.reason?' · '+x.reason:'')+(x.by?' · '+x.by:''))),ed('visits')?twice('해제',()=>change('deleteItem','visitex',x.id)):null)):[muted('등록된 예외 학생이 없습니다.')]),form)}
function absences(){const lim=add(today(),-63),out=[];
  for(const d of recorded('student')){if(d<lim||d>today())continue;const{list,present}=dayStat('student',d),on=new Set(present.map(s=>s.id));
    const ex=new Set(D.visitex.map(x=>x.sid));
    for(const s of list.filter(mineStu))if(!on.has(s.id)&&!ex.has(s.id)){const v=D.visits.find(x=>x.id===d+'_'+s.id);out.push({d,s,v,done:v?.done==='1',due:add(d,7)})}}return out}
const short=s=>`${+s.slice(5,7)}/${+s.slice(8)}`;
const periodClasses=p=>String(p.classes||'').split('|').filter(Boolean);
const periodState=p=>today()<p.start?'예정':today()>p.end?'종료':'진행 중';
function specialVisits(){const t=people('teacher').find(x=>x.id===vTeacher),mine=t?teacherClasses(t):null,all=classList();
  const sel=el('select',{'aria-label':'교사',onchange:()=>{vTeacher=sel.value;render()}},el('option',{value:''},'전체 교사'),people('teacher').map(x=>el('option',{value:x.id},x.name)));sel.value=vTeacher;if(isTeacherRole())sel.hidden=true;
  const ps=[...D.periods].sort((p,q)=>(periodState(p)==='종료')-(periodState(q)==='종료')||q.start.localeCompare(p.start));
  const out=[ed('visits')?btn('+ 특별 심방 기간 설정',()=>openForm('periods'),'primary'):null,muted('수련회, 야외 프로그램 등을 앞두고 목장별로 전화 심방을 확인할 기간을 만듭니다.'),sel];
  ps.forEach(p=>{const cls=(periodClasses(p).length?periodClasses(p):all).filter(c=>all.includes(c)&&(!mine||mine.includes(c)));
    const rec=s=>D.visits.find(x=>x.id===p.id+'_'+s.id),stu=c=>sortP(people('student').filter(s=>s.active!=='0'&&grade(s)===c));
    const total=cls.reduce((n,c)=>n+stu(c).length,0),done=cls.reduce((n,c)=>n+stu(c).filter(s=>rec(s)?.done==='1').length,0),state=periodState(p);
    out.push(card(el('h2',{},icon('phone'),p.title,el('span',{className:state==='진행 중'?'pct':'muted',style:'margin-left:auto'},state)),muted(`${nice(p.start)} ~ ${nice(p.end)}`),p.note?el('p',{className:'pre'},p.note):null,
      el('div',{className:'bar',style:'grid-template-columns:1fr 70px'},el('div',{className:'track'},el('div',{style:`width:${total?Math.round(done/total*100):0}%`})),el('span',{className:'pct'},`${done}/${total}명`)),
      el('div',{className:'row'},actions('periods',p)),
      cls.map(c=>{const l=stu(c),n=l.filter(s=>rec(s)?.done==='1').length,tn=teachersOf(c);
        return el('details',{className:'card',style:'box-shadow:none',open:n<l.length&&state!=='종료'},el('summary',{},el('span',{},c+(tn.length?' · '+tn.map(x=>x.name).join(', '):'')),el('span',{className:n===l.length&&l.length?'pct':'muted'},`${n}/${l.length}명`)),
          l.map(s=>{const v=rec(s),dn=v?.done==='1',save=ch=>change('saveItem','visits',{id:p.id+'_'+s.id,pid:p.id,date:p.start,sid:s.id,at:today(),done:v?.done||'',note:v?.note||'',...ch}),
            note=el('textarea',{placeholder:'심방 내용',readOnly:!ed('visits'),value:v?.note||'',maxLength:1000,rows:2,style:'min-height:64px','aria-label':p.title+' '+s.name+' 심방 내용',onchange:()=>save({note:note.value.trim()})}),
            b=btn(dn?'✓ 완료':'전화 완료',()=>save({done:dn?'':'1'}),'att');b.setAttribute('aria-pressed',String(dn));b.setAttribute('aria-label',p.title+' '+s.name+' 전화 심방 완료');b.disabled=!ed('visits');
            return el('div',{className:'person'+(dn?' on':''),style:'flex-wrap:wrap;align-items:flex-start;margin-bottom:8px'},el('div',{className:'grow',style:'min-width:200px;display:flex;flex-direction:column;gap:4px'},el('b',{},s.name),
              el('div',{className:'row'},telLink('📞 학생',s.phone),telLink('📞 학부모',s.parent)),note),b)}))}),
      cls.length?null:muted('대상 목장이 없습니다.')))});
  if(!ps.length)out.push(muted('설정한 특별 심방 기간이 없습니다.'));return out}
const vOpen=new Set();
function visits(){if(vMode==='special')return[seg([['regular','정기 심방 (결석)'],['special','특별 심방']],vMode,v=>vMode=v),...specialVisits()];
  const all=absences(),t=people('teacher').find(x=>x.id===vTeacher),mine=t?teacherClasses(t):null;
  const base=all.filter(x=>!mine||mine.includes(grade(x.s))),todo=base.filter(x=>!x.done),over=todo.filter(x=>today()>x.due);
  const shown=base.filter(x=>(vStatus==='todo')!==x.done&&(!vClass||grade(x.s)===vClass));
  const cls=[...new Set(base.map(x=>grade(x.s)))];if(vClass&&!cls.includes(vClass))vClass='';
  const sel=el('select',{'aria-label':'교사',onchange:()=>{vTeacher=sel.value;vClass='';render()}},el('option',{value:''},'전체 교사'),people('teacher').map(x=>el('option',{value:x.id},x.name)));sel.value=vTeacher;if(isTeacherRole())sel.hidden=true;
  const out=[seg([['regular','정기 심방 (결석)'],['special','특별 심방']],vMode,v=>vMode=v),el('div',{className:'stats'},stat('phone','심방 대기',todo.length,'건','#2459d6','#eaf0ff'),stat('x','기한 지남',over.length,'건','#c93455','#fdebf0'),stat('ok','심방 완료',base.length-todo.length,'건','#1f9254','#e6f7ee'),stat('people','결석 학생',new Set(base.map(x=>x.s.id)).size,'명','#6c2bc7','#f1eaff')),
    muted('한 주 결석한 학생은 다음 주일 전까지 전화 심방을 하고 완료를 체크합니다.'),seg([['todo','해야 할 심방'],['done','완료한 심방']],vStatus,v=>vStatus=v),sel,
    el('div',{className:'chips'},['',...cls].map(c=>el('button',{type:'button','aria-pressed':String(vClass===c),onclick:()=>{vClass=c;render()}},c||'전체 목장')))];
  const groups=[...new Set(shown.map(x=>grade(x.s)))];
  groups.forEach(c=>{const rows=shown.filter(x=>grade(x.s)===c).sort((p,q)=>q.d.localeCompare(p.d)||p.s.name.localeCompare(q.s.name,'ko')),tn=teachersOf(c);
    out.push(card(el('h2',{},icon('phone'),c,el('span',{className:'muted',style:'margin-left:auto'},rows.length+'건')),muted(tn.length?'담당 목자(교사): '+tn.map(x=>x.name).join(', '):'담당 목자(교사) 미배정'),
      rows.map(({d,s,v,done,due})=>{const key=d+'_'+s.id,late=!done&&today()>due,save=ch=>change('saveItem','visits',{id:key,date:d,sid:s.id,at:today(),done:v?.done||'',note:v?.note||'',how:v?.how||'',...ch});
        const b=btn(done?'✓ 완료':'전화 완료',()=>save({done:done?'':'1'}),'att');b.setAttribute('aria-pressed',String(done));b.setAttribute('aria-label',s.name+' 전화 심방 완료');b.disabled=!ed('visits');
        let area;
        if(vOpen.has(key)&&ed('visits')){const how=el('select',{'aria-label':'심방 방법'},...['전화','문자','방문','기타'].map(x=>el('option',{value:x},x))),at=el('input',{type:'date','aria-label':'심방한 날',value:v?.at||today()}),
            note=el('textarea',{placeholder:'심방 내용 (통화 내용, 학생 상황, 기도제목 등)',value:v?.note||'',maxLength:1000,rows:4,style:'min-height:96px','aria-label':s.name+' 심방 내용'}),cb=el('input',{type:'checkbox',checked:!done});how.value=v?.how||'전화';
          area=el('div',{className:'card',style:'box-shadow:none;gap:8px;width:100%'},el('div',{className:'row'},el('label',{className:'grow'},'방법',how),el('label',{className:'grow'},'심방한 날',at)),note,el('label',{className:'chk'},cb,'저장하면서 심방 완료로 표시'),
            el('div',{className:'row'},btn('저장',()=>{if(!note.value.trim())return toast('심방 내용을 입력해 주세요.');vOpen.delete(key);save({note:note.value.trim(),how:how.value,at:at.value||today(),done:cb.checked?'1':(v?.done||'')})},'primary'),btn('취소',()=>{vOpen.delete(key);render()})))}
        else area=el('div',{style:'display:flex;flex-direction:column;gap:6px;width:100%'},v?.note?el('div',{className:'vnote'},el('b',{},'📝 '+(v.how||'전화')+' 심방'+(v.at?' · '+short(v.at):'')+(v.by?' · '+v.by:'')),el('p',{className:'pre'},v.note)):null,
            ed('visits')?btn(v?.note?'심방 내용 수정':'심방 내용 작성',()=>{vOpen.add(key);render()},v?.note?'':'primary'):null);
        return el('div',{className:'person'+(done?' on':''),style:'flex-wrap:wrap;align-items:flex-start'},el('div',{className:'grow',style:'min-width:200px;display:flex;flex-direction:column;gap:6px'},
          el('b',{},s.name),el('span',{className:late?'danger':'muted'},`${nice(d)} 결석 · `+(done?'심방 완료'+(v.at?' ('+short(v.at)+')':''):late?'기한 지남 ('+short(due)+')':short(due)+'까지')),
          el('div',{className:'row'},telLink('📞 학생',s.phone),telLink('📞 학부모',s.parent)),area,ed('visits')&&!done?el('button',{type:'button',className:'linkbtn',onclick:()=>{vEx={sid:s.id,reason:''};render();setTimeout(()=>document.querySelector('[aria-label="예외 사유"]')?.scrollIntoView({block:'center'}),60)}},'심방 예외로 등록'):null),b)})));});
  out.push(exceptionCard());
  if(!groups.length)out.push(muted(vStatus==='todo'?'전화 심방할 결석 학생이 없습니다. 🎉':'완료한 심방이 없습니다.'));return out}
let cClass='',reqType='student';
function requestsPage(){const l=D.requests.filter(x=>x.type===reqType&&Object.values(x).join(' ').toLowerCase().includes(query.toLowerCase())).sort((p,q)=>q.date.localeCompare(p.date));
  const s=el('input',{type:'search',placeholder:'검색 (이름, 내용)',value:query,oninput:()=>{query=s.value;render();$('view').querySelector('input[type=search]')?.focus()}});
  return[seg([['student','학생 기도제목'],['teacher','교사 기도제목']],reqType,v=>{reqType=v;query=''}),(ed('requests')?btn('+ 기도제목 등록',()=>openForm('requests'),'primary'):null),s,
    ...(l.length?l.map(x=>card(muted(nice(x.date)),el('h2',{},icon('pray'),x.who||'공동 기도제목'),el('p',{className:'pre'},x.content),el('div',{className:'row'},actions('requests',x)))):[muted(query?'검색 결과가 없습니다.':'등록된 기도제목이 없습니다.')])]}


const F=(k,l,t='text',x={})=>({k,l,t,...x});
const SCHEMA={
 prayers:{name:'대표기도',f:[F('date','날짜','date',{req:1}),F('service','예배','text',{def:'주일예배'}),F('person','기도자','text',{req:1}),F('note','메모')]},
 events:{name:'일정',f:[F('date','날짜','date',{req:1}),F('time','시간','time'),F('title','일정 이름','text',{req:1}),F('place','장소'),F('note','메모','area')]},
 notices:{name:'공지',f:[F('date','날짜','date',{req:1}),F('title','제목','text',{req:1}),F('content','내용','area')]},
 sermons:{name:'설교',f:[F('date','날짜','date',{req:1}),F('title','제목','text',{req:1})]},
 minutes:{name:'회의록',f:[F('date','날짜','date',{req:1}),F('kind','회의 종류','select',{opts:KINDS}),F('content','회의 내용','area')]},

 periods:{name:'특별 심방 기간',f:[F('title','이름 (예: 겨울수련회 심방)','text',{req:1}),F('start','시작일','date',{req:1}),F('end','종료일 (예: 수련회 전날)','date',{req:1}),F('note','메모','area')]},
 requests:{name:'기도제목',f:[F('date','날짜','date',{req:1}),F('content','기도제목','area',{req:1})]},
 contact:{name:'연락처',f:[F('school','학교 (예: 중흥초등학교)'),F('phone','학생 전화번호','tel'),F('parent','학부모 전화번호','tel'),F('address','주소'),F('birth','생년월일 (예: 2012-03-04)'),F('memo','비고')]},
 assign:{name:'목장 배정',f:[]},
 person:{name:'명단',f:[F('dept','학교급 (교사는 비워 두기)','select',{opts:['',...DEPTS]}),F('name','이름','text',{req:1}),F('cls','학년 또는 목장 (예: 2학년)'),F('school','학교 (학생만)'),F('phone','학생 전화번호','tel'),F('parent','학부모 전화번호','tel'),F('address','주소'),F('birth','생년월일 (예: 2012-03-04)'),F('memo','비고')]},
 swap:{name:'순서 바꾸기',f:[]}
};
function openForm(n,item){history.pushState({page,form:1},'','#'+(page==='home'?'':page));const d={};SCHEMA[n].f.forEach(f=>d[f.k]=f.def||(f.opts?f.opts[0]:''));d.date=n==='prayers'||n==='sermons'?nextSunday():n==='events'?day:today();if(n==='periods'){d.start=today();d.end=add(today(),7)}if(n==='requests'){d.type=reqType;d.who=''}form={n,item:item?{...item}:d};ready=null;render();scrollTo(0,0)}
function formView(){const{n,item}=form,S=SCHEMA[n],inp={};
  const fields=S.f.map(f=>{const i=f.t==='area'?el('textarea'):f.t==='select'?el('select',{},f.opts.map(o=>el('option',{value:o},o||'선택 안 함'))):el('input',{type:f.t});i.value=item[f.k]||(f.opts?f.opts[0]:'');if(f.req)i.required=true;inp[f.k]=i;return el('label',{},f.l,i)});
  let pass=null,custom=null;
  if(n==='minutes'){const tchs=people('teacher').filter(s=>s.active!=='0'),have=new Set(String(item.attendees||'').split('|').filter(Boolean));
    const boxes=tchs.map(t=>{const cb=el('input',{type:'checkbox',value:t.name,checked:have.has(t.name)});return[cb,el('label',{style:'flex-direction:row;gap:10px;align-items:center;font-size:16px;color:var(--ink)'},cb,t.name)]});
    let tasks=[];try{tasks=JSON.parse(item.tasks||'[]')}catch(e){}
    const names=[...new Set([...tchs.map(t=>t.name),...tasks.map(t=>t.who).filter(Boolean)])],rows=[],list=el('div',{style:'display:flex;flex-direction:column;gap:10px'});
    const addRow=t=>{const tx=el('input',{type:'text',placeholder:'해야 할 일','aria-label':'할 일',value:t.t||''}),du=el('input',{type:'date','aria-label':'기한',value:t.due||''}),wh=el('select',{'aria-label':'담당자'},el('option',{value:''},'담당자 선택'),...names.map(x=>el('option',{value:x},x)));wh.value=t.who||'';
      const box=el('div',{className:'card',style:'box-shadow:none;gap:8px'},tx,el('div',{className:'row'},el('label',{className:'grow'},'기한',du),el('label',{className:'grow'},'담당자',wh)),btn('이 일 삭제',()=>{rows.splice(rows.indexOf(o),1);box.remove()}));const o={tx,du,wh};rows.push(o);list.append(box)};
    tasks.forEach(addRow);
    fields.push(el('div',{className:'card',style:'box-shadow:none;gap:6px'},el('b',{},'참석자 (교사 명단에서 체크)'),...(boxes.length?boxes.map(b=>b[1]):[muted('등록된 교사가 없습니다.')])),
      el('div',{className:'card',style:'box-shadow:none;gap:8px'},el('b',{},'기한까지 해야 할 일'),list,btn('+ 할 일 추가',()=>addRow({}))));
    custom=()=>({attendees:boxes.filter(b=>b[0].checked).map(b=>b[0].value).join('|'),tasks:JSON.stringify(rows.map(o=>({t:o.tx.value.trim(),due:o.du.value,who:o.wh.value})).filter(t=>t.t))})}
  if(n==='contact')fields.unshift(el('p',{},el('b',{},item.name),'  '+grade(item)));
  if(n==='periods'){const sel=new Set(String(item.classes||'').split('|').filter(Boolean)),boxes=classList().map(c=>{const cb=el('input',{type:'checkbox',value:c,checked:sel.has(c)});return[cb,el('label',{style:'flex-direction:row;gap:10px;align-items:center;font-size:16px;color:var(--ink)'},cb,c)]});
    fields.push(el('p',{},el('b',{},'대상 목장'),' (아무것도 선택하지 않으면 모든 목장)'),...boxes.map(b=>b[1]));custom=()=>({classes:boxes.filter(b=>b[0].checked).map(b=>b[0].value).join('|')})}
  if(n==='requests'){const who=el('select',{'aria-label':'대상'},el('option',{value:''},'(전체 · 공동)'),...[...new Set([...people(item.type).filter(s=>s.active!=='0'&&(item.type==='teacher'?!isTeacherRole()||s.id===ME.pid:mineStu(s))).map(s=>s.name),...(item.who?[item.who]:[])])].map(x=>el('option',{value:x},x)));who.value=item.who||'';
    fields.unshift(el('p',{},el('b',{},item.type==='teacher'?'교사 기도제목':'학생 기도제목')),el('label',{},'대상',who));custom=()=>({who:who.value,type:item.type})}
  if(n==='swap'){const others=D.prayers.filter(p=>p.id!==item.id&&p.date>=today()).sort((a,b)=>a.date.localeCompare(b.date)),sel=el('select',{'aria-label':'바꿀 날짜'},others.map(p=>el('option',{value:p.date},nice(p.date)+' · '+p.person)));
    fields.push(el('p',{},el('b',{},nice(item.date)+' · '+item.person),' 님과 기도 순서를 서로 바꿉니다.'),others.length?el('label',{},'바꿀 상대',sel):muted('바꿀 수 있는 다른 날짜의 기도자가 없습니다.'));custom=()=>({other:others.length?sel.value:''})}
  if(n==='assign'){const cur_=new Set(String(item.assign||'').split('|').filter(Boolean)),boxes=classList().map(c=>{const cb=el('input',{type:'checkbox',value:c,checked:cur_.has(c)});return[cb,el('label',{style:'flex-direction:row;gap:10px;align-items:center;font-size:16px;color:var(--ink)'},cb,c)]});
    fields.push(el('p',{},el('b',{},item.name),' 선생님이 맡을 목장을 모두 고르세요.'),...(boxes.length?boxes.map(b=>b[1]):[muted('등록된 목장이 없습니다.')]));custom=()=>({assign:boxes.filter(b=>b[0].checked).map(b=>b[0].value).join('|')})}
  if(n==='sermons'){const m=String(item.passage||'').match(/^(.+?) (\d+):(\d+)(?:-(\d+))?$/),bi=m?BIBLE.findIndex(b=>b[0]===m[1]):-1;
    const bk=el('select',{'aria-label':'성경 제목'},BIBLE.map((b,i)=>el('option',{value:i},b[0]))),ch=el('select',{'aria-label':'장'}),v1=el('select',{'aria-label':'시작 절'}),v2=el('select',{'aria-label':'끝 절'});
    const opts=(s,n_,first)=>{const old=s.value;s.replaceChildren(...(first?[el('option',{value:''},first)]:[]),...Array.from({length:n_},(_,i)=>el('option',{value:i+1},String(i+1))));if([...s.options].some(o=>o.value===old))s.value=old};
    const fillCh=()=>{opts(ch,BIBLE[bk.value][1].length);fillV()},fillV=()=>{opts(v1,BIBLE[bk.value][1][ch.value-1]);opts(v2,BIBLE[bk.value][1][ch.value-1],'끝 절 (선택)')};
    bk.value=bi<0?0:bi;opts(ch,BIBLE[bk.value][1].length);if(m)ch.value=m[2];fillV();if(m){v1.value=m[3];v2.value=m[4]||''}
    bk.onchange=()=>{ch.value=1;fillCh()};ch.onchange=fillV;
    pass=()=>{const a1=+v1.value,b1=v2.value?+v2.value:0;if(b1&&b1<a1)throw new Error('끝 절은 시작 절보다 뒤여야 합니다.');return `${BIBLE[bk.value][0]} ${ch.value}:${a1}`+(b1&&b1!==a1?'-'+b1:'')};
    fields.push(el('div',{className:'card',style:'box-shadow:none;gap:6px'},el('b',{},'성경 본문'),bk,el('div',{className:'row'},el('label',{className:'grow'},'장',ch),el('label',{className:'grow'},'시작 절',v1),el('label',{className:'grow'},'끝 절',v2)),bibleBtn(pass),muted('개역개정 본문은 대한성서공회 사이트에서 열립니다.')))}
  const file=n==='sermons'?el('input',{type:'file'}):n==='notices'?el('input',{type:'file',accept:'application/pdf,.pdf'}):null;if(file)fields.push(el('div',{className:'fld'},el('span',{className:'muted'},(n==='notices'?'PDF 파일 첨부 (30MB 이하)':'첨부 파일 (PPT, PDF, 문서, 이미지 등 · 30MB 이하)')+(item.fileId?' · 새로 고르면 교체':'')),pick(file,'파일 선택하기','file')));
  const save=el('button',{className:'primary grow'},'저장');
  const f=el('form',{className:'card'},el('h2',{},n==='swap'?'기도 순서 바꾸기':S.name+(item.id?' 수정':' 등록')),fields,el('div',{className:'row'},save,btn('취소',()=>{form=null;render()})));
  f.onsubmit=async e=>{e.preventDefault();const out={id:item.id||uid()};for(const k in inp)out[k]=inp[k].value.trim();
    if(pass){try{out.passage=pass()}catch(err){return toast(err.message)}}
    if(n==='contact'){form=null;return change('updatePerson',item.id,{school:out.school,phone:out.phone,parent:out.parent,address:out.address,birth:out.birth,memo:out.memo})}
    if(n==='swap'){const o=custom().other;form=null;if(!o){render();return toast('바꿀 날짜를 고르세요.')}return change('swapPrayers',item.date,o)}
    if(n==='assign'){form=null;return change('updatePerson',item.id,custom())}
    if(n==='periods'&&out.end<out.start)return toast('종료일은 시작일보다 뒤여야 합니다.');
    if(custom&&n!=='assign')Object.assign(out,custom());
    if(n==='person'){form=null;return change('addPerson',{...out,type:out.dept?'student':'teacher'})}
    const x=file?.files[0];
    if(!x){form=null;return change('saveItem',n,out)}
    if(x.size>30*1024*1024)return toast('30MB가 넘는 파일은 올릴 수 없습니다.');
    save.disabled=true;
    try{out.file={name:x.name,type:x.type,data:await b64(x)};const r=await call('saveItem',n,out);put(n,r);keep();cset('file:'+r.fileId,{name:x.name,blob:x});form=null;render();toast('저장했습니다.')}
    catch(err){save.disabled=false;toast(err.message)}};
  return[f]}
const actions=(n,x)=>ed(n==='events'?'cal':n==='periods'?'visits':n)?[btn('수정',()=>openForm(n,x)),twice('삭제',()=>change('deleteItem',n,x.id))]:[];
function searchList(n,draw){const box=el('div',{style:'display:flex;flex-direction:column;gap:12px'});
  const fill=()=>{const l=D[n].filter(x=>Object.values(x).join(' ').toLowerCase().includes(query.toLowerCase())).sort((a,b)=>b.date.localeCompare(a.date));box.replaceChildren(...(l.length?draw(l):[muted(query?'검색 결과가 없습니다.':'아직 등록한 내용이 없습니다.')]))};
  const s=el('input',{type:'search',placeholder:'검색',value:query,oninput:()=>{query=s.value;fill()}});fill();return[ed(n)?btn('+ '+SCHEMA[n].name+' 등록',()=>openForm(n),'primary'):null,s,box]}
const noticeCard=x=>card(muted(nice(x.date)),el('h2',{},x.title),x.content?el('p',{className:'pre'},x.content):null,el('div',{className:'row'},x.fileId?dlBtn(x.note||'PDF 보기',()=>fetchFile('notices',x.fileId),'primary'):null,actions('notices',x)));
const notices=()=>searchList('notices',l=>l.map(noticeCard));
const sermons=()=>searchList('sermons',l=>l.map(x=>card(muted(nice(x.date)),el('h2',{},x.title),el('p',{},'📖 '+x.passage),bibleBtn(x.passage),
  el('div',{className:'row'},x.fileId?dlBtn(x.note||'첨부 파일',()=>fetchFile('sermons',x.fileId),'primary'):null,x.url?el('a',{href:x.url,target:'_blank',rel:'noopener'},'링크 열기'):null,actions('sermons',x)))));
const prayerOrder=l=>{const t=today();return[...l.filter(x=>x.date>=t).sort((a,b)=>a.date.localeCompare(b.date)),...l.filter(x=>x.date<t).sort((a,b)=>b.date.localeCompare(a.date))]};
const prayers=()=>searchList('prayers',l=>prayerOrder(l).map(x=>card(muted(nice(x.date)),el('h2',{},x.person),muted([x.service,x.note].filter(Boolean).join(' · ')),el('div',{className:'row'},ed('prayers')&&x.date>=today()?btn('순서 바꾸기',()=>openForm('swap',x)):null,actions('prayers',x)))));
function minuteCard(x){let tasks=[];try{tasks=JSON.parse(x.tasks||'[]')}catch(e){}const att=String(x.attendees||'').split('|').filter(Boolean);
  return el('details',{className:'card'},el('summary',{},el('span',{},x.title||kindOf(x)+' 회의록'),el('span',{className:'muted'},kindOf(x)+' · '+x.date)),
  muted([x.writer&&'서기 '+x.writer,x.students&&'학생 '+x.students+'명',x.teachers&&'교사 '+x.teachers+'명',x.offering&&'헌금 '+Number(x.offering).toLocaleString()+'원'].filter(Boolean).join(' · ')),el('p',{className:'pre'},x.content||''),att.length?el('p',{},el('b',{},'참석 '+att.length+'명 '),att.join(', ')):null,
  tasks.length?el('div',{},el('b',{},'해야 할 일'),...tasks.map(t=>el('p',{},'☐ '+t.t,muted([t.who&&'담당 '+t.who,t.due&&'기한 '+nice(t.due)].filter(Boolean).join(' · '))))):null,el('div',{className:'row'},actions('minutes',x)))}
function minutes(){const[add_,s,box]=searchList('minutes',l=>{const f=l.filter(x=>!minuteKind||kindOf(x)===minuteKind);const key=x=>minuteView==='date'?x.date:kindOf(x);
    const keys=[...new Set(f.map(key))];if(minuteView==='kind')keys.sort((a,b)=>[...KINDS,OLD].indexOf(a)-[...KINDS,OLD].indexOf(b));
    return keys.length?keys.flatMap(k=>[el('h3',{className:'group'},minuteView==='date'?nice(k):k,el('span',{className:'muted'},f.filter(x=>key(x)===k).length+'건')),...f.filter(x=>key(x)===k).map(minuteCard)]):[muted('해당하는 기록이 없습니다.')]});
  return[add_,seg([['date','날짜별'],['kind','회의 종류별']],minuteView,v=>minuteView=v),el('div',{className:'chips'},['',...KINDS,...(D.minutes.some(x=>kindOf(x)===OLD)?[OLD]:[])].map(k=>el('button',{type:'button','aria-pressed':String(minuteKind===k),onclick:()=>{minuteKind=k;render()}},k||'전체'))),s,box]}

/* ---------- 찬양악보 ---------- */
let scoreDate=null,uploading=false;
const sheetsOf=d=>D.scores.filter(s=>s.date===d).sort((a,b)=>+a.seq-+b.seq||a.name.localeCompare(b.name,'ko',{numeric:true}));
const urls=new Map();
function lazyImg(kind,id,alt){const img=el('img',{alt});if(urls.has(id))img.src=urls.get(id);else queue(async()=>{if(!urls.has(id)){const f=await getFile(kind,id);urls.set(id,URL.createObjectURL(f.blob))}img.src=urls.get(id)});return img}
let q=Promise.resolve();const queue=job=>q=q.then(job).catch(()=>{});
async function pages(d){const out=[];for(const s of sheetsOf(d)){const f=await getFile('scores',s.fileId);out.push(await toJpeg(f.blob,2200,.9))}return out}
const pdfs=new Map();
async function pdfButton(d,b){try{b.disabled=true;const key=sheetsOf(d).map(s=>s.id).join();let blob=pdfs.get(key);if(!blob){blob=await makePdf(await pages(d));pdfs.set(key,blob)}
    const name=`찬양악보_${d}.pdf`;if(ready)URL.revokeObjectURL(ready.url);ready={name,blob,url:URL.createObjectURL(blob),page};render();saveBlob(blob,name);scrollTo(0,0)}catch(e){b.disabled=false;toast(e.message)}}
async function printDay(d,b){try{b.disabled=true;const imgs=(await pages(d)).map(p=>el('img',{src:URL.createObjectURL(p.blob)}));$('print').replaceChildren(...imgs);await Promise.all(imgs.map(i=>i.decode()));b.disabled=false;print()}catch(e){b.disabled=false;toast(e.message)}}
async function addScores(date,files){if(uploading)return;uploading=true;render();let fail=[];
  let seq=Math.max(0,...sheetsOf(date).map(s=>+s.seq));
  for(const f of [...files].sort((a,b)=>a.name.localeCompare(b.name,'ko',{numeric:true}))){try{if(!/^image\/(jpeg|png)$/.test(f.type))throw new Error('JPG, PNG만 가능');
      const j=await toJpeg(f,2200,.9),name=f.name.replace(/\.\w+$/,'')+'.jpg';
      const r=await call('addScore',{id:uid(),date,seq:++seq,file:{name,type:'image/jpeg',data:await b64(j.blob)}});await cset('file:'+r.fileId,{name,blob:j.blob});put('scores',r);keep();render()}
    catch(e){fail.push(f.name+' ('+e.message+')')}}
  uploading=false;render();toast(fail.length?'올리지 못한 파일: '+fail.join(', '):'악보를 올렸습니다.')}
function scores(){if(scoreDate===null)scoreDate=nextSunday();
  const date=el('input',{type:'date',value:scoreDate,onchange:()=>{if(date.value){scoreDate=date.value;render()}}});
  const file=el('input',{type:'file',accept:'image/jpeg,image/png',multiple:true,disabled:uploading,onchange:()=>addScores(date.value,file.files)}),dropScores=fs=>addScores(date.value,fs);
  const dates=[...new Set(D.scores.map(s=>s.date))].sort().reverse();
  return[ed('scores')?card(h2('music','악보 올리기'),el('label',{},'예배 날짜',date),el('div',{className:'fld'},el('span',{className:'muted'},'JPG · PNG (여러 장 선택, 파일 이름 순서대로 묶입니다)'),pick(file,'악보 파일 선택하기','music',dropScores))):null,
    ...dates.map(d=>{const l=sheetsOf(d),pdf=btn('PDF 저장',()=>pdfButton(d,pdf),'primary'),pr=btn('출력',()=>printDay(d,pr));
      return card(el('div',{className:'row'},el('h2',{className:'grow'},nice(d)),muted(l.length+'장')),el('div',{className:'row'},pdf,pr),
        el('div',{className:'atab'},l.map((s,k)=>el('div',{style:'display:flex;flex-direction:column;gap:4px'},el('button',{type:'button',className:'tile','aria-label':s.name,onclick:()=>fetchFile('scores',s.fileId)},lazyImg('scores',s.fileId,s.name)),
          el('div',{className:'muted',style:'text-align:center'},(k+1)+'쪽'),(ed('scores')?twice('삭제',()=>change('deleteItem','scores',s.id)):null)))),
        (ed('scores')?el('div',{className:'row'},twice('이 날 악보 전체 삭제',()=>l.forEach(s=>change('deleteItem','scores',s.id)))):null))}),
    dates.length?null:muted('올린 악보가 없습니다.')]}

const bdayEvents=years=>{const out=[];for(const y of years)for(const b of D.bdays||[])out.push({id:'bd:'+b.n+y,bday:1,date:y+'-'+b.m,title:'🎂 '+b.n+' 생일',time:'',place:'',note:''});return out};
const allEvents=(extra=[])=>{const y=+today().slice(0,4);return[...D.events,...bdayEvents([...new Set([y,y+1,...extra])])]};
function calendar(){const[y,m]=month.split('-').map(Number),first=new Date(y,m-1,1).getDay(),last=new Date(y,m,0).getDate();
  const move=n=>{month=iso(new Date(y,m-1+n,1)).slice(0,7);day=month+'-01';render()};
  const cells=[...'일월화수목금토'].map(w=>el('div',{className:'muted'},w));for(let i=0;i<first;i++)cells.push(el('div'));
  for(let i=1;i<=last;i++){const k=month+'-'+pad(i);cells.push(el('button',{type:'button',className:(k===day?'on ':'')+((first+i-1)%7===0||HOL[k]?'sun':''),onclick:()=>{day=k;render()}},String(i),el('i',{},allEvents([y]).some(e=>e.date===k)?'●':k===today()?'오늘':'')))}
  const l=allEvents([y]).filter(e=>e.date===day).sort((a,b)=>(a.time||'').localeCompare(b.time||''));
  return[card(el('div',{className:'row'},btn('‹',()=>move(-1)),el('h2',{className:'grow',style:'justify-content:center'},`${y}년 ${m}월`),btn('›',()=>move(1))),el('div',{className:'cal'},cells)),
    (()=>{const mh=Object.entries(HOL).filter(([k])=>k.startsWith(month));return mh.length?muted('공휴일: '+mh.map(([k,n])=>`${+k.slice(8)}일 ${n}`).join(' · ')):null})(),
    el('h3',{},nice(day)),HOL[day]?el('p',{},el('span',{className:'pct',style:'padding:3px 10px;color:#c93455;background:#fdebf0'},'공휴일'),'  '+HOL[day]):null,...(l.length?l.map(x=>card(el('h2',{},x.title),muted([x.time,x.place].filter(Boolean).join(' · ')),el('p',{className:'pre'},x.note||''),x.bday?null:el('div',{className:'row'},actions('events',x)))):[muted('일정이 없습니다.')]),(ed('cal')?btn('+ 이 날 일정 등록',()=>openForm('events'),'primary'):null)]}

/* ---------- 자료실 · 사진 : 저장해 둔 목록을 먼저 보여주고 뒤에서 새로고침 ---------- */
let uploadTarget=null;
const drive={files:{path:[],list:{},shown:0},ppt:{path:[],list:{},shown:0},photos:{path:[],list:{},shown:18}};
const cur=k=>drive[k].path.at(-1)?.id||'';
async function openFolder(k){const id=cur(k),S=drive[k],key=`dir:${k}:${id}`;
  if(!S.list[id]){const c=await cget(key);if(c){S.list[id]=c;if(page===k&&!form)render()}}
  try{const r=await call('listFolder',k,id);S.list[id]=r;cset(key,r);if(page===k&&!typing())render();if(k==='photos')loadThumbs()}catch(e){toast(e.message)}}
let thumbing=false;
async function loadThumbs(){if(thumbing)return;thumbing=true;
  try{for(;;){const S=drive.photos,l=S.list[cur('photos')];if(!l)break;const need=[];for(const f of [...l.folders.filter(x=>x.cover).map(x=>({id:x.cover})),...l.files.slice(0,S.shown)]){if(await cget('th:'+f.id)===undefined)need.push(f.id)}
    if(!need.length)break;const r=await call('thumbs',need.slice(0,12));for(const i of need.slice(0,12))await cset('th:'+i,r[i]||'');if(page==='photos'&&!typing())render()}}catch(e){}thumbing=false}
let tree=[];
async function loadTree(){const c=await cget('tree');if(c&&!tree.length){tree=c;if(page==='photos'&&!typing())render()}try{tree=await call('folderTree');cset('tree',tree);if(page==='photos'&&!typing())render()}catch(e){}}
async function newFolder(name,parent){name=name.trim();if(!name)return toast('폴더 이름을 입력해 주세요.');
  try{const r=await call('createFolder',parent||'',name);uploadTarget=r.id;await loadTree();await openFolder('photos');toast(`'${r.name}' 폴더를 만들었습니다.`);render()}catch(e){toast(e.message)}}
async function removeFolder(f){try{await call('deleteFolder',f.id);if(uploadTarget===f.id)uploadTarget=null;toast(`'${f.name}' 앨범을 삭제했습니다.`);await loadTree();await openFolder('photos');render()}catch(e){toast(e.message)}}
async function uploadPhotos(files,original,id){if(uploading)return;uploading=true;render();const fail=[];
  for(const f of files){try{let p={blob:f,type:f.type,name:f.name};if(!original){try{const j=await toJpeg(f,2560,.85);if(j.blob.size<f.size)p={blob:j.blob,type:'image/jpeg',name:f.name.replace(/\.\w+$/,'')+'.jpg'}}catch(e){}}
      await call('uploadPhoto',id,{name:p.name,type:p.type,data:await b64(p.blob)})}catch(e){fail.push(f.name+' ('+e.message+')')}}
  uploading=false;render();await openFolder('photos');loadTree();toast(fail.length?'올리지 못한 사진: '+fail.join(', '):files.length+'장을 올렸습니다.')}
async function uploadPpts(files,k='ppt'){if(uploading||!files.length)return;uploading=true;render();const fail=[],id=cur(k);
  for(const x of files){try{if(x.size>50*1024*1024)throw new Error('50MB 초과');await call('uploadPpt',id,{name:x.name,type:x.type,data:await b64(x)},k)}catch(e){fail.push(x.name+' ('+e.message+')')}}
  uploading=false;render();await openFolder(k);toast(fail.length?'올리지 못한 파일: '+fail.join(', '):files.length+'개를 올렸습니다.')}
async function makeFilesFolder(name){name=name.trim();if(!name)return toast('폴더 이름을 입력해 주세요.');
  try{await call('createFolder',cur('files')||'',name,'files');await openFolder('files');toast(`'${name}' 폴더를 만들었습니다.`);render()}catch(e){toast(e.message)}}
async function removeFilesFolder(f){try{await call('deleteFolder',f.id,'files');toast(`'${f.name}' 폴더를 삭제했습니다.`);await openFolder('files');render()}catch(e){toast(e.message)}}
async function removePpt(f,k='ppt'){try{await call('deletePpt',f.id,k);toast(`'${f.name}'을(를) 삭제했습니다.`);await openFolder(k)}catch(e){toast(e.message)}}
function folderView(k){const S=drive[k],l=S.list[cur(k)],out=[];
  if(k==='photos'&&ed('photos')){const w0=uploadTarget===null?cur('photos'):uploadTarget,want=tree.some(t=>t.id===w0)?w0:'',target=folderPick(want,id=>{uploadTarget=id;fpOpen=false;render()});
    const orig=el('input',{type:'checkbox'}),f=el('input',{type:'file',accept:'image/*',multiple:true,disabled:uploading,onchange:()=>uploadPhotos([...f.files],orig.checked,want)}),nm=el('input',{type:'text',placeholder:'새 활동 폴더 이름 (예: 2027 여름성경학교)',maxLength:60,'aria-label':'새 폴더 이름'});
    out.push(card(h2('photo','사진 올리기'),el('div',{className:'fld'},el('span',{className:'muted'},'① 활동 폴더 선택'),target),el('div',{className:'row'},el('div',{className:'grow'},nm),btn('+ 폴더 만들기',()=>newFolder(nm.value,want))),el('div',{className:'fld'},el('span',{className:'muted'},'② 사진 선택 (여러 장 가능)'),pick(f,'사진 선택하기','photo',fs=>uploadPhotos(fs,orig.checked,want))),el('label',{className:'row chk'},orig,el('span',{className:'muted'},'원본 화질로 올리기'))))}
  if(k==='files'&&ed('files')){const nm=el('input',{type:'text',placeholder:'새 폴더 이름',maxLength:60,'aria-label':'새 폴더 이름'});
    out.push(card(h2('folder','폴더 만들기'),muted((S.path.at(-1)?`'${S.path.at(-1).name}' 안에`:'자료실 맨 위에')+' 만들어집니다.'),el('div',{className:'row'},el('div',{className:'grow'},nm),btn('+ 폴더 만들기',()=>makeFilesFolder(nm.value),'primary'))))}
  if((k==='ppt'||k==='files')&&ed(k)){const f=el('input',{type:'file',multiple:true,disabled:uploading,onchange:()=>uploadPpts([...f.files],k)});
    out.push(card(h2(k==='ppt'?'slides':'folder',k==='ppt'?'PPT 올리기':'자료 올리기'),pick(f,'파일 선택하기','file',fs=>uploadPpts(fs,k))))}
  if(S.path.length)out.push(btn('‹ 상위 폴더 ('+S.path.at(-1).name+')',()=>{S.path.pop();uploadTarget=null;render();openFolder(k)}));
  if(!l)return out;
  if(k==='photos'&&l.folders.length)out.push(el('h3',{className:'group'},'활동 앨범',el('span',{className:'muted'},l.folders.length+'개')));
  if(k==='photos')out.push(el('div',{className:'albums'},l.folders.map(f=>{const open=()=>{S.path.push(f);uploadTarget=null;render();openFolder(k)},
      face=el('button',{type:'button',className:'cover','aria-label':f.name+' 앨범 열기',onclick:open},el('span',{className:'back b2'}),el('span',{className:'back b1'}),el('span',{className:'front'},icon('photo')));
    if(f.cover)cget('th:'+f.cover).then(t=>{if(t){const im=el('img',{src:t,alt:''});face.querySelector('.front').replaceChildren(im)}});
    return el('div',{className:'album'},face,el('b',{className:'aname'},f.name),ed('photos')?twice('앨범 삭제',()=>removeFolder(f)):null)})));
  else l.folders.forEach(f=>{const fr=el('button',{type:'button',className:'frow',onclick:()=>{S.path.push(f);uploadTarget=null;render();openFolder(k)}},el('span',{className:'ftile'},icon('folder')),el('b',{className:'grow'},f.name),el('span',{className:'muted'},'›'));out.push(k==='files'&&ed('files')?el('div',{className:'row',style:'align-items:center'},el('div',{className:'grow'},fr),twice('삭제',()=>removeFilesFolder(f))):fr)});
  if(k==='photos'&&l.folders.length&&l.files.length)out.push(el('h3',{className:'group'},S.path.length?'이 활동의 사진':'분류 없는 사진'));
  if(k!=='photos')l.files.forEach(f=>{const b=dlBtn(`${f.name} (${f.size>1048576?(f.size/1048576).toFixed(1)+'MB':Math.ceil(f.size/1024)+'KB'})`,()=>fetchFile(k,f.id),'file');out.push((k==='ppt'||k==='files')&&ed(k)?el('div',{className:'row'},el('div',{className:'grow'},b),twice('삭제',()=>removePpt(f,k))):b)});
  else{out.push(el('div',{className:'grid'},l.files.slice(0,S.shown).map(f=>{const b=el('button',{type:'button',className:'tile','aria-label':f.name,onclick:()=>fetchFile(k,f.id)});cget('th:'+f.id).then(t=>b.append(t?el('img',{src:t,alt:f.name}):f.name));return b})));
    if(l.files.length>S.shown)out.push(btn('사진 더 보기',()=>{S.shown+=18;render();loadThumbs()}))}
  if(!l.files.length&&!l.folders.length)out.push(muted('폴더가 비어 있습니다.'));return out}
const SHARE_TEXT=()=>{const u=location.origin+location.pathname;return `📱중흥교회 교육부 앱📱

🔗 ${u}

⭕ 앱 설치 방법

✨ 안드로이드 (크롬)
1. 위 링크를 크롬으로 엽니다.
2. 오른쪽 위 ⋮ 메뉴 → "홈 화면에 추가" 또는 "앱 설치"를 누릅니다.
3. 홈 화면에 생긴 아이콘으로 실행합니다.

🍎 아이폰 (사파리)
1. 위 링크를 사파리로 엽니다. (카카오톡 안에서 열렸다면 우측 하단 ⋯ → "다른 브라우저로 열기" → Safari)
2. 아래 가운데 공유 버튼(네모에 위쪽 화살표)을 누릅니다.
3. "홈 화면에 추가" → "추가"를 누릅니다.
4. 홈 화면에 생긴 아이콘으로 실행합니다.

💻 컴퓨터 (크롬·엣지)
1. 위 링크를 크롬 또는 엣지로 엽니다.
2. 주소창 오른쪽 끝의 설치 아이콘(모니터에 아래 화살표)을 누르고 "설치"를 누릅니다.
   (보이지 않으면 오른쪽 위 ⋮ 메뉴 → "저장 및 공유" → "앱으로 설치" / 엣지는 ⋯ → "앱" → "이 사이트를 앱으로 설치")
3. 바탕화면·시작 메뉴에 생긴 아이콘으로 실행합니다.
   ※ 맥 사파리는 파일 → "Dock에 추가"를 누릅니다.

⚠️처음 열면 구글 계정으로 로그인하고, 관리자 승인 후 사용할 수 있습니다.`};
let shareOpen=false;
async function copyShare(){const text=SHARE_TEXT();try{await navigator.clipboard.writeText(text);toast('안내 글을 복사했습니다. 카톡 등에 붙여넣기 하세요.')}catch(e){const t=document.querySelector('#view textarea.sharebox');if(t){t.focus();t.select();try{document.execCommand('copy');toast('안내 글을 복사했습니다.');return}catch(x){}}toast('아래 글을 직접 선택해 복사하세요.')}}
async function shareApp(){const text=SHARE_TEXT();
  if(navigator.share&&matchMedia('(pointer:coarse)').matches){try{await navigator.share({title:'중흥교회 교육부 앱',text});return}catch(e){if(e&&e.name==='AbortError')return}}
  shareOpen=true;render();copyShare()}
const shareBox=()=>shareOpen?el('div',{className:'fld'},el('textarea',{className:'sharebox',readOnly:true,rows:12,'aria-label':'공유할 안내 글',value:SHARE_TEXT(),onfocus:e=>e.target.select()}),el('div',{className:'row'},btn('안내 글 복사',copyShare,'primary'),btn('닫기',()=>{shareOpen=false;render()}))):null;
function settings(){return[card(h2('gear','설정'),ME?el('p',{},el('b',{},ME.name),'  '+ME.email+' · '+(ME.admin?'관리자':ROLE_LABEL[ME.role]||'')+(ME.person&&ME.person!==ME.name?' ('+ME.person+')':'')):null,muted(lastSync?'마지막 동기화 '+new Date(lastSync).toLocaleTimeString('ko'):''),outbox.length?muted(`저장 대기 ${outbox.length}건`):null,
  btn('지금 새로고침',async()=>{await sync();render();toast('최신 자료입니다.')},'primary'),btn('앱 링크 공유',shareApp,'primary'),muted('링크와 안드로이드·아이폰 설치 방법이 함께 작성됩니다. PC에서는 안내 글이 복사됩니다.'),shareBox(),muted('이 기기는 로그인이 유지됩니다. 빌린 기기라면 아래를 눌러 주세요.'),twice('이 기기에서 로그아웃',()=>{outbox=[];lock()}))]}

/* ---------- 사용자 관리 (관리자) : 가입 승인 · 구분 · 권한 ---------- */
let USERS=null,usersErr='';
const PERM_ROWS=[['att','출결 체크'],['acct','회계 장부'],['log','누적 기록',1],['visits','전화 심방'],['classes','목장 명단'],['assign','목장 배정'],['roster','전체 명단'],['prayers','대표기도'],['requests','기도제목'],['cal','캘린더'],['notices','공지사항'],['sermons','설교'],['scores','찬양악보'],['minutes','회의록'],['ppt','예배 PPT'],['files','자료실',1],['photos','사진첩']];
const ROLE_NOTE={student:'캘린더 · 기도제목 · 사진첩 보기, 본인 출석 여부만 확인',teacher:'전체 학생 출결 보기 · 자기 목장 출석 체크 · 심방 · 기도제목 · 사진 올리기/삭제, 대표기도 순서 바꾸기, 자료 내려받기, 나머지는 보기만 (연락처·주소는 자기 목장만)',treasurer:'교사 기본 권한 + 회계 장부 작성',clerk:'교사 기본 권한 + 회의록 작성 + 전체 목장 출결 체크 작성',manager:'모든 메뉴 보기 · 수정 (가입 승인 제외)',head:'모든 메뉴 보기 · 수정 (가입 승인 제외)',pastor:'모든 메뉴 보기 · 수정 (가입 승인 제외)'};
async function loadUsers(){try{USERS=await call('listUsers');usersErr=''}catch(e){usersErr=e.message}if(page==='users'&&!typing())render()}
async function saveUser(u,patch,msg){try{await call('setUser',u.email,patch);toast(msg||'저장했습니다.');return true}catch(e){toast(e.message);return false}}
const personOpts=(role,cur)=>{const t=role==='student'?'student':'teacher',sel=el('select',{'aria-label':'연결할 명단'},el('option',{value:''},role==='student'?'(명단에서 본인 선택)':'(연결 안 함)'),...people(t).filter(s=>s.active!=='0').map(s=>el('option',{value:s.id},s.name+(t==='student'?' · '+grade(s):''))));sel.value=cur||'';return sel};
function roleSelect(u,onchange){const r=el('select',{'aria-label':u.name+' 구분'},el('option',{value:''},'구분 선택'),...['student','teacher','treasurer','clerk','head','manager','pastor'].map(k=>el('option',{value:k},ROLE_LABEL[k])));r.value=u.role||'';r.onchange=onchange;return r}
function usersPage(){if(USERS===null&&!usersErr)loadUsers();
  const out=[];
  if(usersErr)return[card(el('b',{className:'danger'},usersErr),btn('다시 불러오기',()=>{usersErr='';USERS=null;render()}))];
  if(USERS===null)return[muted('불러오는 중…')];
  const reload=async()=>{await loadUsers();sync()};
  const pend=USERS.filter(u=>u.status==='pending'),rest=USERS.filter(u=>u.status!=='pending').sort((a,b)=>(b.admin?1:0)-(a.admin?1:0)||(a.name||'').localeCompare(b.name||'','ko'));
  out.push(sec('check','가입 승인 대기 ('+pend.length+'명)'));
  if(!pend.length)out.push(muted('승인을 기다리는 사람이 없습니다.'));
  pend.forEach(u=>{let role='',pidSel=personOpts('teacher','');
    const box=el('div',{style:'display:flex;flex-direction:column;gap:8px'}),note=muted('구분을 고르면 기본 권한이 정해집니다.');
    const rs=roleSelect(u,()=>{role=rs.value;const m=people(role==='student'?'student':'teacher').find(x=>x.name===u.name);pidSel=personOpts(role||'teacher',m?m.id:'');pw.replaceChildren(el('label',{},role==='student'?'명단에서 본인':'명단의 내 이름 (자기 목장 배정이 연결됩니다)',pidSel));note.textContent=ROLE_NOTE[role]||'구분을 고르면 기본 권한이 정해집니다.'}),pw=el('div',{});
    out.push(ucard(el('h2',{},u.name||u.email),muted(u.email+' · 가입 '+(u.created||'')),el('label',{},'구분',rs),pw,note,el('div',{className:'row'},
      btn('승인',async()=>{if(!role)return toast('구분을 먼저 고르세요.');if(await saveUser(u,{role,pid:pidSel.value,approve:true},'승인했습니다.'))reload()},'primary'),
      twice('거절(삭제)',async()=>{try{await call('deleteUser',u.email);toast('삭제했습니다.');reload()}catch(e){toast(e.message)}}))))});
  out.push(sec('people','사용자 ('+rest.length+'명)'));
  rest.forEach(u=>{const off=u.status==='off',role0=u.role;
    const sels=PERM_ROWS.map(([k,t,viewOnly])=>{const sel=el('select',{'aria-label':u.name+' '+t,disabled:u.admin||off},
        el('option',{value:''},'권한 없음'),el('option',{value:'view'},k==='att'?'전체 학생 보기':'보기'),k==='att'?el('option',{value:'own'},'전체 학생 보기 + 담당 학생 수정'):k==='classes'?el('option',{value:'own'},'보기 + 담당 학생 수정'):null,viewOnly?null:el('option',{value:'edit'},k==='att'?'전체 학생 보기 + 수정':'보기 + 수정'));
      sel.value=u.admin?(viewOnly?'view':'edit'):(u.perms[k]||'');
      sel.onchange=()=>{if(sel.value)u.perms[k]=sel.value;else delete u.perms[k];saveUser(u,{perms:u.perms})};
      return el('label',k==='att'?{style:'grid-column:1/-1'}:{},t,sel)});
    const setAll=(v,label)=>btn(label,async()=>{u.perms={};if(v)PERM_ROWS.forEach(([k,,vo])=>u.perms[k]=vo?'view':v);if(await saveUser(u,{perms:u.perms}))render()});
    let rsel=null,psel=null;
    const idRow=u.admin?null:(()=>{const r=roleSelect(u,async()=>{if(!r.value)return;const kindChanged=(r.value==='student')!==(role0==='student');psel=personOpts(r.value,kindChanged?'':u.pid);pw.replaceChildren(psel);
        if(r.value!==role0&&await saveUser(u,{role:r.value,pid:psel.value},ROLE_LABEL[r.value]+'(으)로 바꾸고 기본 권한을 적용했습니다.'))reload()}),pw=el('div',{},psel=personOpts(role0||'teacher',u.pid));rsel=r;
      return el('div',{style:'display:flex;flex-direction:column;gap:8px'},el('label',{},'구분 (바꾸면 기본 권한이 자동 적용됩니다)',r),el('label',{},'명단의 연결된 사람',pw),
        btn('명단 연결 저장',async()=>{if(!rsel.value)return toast('구분을 고르세요.');if(await saveUser(u,{role:rsel.value,pid:psel.value}))reload()}))})();
    out.push(ucard(
      el('div',{className:'row'},el('h2',{className:'grow'},u.name||u.email),el('span',{className:'pct',style:off?'color:#c93455;background:#fdebf0':''},u.admin?'관리자':off?'사용 중지':(ROLE_LABEL[u.role]||'구분 없음'))),
      muted(u.email+(u.last?' · 마지막 접속 '+u.last.replace('T',' '):'')),
      u.admin?muted('관리자는 모든 메뉴를 보고 수정할 수 있고, 가입 승인과 권한 설정을 합니다.'):idRow,
      u.admin?null:muted('메뉴별 권한 (개별로 바꿀 수 있습니다)'),
      u.admin?null:el('div',{className:'perm'},sels),
      u.admin?null:el('div',{className:'row'},setAll('view','전체 보기'),setAll('edit','전체 수정'),setAll('','모두 해제')),
      u.admin?null:el('div',{className:'row'},
        btn(off?'사용 재개':'사용 중지',async()=>{if(await saveUser(u,{active:off},off?'사용을 재개했습니다.':'사용을 중지했습니다.'))reload()}),
        twice('삭제',async()=>{try{await call('deleteUser',u.email);USERS=USERS.filter(x=>x.email!==u.email);render();toast('삭제했습니다. 다시 로그인하면 승인 대기로 새로 가입됩니다.')}catch(e){toast(e.message)}}))))});
  return out}
const landing=g=>[el('div',{className:'quick',style:'grid-template-columns:repeat(auto-fit,minmax(220px,1fr))'},GROUPS[g].items.filter(i=>allowed(i[0])).map(([k,i,t,s])=>el('button',{type:'button',onclick:()=>go(k)},icon(i),el('b',{},t),el('span',{},s))))];
const VIEWS={notices,acct:acctPage,users:usersPage,worship:()=>landing('worship'),care:()=>landing('care'),members:()=>landing('members'),requests:requestsPage,visits,classes,assign:assignPage,home,att:attendance,myatt,log,roster,prayers,cal:calendar,sermons,scores,minutes,files:()=>folderView('files'),ppt:()=>folderView('ppt'),photos:()=>folderView('photos'),settings};

/* ---------- 로그인 ---------- */
function lock(){token=null;ME=null;USERS=null;ls.set('jh_token',null);ls.set('jh_me',null);ls.set('jh_data',null);ls.set('jh_acct',null);A.data=null;A.fetched=false;A.f=null;A.edit=null;saveBox();D=EMPTY();cclear();urls.clear();for(const k in drive){drive[k].list={};drive[k].path=[]}form=ready=null;page='home';group=null;$('view').replaceChildren();$('app').hidden=true;$('login').hidden=false;initGoogle()}
/* 뒤로가기(안드로이드)·화면 쓸어넘기기(아이폰) = 이전 화면, 새로고침 = 보던 화면 그대로 */
addEventListener('popstate',e=>{if(!token||$('app').hidden)return;const st=e.state||{};form=null;ready=null;go(PAGES[st.page]?st.page:(PAGES[decodeURIComponent(location.hash.slice(1))]?decodeURIComponent(location.hash.slice(1)):'home'),true)});
function enter(){$('login').hidden=true;$('app').hidden=false;{const h=decodeURIComponent(location.hash.slice(1));history.replaceState({page:PAGES[h]?h:'home'},'',location.hash);if(PAGES[h]&&h!=='home'&&allowed(h))go(h,true)}render();sync().then(()=>{render();if(token){if(can('files'))openFolder('files');if(can('ppt'))openFolder('ppt');if(can('photos')){openFolder('photos');loadTree()}}})}
let gReady=false;
function initGoogle(){const box=$('gbtn');if(!box||!$('login'))return;
  if(!window.GOOGLE_CLIENT_ID){$('loginmsg').textContent='config.js에 구글 클라이언트 ID를 넣어 주세요.';return}
  const g=window.google?.accounts?.id;if(!g){setTimeout(initGoogle,300);return}
  if(!gReady){gReady=true;g.initialize({client_id:window.GOOGLE_CLIENT_ID,callback:onGoogle,auto_select:false,use_fedcm_for_prompt:true})}
  box.replaceChildren();g.renderButton(box,{theme:'outline',size:'large',shape:'pill',text:'signin_with',locale:'ko',width:Math.min(300,innerWidth-80)})}
async function onGoogle(r){$('loginmsg').textContent='';
  try{token=await api('loginGoogle',[r.credential]);ls.set('jh_token',token);enter();navigator.storage?.persist?.()}catch(x){token=null;$('loginmsg').textContent=x.message}}
if(token)enter();else{$('login').hidden=false;initGoogle()}
if('serviceWorker'in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js');
