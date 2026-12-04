'use strict';
const $=id=>document.getElementById(id);
const DEPTS=['유치부','초등부','중등부','고등부'];
const KINDS=['교사회의','부장회의','월례회','행사준비회의','임시회의','기타'];
const START='2027-01-03';
const ls={get(k){try{return localStorage.getItem(k)}catch(e){return null}},set(k,v){try{v==null?localStorage.removeItem(k):localStorage.setItem(k,v)}catch(e){}}};
const json=(k,d)=>{try{return JSON.parse(ls.get(k))||d}catch(e){return d}};
const EMPTY=()=>({students:[],attendance:[],prayers:[],events:[],sermons:[],minutes:[],scores:[]});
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
    let r;
    try{r=await (await fetch(window.API_URL,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({fn,args})})).json()}
    catch(e){const x=new Error('인터넷 연결을 확인해 주세요.');x.offline=true;throw x}
    if(!r.ok){if(r.error==='AUTH'){lock();throw new Error('다시 로그인해 주세요.')}throw new Error(r.error)}
    return r.data;
  }finally{if(!quiet&&!--active)$('bar').hidden=true}
}
const call=(fn,...a)=>api(fn,[token,...a]);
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
  if(fn==='deletePerson')D.students=D.students.filter(x=>x.id!==a[0]);}
function put(t,o){const i=D[t].findIndex(x=>x.id===o.id);if(i<0)D[t].push(o);else D[t][i]=o}
const saveBox=()=>ls.set('jh_outbox',JSON.stringify(outbox));
function change(fn,...a){const op=[fn,a];applyOp(op);outbox.push(op);saveBox();keep();render();flush()}
let flushing=false;
async function flush(){if(flushing||!token)return;flushing=true;
  while(outbox.length&&token){const[fn,a]=outbox[0];
    try{const r=await api(fn,[token,...a],true);if(r&&r.warn)toast(r.warn)}
    catch(e){if(e.offline){toast('연결이 끊겨 기기에 보관했습니다. 연결되면 자동으로 저장합니다.');break}if(!token)break;toast('저장하지 못했습니다: '+e.message)}
    outbox.shift();saveBox()}
  flushing=false}
let syncing=false,lastSync=0;
async function sync(){if(syncing||!token)return;syncing=true;
  try{await flush();if(outbox.length)return;const d=await api('getData',[token],true);
    const{warn,...rest}=d;const before=JSON.stringify(D);D={...EMPTY(),...rest};outbox.forEach(applyOp);keep();lastSync=Date.now();
    if(warn)toast(warn);if(before!==JSON.stringify(D)&&!form&&!typing())render()}
  catch(e){if(token&&!e.offline)toast(e.message)}finally{syncing=false}}
const typing=()=>/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)sync()});
addEventListener('online',sync);
setInterval(()=>{if(!document.hidden)sync()},45000);

/* ---------- 도우미 ---------- */
function el(t,p={},...k){const e=document.createElement(t);for(const[a,v]of Object.entries(p)){if(a.startsWith('on'))e[a]=v;else if(a in e&&a!=='list')e[a]=v;else e.setAttribute(a,v)}e.append(...k.flat(Infinity).filter(x=>x!=null&&x!==false));return e}
const ICON={home:'M3 11l9-8 9 8M5 10v10h5v-6h4v6h5V10',check:'M9 11l3 3 8-8M20 12v7a1 1 0 01-1 1H5a1 1 0 01-1-1V5a1 1 0 011-1h10',people:'M9 11a4 4 0 100-8 4 4 0 000 8zM2 21c0-4 3-6 7-6s7 2 7 6M16 4a3.5 3.5 0 010 7M18 15c3 .5 4 3 4 6',
 cal:'M4 5h16v16H4zM4 10h16M8 3v4M16 3v4',book:'M12 6C9 4 6 4 3 5v14c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1zM12 6v14',music:'M9 18V5l11-2v13M9 18a3 3 0 11-6 0 3 3 0 016 0zM20 16a3 3 0 11-6 0 3 3 0 016 0z',
 pen:'M4 20l4-1L19 8l-3-3L5 16zM14 7l3 3',folder:'M3 6h6l2 2h10v11H3z',photo:'M4 5h16v14H4zM8 11a1.5 1.5 0 100-3 1.5 1.5 0 000 3zM20 16l-5-5-8 8',gear:'M12 15a3 3 0 100-6 3 3 0 000 6zM12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2',
 pray:'M12 3v8M12 11l-5 6 3 4 2-4 2 4 3-4zM8 8l-3 8M16 8l3 8',menu:'M4 6h16M4 12h16M4 18h16',x:'M12 21a9 9 0 100-18 9 9 0 000 18zM9 9l6 6M15 9l-6 6',ok:'M12 21a9 9 0 100-18 9 9 0 000 18zM8 12l3 3 5-6',chart:'M4 20V11M10 20V5M16 20v-7M2 20h20'};
const NS='http://www.w3.org/2000/svg';
function svg(t,a={},...k){const e=document.createElementNS(NS,t);for(const[n,v]of Object.entries(a))e.setAttribute(n,v);e.append(...k);return e}
const icon=n=>svg('svg',{viewBox:'0 0 24 24',class:'i','aria-hidden':'true'},svg('path',{d:ICON[n]}));
const card=(...k)=>el('div',{className:'card'},k),muted=t=>el('p',{className:'muted'},t),h2=(i,t)=>el('h2',{},icon(i),t);
const btn=(t,f,c='')=>el('button',{type:'button',onclick:f,className:c},t);
const seg=(opts,cur,set)=>el('div',{className:'seg'},opts.map(([v,t])=>el('button',{type:'button','aria-pressed':String(v===cur),onclick:()=>{set(v);render()}},t)));
const pad=n=>String(n).padStart(2,'0'),iso=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
const today=()=>iso(new Date()),add=(s,n)=>{const d=new Date(s+'T12:00');d.setDate(d.getDate()+n);return iso(d)};
const nice=s=>{const d=new Date(s+'T12:00');return `${d.getFullYear()}년 ${d.getMonth()+1}월 ${d.getDate()}일 (${'일월화수목금토'[d.getDay()]})`};
const nextSunday=()=>add(today(),(7-new Date().getDay())%7);
const lastSunday=()=>{const s=add(today(),-new Date().getDay());return s<START?START:s};
const uid=()=>crypto.randomUUID?crypto.randomUUID():Date.now().toString(36)+Math.random().toString(36).slice(2,12);
function twice(label,fn,c='danger'){let sure=false;const b=btn(label,()=>{if(!sure){sure=true;b.textContent='한 번 더 누르면 '+label;return}fn()},c);return b}

/* ---------- 파일 ---------- */
const bytesOf=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
const b64=blob=>new Promise((ok,no)=>{const r=new FileReader();r.onload=()=>ok(r.result.split(',')[1]);r.onerror=no;r.readAsDataURL(blob)});
async function getFile(kind,id){const hit=await cget('file:'+id);if(hit)return hit;
  const r=await call('download',kind,id),f={name:r.name,blob:new Blob([bytesOf(r.data)],{type:r.type})};if(f.blob.size<8e6)cset('file:'+id,f);return f}
function saveBlob(blob,name){const a=el('a',{href:URL.createObjectURL(blob),download:name});document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),60000)}
let ready=null; /* 받은 파일: 눌러서 저장 */
async function fetchFile(kind,id){try{const f=await getFile(kind,id);if(ready)URL.revokeObjectURL(ready.url);ready={...f,url:URL.createObjectURL(f.blob),page};render();scrollTo(0,0)}catch(e){toast(e.message)}}
function readyCard(){if(!ready||ready.page!==page)return null;const img=/^image\//.test(ready.blob.type),file=new File([ready.blob],ready.name,{type:ready.blob.type});
  return card(el('b',{},ready.name),img?el('img',{src:ready.url,alt:ready.name,style:'max-width:100%;border-radius:10px'}):null,
    el('div',{className:'row'},el('a',{href:ready.url,download:ready.name},'⬇ 기기에 저장하기'),el('span',{className:'grow'}),
    navigator.canShare?.({files:[file]})?btn('공유·열기',()=>navigator.share({files:[file]}).catch(()=>{})):null,btn('닫기',()=>{ready=null;render()})))}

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
const PAGES={home:['home','대시보드'],att:['check','출석 체크'],log:['chart','누적 기록'],roster:['people','학생 목록'],prayers:['pray','대표기도'],cal:['cal','캘린더'],sermons:['book','설교'],scores:['music','찬양 악보'],minutes:['pen','서기 기록'],files:['folder','자료실'],photos:['photo','사진'],settings:['gear','설정']};
let page='home',form=null,attType='student',attDate=lastSunday(),filter='',query='',month=today().slice(0,7),day=today(),minuteView='date',minuteKind='';
function go(p){page=p;form=null;ready=null;query='';filter='';toast('');drawer(false);render();scrollTo(0,0);if(drive[p])openFolder(p)}
function drawer(on){$('side').classList.toggle('open',on);$('shade').hidden=!on}
$('shade').onclick=()=>drawer(false);
function navButton([k,[i,t]]){const b=el('button',{type:'button',onclick:()=>go(k)},icon(i),el('span',{},t));if(k===page)b.setAttribute('aria-current','page');return b}
function render(){if(!token)return;
  $('menu').replaceChildren(...Object.entries(PAGES).map(navButton));
  const tabs=[['home',['home','홈']],['att',['check','출석']],['sermons',['book','설교']],['scores',['music','악보']]].map(navButton);
  tabs.push(el('button',{type:'button',onclick:()=>drawer(true)},icon('menu'),el('span',{},'전체')));$('tabs').replaceChildren(...tabs);
  $('title').textContent=page==='home'?'오늘도 함께 예배드릴 수 있어 감사해요 🙏':PAGES[page][1];
  $('subtitle').textContent='중흥교회 교육부 아카이브';$('today').textContent=nice(today());
  const v=form?formView():VIEWS[page]();$('view').replaceChildren(...[readyCard(),...v].filter(Boolean))}

function stat(i,label,n,unit,c,t){return el('div',{className:'stat',style:`--c:${c};--t:${t}`},el('i',{},icon(i)),el('div',{},el('span',{},label),el('b',{},String(n),el('small',{},unit))))}
function trend(){const ds=recorded('student').slice(0,5).reverse();if(!ds.length)return muted('출석을 체크하면 주별 추이가 여기에 나타납니다.');
  const v=ds.map(d=>dayStat('student',d).present.length),max=Math.max(5,Math.ceil(Math.max(...v)*1.25/5)*5),X=i=>ds.length===1?210:50+i*(330/(ds.length-1)),Y=n=>180-n/max*150;
  const s=svg('svg',{viewBox:'0 0 420 210',class:'chart',role:'img','aria-label':'주간 출석 추이: '+ds.map((d,i)=>d+' '+v[i]+'명').join(', ')});
  for(const f of[0,.5,1]){s.append(svg('line',{x1:36,x2:400,y1:Y(max*f),y2:Y(max*f),stroke:'#e8ecf6'}),svg('text',{x:28,y:Y(max*f)+4,'text-anchor':'end'},String(Math.round(max*f))))}
  const pts=v.map((n,i)=>X(i)+','+Y(n)).join(' ');s.append(svg('polygon',{points:`${X(0)},180 ${pts} ${X(v.length-1)},180`,fill:'#3b6ff01f'}),svg('polyline',{points:pts,fill:'none',stroke:'#3b6ff0','stroke-width':3}));
  v.forEach((n,i)=>s.append(svg('circle',{cx:X(i),cy:Y(n),r:5,fill:'#3b6ff0',stroke:'#fff','stroke-width':2}),svg('text',{x:X(i),y:Y(n)-11,'text-anchor':'middle'},n+'명'),svg('text',{x:X(i),y:200,'text-anchor':'middle'},`${+ds[i].slice(5,7)}/${+ds[i].slice(8)}`)));return s}
function home(){const d=recorded('student')[0],all=people('student').filter(s=>s.active!=='0'),st=d?dayStat('student',d):{present:[],total:all.length,list:all};
  const td=recorded('teacher')[0],tn=td?dayStat('teacher',td).present.length:0;
  const pr=D.prayers.filter(p=>p.date>=today()&&p.date<=nextSunday()),ev=D.events.filter(e=>e.date>=today()).sort((a,b)=>(a.date+a.time).localeCompare(b.date+b.time)).slice(0,4);
  const quick=[['att','check','출석 체크','예배 출석을 간편하게'],['sermons','book','설교','제목 · 본문 · PPT'],['scores','music','찬양 악보','날짜별 PDF 저장·출력'],['cal','cal','캘린더','예배 및 교회 행사']];
  return[el('div',{className:'stats'},stat('people','전체 등록 학생',all.length,'명','#2459d6','#eaf0ff'),stat('ok','최근 출석 인원',st.present.length,'명','#1f9254','#e6f7ee'),stat('x','결석 인원',d?st.total-st.present.length:0,'명','#c93455','#fdebf0'),stat('check','교사 출석',tn,'명','#6c2bc7','#f1eaff')),
    el('div',{className:'two'},card(h2('people','학교급별 출석 현황'),muted(d?nice(d):'아직 출석 기록이 없습니다.'),DEPTS.map(g=>{const t=st.list.filter(s=>s.dept===g).length,n=st.present.filter(s=>s.dept===g).length,p=t?Math.round(n/t*100):0;
      return el('div',{className:'bar'},el('span',{},g),el('div',{className:'track'},el('div',{style:`width:${p}%`})),el('span',{},`${n}/${t}명`),el('span',{className:'pct'},p+'%'))})),
      card(h2('chart','주간 출석 추이 (학생)'),trend())),
    card(h2('check','빠른 메뉴'),el('div',{className:'quick'},quick.map(([k,i,t,s])=>el('button',{type:'button',onclick:()=>go(k)},icon(i),el('b',{},t),el('span',{},s))))),
    el('div',{className:'two'},card(h2('pray','이번 주 대표기도'),pr.length?pr.map(p=>el('p',{},el('b',{},p.person),'  '+p.service+' · '+nice(p.date))):muted('등록된 기도자가 없습니다.'),btn('대표기도 관리',()=>go('prayers'))),
      card(h2('cal','다가오는 일정'),ev.length?ev.map(e=>el('p',{},el('b',{},e.title),'  '+nice(e.date))):muted('예정된 일정이 없습니다.'),btn('캘린더 열기',()=>go('cal'))))]}

const typeSeg=()=>seg([['student','학생'],['teacher','교사']],attType,v=>{attType=v;filter=''});
function attendance(){const t=today(),open=t>=START,weeks=[];for(let d=lastSunday();d>=START;d=add(d,-7))weeks.push(d);if(!weeks.includes(attDate))attDate=weeks[0];
  const sel=el('select',{'aria-label':'출석 주일',onchange:()=>{attDate=sel.value;render()}},weeks.map(d=>el('option',{value:d},nice(d))));sel.value=attDate;
  const{list,present}=dayStat(attType,attDate),on=new Set(present.map(s=>s.id));
  const grades=[...new Set(list.map(grade))];const shown=list.filter(s=>(!filter||grade(s)===filter)&&s.name.includes(query));
  const box=el('div',{style:'display:flex;flex-direction:column;gap:10px'});
  const fill=()=>{const l=list.filter(s=>(!filter||grade(s)===filter)&&s.name.includes(query));
    box.replaceChildren(...bySchool(l).flatMap(([g,m])=>[el('h3',{className:'group'},g,el('span',{className:'muted'},`${m.filter(s=>on.has(s.id)).length} / ${m.length}명`)),
      el('div',{className:'people'},m.map(s=>{const p=on.has(s.id),b=btn(p?'✓ 출석':'출석',()=>change('setPresent',attDate,s.id,!p),'att');b.setAttribute('aria-pressed',String(p));b.setAttribute('aria-label',s.name+' 출석');b.disabled=!open;
        return el('div',{className:'person'+(p?' on':'')},el('div',{className:'grow'},el('b',{},s.name),el('span',{className:'muted'},grade(s))),b)}))]));
    if(!l.length)box.append(muted('명단이 없습니다. 지정한 출석 시트의 명단이 자동으로 나타납니다.'))};
  const search=el('input',{type:'search',placeholder:'이름 찾기',value:query,oninput:()=>{query=search.value;fill()}});fill();
  return[typeSeg(),sel,open?null:muted('2027년 1월 3일 주일부터 체크할 수 있습니다.'),
    el('div',{className:'stats'},stat('people','대상',list.length,'명','#2459d6','#eaf0ff'),stat('ok','출석',present.length,'명','#1f9254','#e6f7ee'),stat('x','결석',open?list.length-present.length:0,'명','#c93455','#fdebf0'),stat('chart','출석률',open&&list.length?Math.round(present.length/list.length*100):0,'%','#6c2bc7','#f1eaff')),
    muted('출석한 사람만 누르세요. 누르지 않은 사람은 결석입니다.'),
    el('div',{className:'chips'},['',...grades].map(g=>el('button',{type:'button','aria-pressed':String(filter===g),onclick:()=>{filter=g;render()}},g||'전체'))),search,box]}
let openDay=null;
function log(){const ds=recorded(attType);if(openDay===null)openDay=ds[0]||'';
  const csv=()=>{const q=v=>'"'+String(v).replace(/^([=+\-@])/,"'$1").replace(/"/g,'""')+'"',asc=[...ds].reverse(),sets=asc.map(presentOn);
    const rows=[['이름','학교급·학년',...asc],...people(attType).map(s=>[s.name,grade(s),...sets.map(p=>p.has(s.id)?'출석':'결석')])];saveBlob(new Blob(['﻿'+rows.map(r=>r.map(q).join(',')).join('\r\n')],{type:'text/csv'}),'출석기록_'+today()+'.csv')};
  return[typeSeg(),ds.length?btn('엑셀용 파일(CSV) 받기',csv):muted('아직 출석 기록이 없습니다.'),...ds.map(d=>{const{present,total}=dayStat(attType,d);
    const x=el('details',{className:'card',open:d===openDay},el('summary',{},el('span',{},nice(d)),el('span',{},`출석 ${present.length}명 / ${total}명`)),
      bySchool(present).map(([g,m])=>el('div',{style:'margin-bottom:10px'},el('p',{className:'muted'},`${g} ${m.length}명`),el('div',{className:'names'},m.map(s=>el('span',{},s.name+(s.cls?` (${s.cls})`:'')))))),
      btn('이 날 출석 수정',()=>{attDate=d;go('att')}));x.ontoggle=()=>{if(x.open)openDay=d};return x})]}
function roster(){const list=people(attType);
  return[typeSeg(),muted('지정한 출석 시트의 명단을 자동으로 불러옵니다. 이름·학년은 시트에서 고치세요.'),btn('+ 직접 추가',()=>openForm('person'),'primary'),
    ...bySchool(list).flatMap(([g,m])=>[el('h3',{className:'group'},g,el('span',{className:'muted'},m.filter(s=>s.active!=='0').length+'명')),
      el('div',{className:'people'},m.map(s=>el('div',{className:'person'},el('div',{className:'grow'},el('b',{},s.name),el('span',{className:'muted'},grade(s)+(s.active==='0'?' · 쉬는 중':''))),
        s.src==='sheet'?null:btn(s.active==='0'?'다시 출석':'쉬는 중',()=>change('updatePerson',s.id,{active:s.active==='0'?'1':'0'})),
        s.src==='sheet'?null:twice('삭제',()=>change('deletePerson',s.id)))))]),
    list.length?null:muted('명단이 없습니다.')]}

const F=(k,l,t='text',x={})=>({k,l,t,...x});
const SCHEMA={
 prayers:{name:'대표기도',f:[F('date','날짜','date',{req:1}),F('service','예배','text',{def:'주일예배'}),F('person','기도자','text',{req:1}),F('note','메모')]},
 events:{name:'일정',f:[F('date','날짜','date',{req:1}),F('time','시간','time'),F('title','일정 이름','text',{req:1}),F('place','장소'),F('note','메모','area')]},
 sermons:{name:'설교',f:[F('date','날짜','date',{req:1}),F('title','제목','text',{req:1}),F('passage','본문','area',{req:1})]},
 minutes:{name:'서기 기록',f:[F('date','날짜','date',{req:1}),F('kind','회의 종류','select',{opts:KINDS}),F('title','제목','text',{req:1}),F('writer','서기'),F('students','참석 학생 수','number'),F('teachers','참석 교사 수','number'),F('offering','헌금','number'),F('content','회의 내용','area')]},
 person:{name:'명단',f:[F('dept','학교급 (교사는 비워 두기)','select',{opts:['',...DEPTS]}),F('name','이름','text',{req:1}),F('cls','학년 또는 반 (예: 2학년)')]}
};
function openForm(n,item){const d={};SCHEMA[n].f.forEach(f=>d[f.k]=f.def||(f.opts?f.opts[0]:''));d.date=n==='prayers'?nextSunday():n==='events'?day:today();form={n,item:item?{...item}:d};ready=null;render();scrollTo(0,0)}
function formView(){const{n,item}=form,S=SCHEMA[n],inp={};
  const fields=S.f.map(f=>{const i=f.t==='area'?el('textarea'):f.t==='select'?el('select',{},f.opts.map(o=>el('option',{value:o},o||'선택 안 함'))):el('input',{type:f.t});i.value=item[f.k]||(f.opts?f.opts[0]:'');if(f.req)i.required=true;inp[f.k]=i;return el('label',{},f.l,i)});
  const file=n==='sermons'?el('input',{type:'file',accept:'.ppt,.pptx,.pdf'}):null;if(file)fields.push(el('label',{},'PPT 자료 (PPT, PPTX, PDF · 30MB 이하)'+(item.fileId?' · 새로 고르면 교체':''),file));
  const save=el('button',{className:'primary grow'},'저장');
  const f=el('form',{className:'card'},el('h2',{},S.name+(item.id?' 수정':' 등록')),fields,el('div',{className:'row'},save,btn('취소',()=>{form=null;render()})));
  f.onsubmit=async e=>{e.preventDefault();const out={id:item.id||uid()};for(const k in inp)out[k]=inp[k].value.trim();
    if(n==='person'){form=null;return change('addPerson',{...out,type:out.dept?'student':'teacher'})}
    const x=file?.files[0];
    if(!x){form=null;return change('saveItem',n,out)}
    if(x.size>30*1024*1024)return toast('30MB가 넘는 파일은 올릴 수 없습니다.');
    save.disabled=true;
    try{out.file={name:x.name,type:x.type,data:await b64(x)};const r=await call('saveItem',n,out);put(n,r);keep();cset('file:'+r.fileId,{name:x.name,blob:x});form=null;render();toast('저장했습니다.')}
    catch(err){save.disabled=false;toast(err.message)}};
  return[f]}
const actions=(n,x)=>[btn('수정',()=>openForm(n,x)),twice('삭제',()=>change('deleteItem',n,x.id))];
function searchList(n,draw){const box=el('div',{style:'display:flex;flex-direction:column;gap:12px'});
  const fill=()=>{const l=D[n].filter(x=>Object.values(x).join(' ').toLowerCase().includes(query.toLowerCase())).sort((a,b)=>b.date.localeCompare(a.date));box.replaceChildren(...(l.length?draw(l):[muted(query?'검색 결과가 없습니다.':'아직 등록한 내용이 없습니다.')]))};
  const s=el('input',{type:'search',placeholder:'검색',value:query,oninput:()=>{query=s.value;fill()}});fill();return[btn('+ '+SCHEMA[n].name+' 등록',()=>openForm(n),'primary'),s,box]}
const sermons=()=>searchList('sermons',l=>l.map(x=>card(muted(nice(x.date)),el('h2',{},x.title),el('p',{className:'pre'},x.passage),
  el('div',{className:'row'},x.fileId?btn('⬇ '+(x.note||'PPT 자료'),()=>fetchFile('sermons',x.fileId),'primary'):null,x.url?el('a',{href:x.url,target:'_blank',rel:'noopener'},'링크 열기'):null,actions('sermons',x)))));
const prayers=()=>searchList('prayers',l=>l.map(x=>card(muted(nice(x.date)),el('h2',{},x.person),muted([x.service,x.note].filter(Boolean).join(' · ')),el('div',{className:'row'},actions('prayers',x)))));
function minuteCard(x){return el('details',{className:'card'},el('summary',{},el('span',{},x.title),el('span',{className:'muted'},(x.kind||'기타')+' · '+x.date)),
  muted([x.writer&&'서기 '+x.writer,x.students&&'학생 '+x.students+'명',x.teachers&&'교사 '+x.teachers+'명',x.offering&&'헌금 '+Number(x.offering).toLocaleString()+'원'].filter(Boolean).join(' · ')),el('p',{className:'pre'},x.content||''),el('div',{className:'row'},actions('minutes',x)))}
function minutes(){const[add_,s,box]=searchList('minutes',l=>{const f=l.filter(x=>!minuteKind||(x.kind||'기타')===minuteKind);const key=x=>minuteView==='date'?x.date:(x.kind||'기타');
    const keys=[...new Set(f.map(key))];if(minuteView==='kind')keys.sort((a,b)=>KINDS.indexOf(a)-KINDS.indexOf(b));
    return keys.length?keys.flatMap(k=>[el('h3',{className:'group'},minuteView==='date'?nice(k):k,el('span',{className:'muted'},f.filter(x=>key(x)===k).length+'건')),...f.filter(x=>key(x)===k).map(minuteCard)]):[muted('해당하는 기록이 없습니다.')]});
  return[add_,seg([['date','날짜별'],['kind','회의 종류별']],minuteView,v=>minuteView=v),el('div',{className:'chips'},['',...KINDS].map(k=>el('button',{type:'button','aria-pressed':String(minuteKind===k),onclick:()=>{minuteKind=k;render()}},k||'전체'))),s,box]}

/* ---------- 찬양 악보 ---------- */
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
  const file=el('input',{type:'file',accept:'image/jpeg,image/png',multiple:true,disabled:uploading,onchange:()=>addScores(date.value,file.files)});
  const dates=[...new Set(D.scores.map(s=>s.date))].sort().reverse();
  return[card(h2('music','악보 올리기'),el('label',{},'예배 날짜',date),el('label',{},'JPG · PNG (여러 장 선택, 파일 이름 순서대로 묶입니다)',file)),
    ...dates.map(d=>{const l=sheetsOf(d),pdf=btn('PDF 저장',()=>pdfButton(d,pdf),'primary'),pr=btn('출력',()=>printDay(d,pr));
      return card(el('div',{className:'row'},el('h2',{className:'grow'},nice(d)),muted(l.length+'장')),el('div',{className:'row'},pdf,pr),
        el('div',{className:'grid'},l.map(s=>el('button',{type:'button',className:'tile','aria-label':s.name,onclick:()=>fetchFile('scores',s.fileId)},lazyImg('scores',s.fileId,s.name)))),
        el('details',{},el('summary',{},'악보 삭제'),l.map((s,i)=>el('div',{className:'row'},el('span',{className:'grow'},`${i+1}. ${s.name}`),twice('삭제',()=>change('deleteItem','scores',s.id))))))}),
    dates.length?null:muted('올린 악보가 없습니다.')]}

function calendar(){const[y,m]=month.split('-').map(Number),first=new Date(y,m-1,1).getDay(),last=new Date(y,m,0).getDate();
  const move=n=>{month=iso(new Date(y,m-1+n,1)).slice(0,7);day=month+'-01';render()};
  const cells=[...'일월화수목금토'].map(w=>el('div',{className:'muted'},w));for(let i=0;i<first;i++)cells.push(el('div'));
  for(let i=1;i<=last;i++){const k=month+'-'+pad(i);cells.push(el('button',{type:'button',className:(k===day?'on ':'')+((first+i-1)%7===0?'sun':''),onclick:()=>{day=k;render()}},String(i),el('i',{},D.events.some(e=>e.date===k)?'●':k===today()?'오늘':'')))}
  const l=D.events.filter(e=>e.date===day).sort((a,b)=>(a.time||'').localeCompare(b.time||''));
  return[card(el('div',{className:'row'},btn('‹',()=>move(-1)),el('h2',{className:'grow',style:'justify-content:center'},`${y}년 ${m}월`),btn('›',()=>move(1))),el('div',{className:'cal'},cells)),
    el('h3',{},nice(day)),...(l.length?l.map(x=>card(el('h2',{},x.title),muted([x.time,x.place].filter(Boolean).join(' · ')),el('p',{className:'pre'},x.note||''),el('div',{className:'row'},actions('events',x)))):[muted('일정이 없습니다.')]),btn('+ 이 날 일정 등록',()=>openForm('events'),'primary')]}

/* ---------- 자료실 · 사진 : 저장해 둔 목록을 먼저 보여주고 뒤에서 새로고침 ---------- */
const drive={files:{path:[],list:{},shown:0},photos:{path:[],list:{},shown:18}};
const cur=k=>drive[k].path.at(-1)?.id||'';
async function openFolder(k){const id=cur(k),S=drive[k],key=`dir:${k}:${id}`;
  if(!S.list[id]){const c=await cget(key);if(c){S.list[id]=c;if(page===k&&!form)render()}}
  try{const r=await call('listFolder',k,id);S.list[id]=r;cset(key,r);if(page===k&&!typing())render();if(k==='photos')loadThumbs()}catch(e){toast(e.message)}}
let thumbing=false;
async function loadThumbs(){if(thumbing)return;thumbing=true;
  try{for(;;){const S=drive.photos,l=S.list[cur('photos')];if(!l)break;const need=[];for(const f of l.files.slice(0,S.shown)){if(await cget('th:'+f.id)===undefined)need.push(f.id)}
    if(!need.length)break;const r=await call('thumbs',need.slice(0,12));for(const i of need.slice(0,12))await cset('th:'+i,r[i]||'');if(page==='photos'&&!typing())render()}}catch(e){}thumbing=false}
async function uploadPhotos(files,original){if(uploading)return;uploading=true;render();const id=cur('photos'),fail=[];
  for(const f of files){try{let p={blob:f,type:f.type,name:f.name};if(!original){try{const j=await toJpeg(f,2560,.85);if(j.blob.size<f.size)p={blob:j.blob,type:'image/jpeg',name:f.name.replace(/\.\w+$/,'')+'.jpg'}}catch(e){}}
      await call('uploadPhoto',id,{name:p.name,type:p.type,data:await b64(p.blob)})}catch(e){fail.push(f.name+' ('+e.message+')')}}
  uploading=false;render();await openFolder('photos');toast(fail.length?'올리지 못한 사진: '+fail.join(', '):files.length+'장을 올렸습니다.')}
function folderView(k){const S=drive[k],l=S.list[cur(k)],out=[];
  if(k==='photos'){const orig=el('input',{type:'checkbox'}),f=el('input',{type:'file',accept:'image/*',multiple:true,disabled:uploading,onchange:()=>uploadPhotos([...f.files],orig.checked)});
    out.push(card(h2('photo','사진 올리기'),f,el('div',{className:'row'},orig,el('span',{className:'muted'},'원본 화질로 올리기'))))}
  if(S.path.length)out.push(btn('‹ 상위 폴더 ('+S.path.at(-1).name+')',()=>{S.path.pop();render();openFolder(k)}));
  if(!l)return out;
  l.folders.forEach(f=>out.push(btn('📁 '+f.name,()=>{S.path.push(f);render();openFolder(k)},'file')));
  if(k==='files')l.files.forEach(f=>out.push(btn(`⬇ ${f.name} (${f.size>1048576?(f.size/1048576).toFixed(1)+'MB':Math.ceil(f.size/1024)+'KB'})`,()=>fetchFile(k,f.id),'file')));
  else{out.push(el('div',{className:'grid'},l.files.slice(0,S.shown).map(f=>{const b=el('button',{type:'button',className:'tile','aria-label':f.name,onclick:()=>fetchFile(k,f.id)});cget('th:'+f.id).then(t=>b.append(t?el('img',{src:t,alt:f.name}):f.name));return b})));
    if(l.files.length>S.shown)out.push(btn('사진 더 보기',()=>{S.shown+=18;render();loadThumbs()}))}
  if(!l.files.length&&!l.folders.length)out.push(muted('폴더가 비어 있습니다.'));return out}
function settings(){return[card(h2('gear','설정'),muted(lastSync?'마지막 동기화 '+new Date(lastSync).toLocaleTimeString('ko'):''),outbox.length?muted(`저장 대기 ${outbox.length}건`):null,
  btn('지금 새로고침',async()=>{await sync();render();toast('최신 자료입니다.')},'primary'),muted('이 기기는 로그인이 유지됩니다. 빌린 기기라면 아래를 눌러 주세요.'),twice('이 기기에서 로그아웃',()=>{outbox=[];lock()}))]}
const VIEWS={home,att:attendance,log,roster,prayers,cal:calendar,sermons,scores,minutes,files:()=>folderView('files'),photos:()=>folderView('photos'),settings};

/* ---------- 로그인 ---------- */
function lock(){token=null;ls.set('jh_token',null);ls.set('jh_data',null);saveBox();D=EMPTY();cclear();urls.clear();for(const k in drive){drive[k].list={};drive[k].path=[]}form=ready=null;$('view').replaceChildren();$('app').hidden=true;$('login').hidden=false}
function enter(){$('login').hidden=true;$('app').hidden=false;render();sync().then(()=>{if(token){openFolder('files');openFolder('photos')}})}
$('login').onsubmit=async e=>{e.preventDefault();$('loginmsg').textContent='';$('enter').disabled=true;
  try{token=await api('login',[$('pw').value]);ls.set('jh_token',token);$('pw').value='';enter();navigator.storage?.persist?.()}catch(x){$('loginmsg').textContent=x.message}$('enter').disabled=false};
if(token)enter();else $('login').hidden=false;
if('serviceWorker'in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js');
