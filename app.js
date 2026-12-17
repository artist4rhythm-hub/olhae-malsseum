// 올해의 말씀 v1.2 (2026-12-17) — 구형 폰 대비: 묻는 창을 직접 만든 창으로, webp 를 못 읽으면 jpg, 저장이 안 되면 길게 눌러 저장, 오류를 화면에 표시
// v1.1 (2026-12-17) — 파일을 한 폴더에 모음(올리기 쉽게), 앱 전용 아이콘
// 무엇을: 성경 전체에서 한 해 말씀 한 절을 뽑고, 문맥과 함께 보고, 수묵화 말씀 카드로 저장한다.
// 로그인 없이도 쓰고, 구글로 로그인하면 내 말씀이 계정에 남고 함께하는 사람의 말씀도 뽑아 줄 수 있다.
(function(){
'use strict';
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const KEY='olhae-malsseum-v1';
let BOOKS=[], PARA=[], TOTAL=0; const textCache={};
let st=load(); let user=null, db=null, auth=null;
let cur=null; // {pid, year}
let saveT=null, pick=null;
const OLD=/[?&]old=1/.test(location.search); // 주소 끝에 ?old=1 을 붙이면 구형 폰 방식으로 열어 볼 수 있음

function load(){ try{ return Object.assign({people:{me:{name:'',draws:{}}},set:{fs:'1',theme:'auto'}}, JSON.parse(localStorage.getItem(KEY)||'{}')); }catch(e){ return {people:{me:{name:'',draws:{}}},set:{fs:'1',theme:'auto'}}; } }
function persist(){ try{ localStorage.setItem(KEY,JSON.stringify(st)); }catch(e){} }
function targetYear(){ const d=new Date(); return d.getMonth()>=10? d.getFullYear()+1 : d.getFullYear(); }
function toast(msg){ const t=$('toast'); t.textContent=msg; t.hidden=false; clearTimeout(toast.t); toast.t=setTimeout(()=>t.hidden=true,2600); }
function fbReady(){ const c=window.FIREBASE_CONFIG; return !!(c&&c.apiKey&&!/여기에/.test(c.apiKey)&&window.firebase); }

// ── 성경 자료
async function loadData(){
  const [b,p]=await Promise.all([fetch('d-books.json').then(r=>r.json()),fetch('d-para.json').then(r=>r.json())]);
  BOOKS=b; PARA=p; TOTAL=0; BOOKS.forEach(x=>x.c.forEach(n=>TOTAL+=n));
}
async function bookText(b){ if(!textCache[b]) textCache[b]=await fetch('krv-'+String(b+1).padStart(2,'0')+'.json').then(r=>r.json()); return textCache[b]; }
function randomVerse(){
  const a=new Uint32Array(1); let n;
  do{ crypto.getRandomValues(a); n=a[0]; }while(n>=Math.floor(4294967296/TOTAL)*TOTAL);
  n%=TOTAL;
  for(let b=0;b<BOOKS.length;b++) for(let c=0;c<BOOKS[b].c.length;c++){ const k=BOOKS[b].c[c]; if(n<k) return {b,c:c+1,v:n+1}; n-=k; }
}
function addrOf(d){ return BOOKS[d.b].n+' '+d.c+(BOOKS[d.b].n==='시편'?'편 ':':')+d.v+(BOOKS[d.b].n==='시편'?'절':''); }
function ctxRange(d){
  const bp=PARA[d.b][d.c-1]||[1], n=BOOKS[d.b].c[d.c-1];
  let s=1,e=n; for(let i=0;i<bp.length;i++){ if(bp[i]<=d.v){ s=bp[i]; e=(bp[i+1]||n+1)-1; } }
  if(e-s+1>9){ s=Math.max(s,d.v-3); e=Math.min(e,d.v+3); }
  return [s,e];
}

// ── 사람 · 저장
function person(pid){ return st.people[pid]; }
function drawOf(pid,year){ const p=person(pid); return p&&p.draws&&p.draws[year]; }
function savePerson(pid){
  persist();
  if(user&&db){ const p=person(pid); db.collection('users').doc(user.uid).collection('people').doc(pid).set({name:p.name||'',draws:p.draws||{},at:Date.now()}).catch(()=>toast('계정에 저장하지 못했어요. 이 기기에는 남아 있어요.')); }
}
function saveSettings(){ persist(); if(user&&db) db.collection('users').doc(user.uid).set({set:st.set},{merge:true}).catch(()=>{}); }

// ── 화면 이동
function go(name){
  ['home','word','mine','friends'].forEach(v=>$('v-'+v).hidden=(v!==name));
  document.querySelectorAll('.tabs button').forEach(b=>b.classList.toggle('on',b.dataset.go===name||(name==='word'&&b.dataset.go===(cur&&cur.pid!=='me'?'friends':cur&&cur.from||'home'))));
  window.scrollTo(0,0);
  if(name==='home') renderHome(); if(name==='mine') renderMine(); if(name==='friends') renderFriends();
}

const EMPTY='<svg viewBox="0 0 96 64" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><path d="M6 50c12-14 20-20 30-20s14 10 24 10 16-8 30-18"/><path d="M14 56h68"/><circle cx="72" cy="14" r="6"/></svg>';

function renderHome(){
  const y=targetYear(), d=drawOf('me',y), el=$('home-body');
  $('home-year').textContent=y+'년';
  if(d){
    el.innerHTML=`<div class="cardbox"><p class="eyebrow">${y}년에 받은 말씀</p><p class="addr">${esc(addrOf(d))}</p>
      <p class="pray">${esc((d.text||'').slice(0,80))}</p>
      <button class="btn primary wide" id="h-open"><span class="ms" aria-hidden="true">menu_book</span>말씀과 카드 보기</button></div>`;
    $('h-open').onclick=()=>openWord('me',y,'home');
  }else{
    el.innerHTML=`<div class="cardbox"><h3>뽑기 전에</h3>
      <p class="pray">잠시 눈을 감고 기도해 주세요.<br>“주님, ${y}년에 붙들 말씀을 주옵소서.<br>어떤 말씀이든 주신 그대로 받겠습니다.”</p>
      <button class="btn red wide draw-btn" id="h-draw"><span class="ms" aria-hidden="true">auto_stories</span>기도했어요, 말씀을 받을게요</button>
      <p class="hint center">어떤 말씀이 나와도 다시 뽑을 수 없어요. 문맥과 함께 읽고 함께 나눠요.</p></div>`;
    $('h-draw').onclick=()=>doDraw('me',y,'home');
  }
}

async function doDraw(pid,year,from){
  if(drawOf(pid,year)) return openWord(pid,year,from);
  const who=pid==='me'?'':(person(pid).name+' 님의 ');
  const ok=await ask({title:who+year+'년 말씀 뽑기',msg:'한 번만 뽑을 수 있어요. 기도하셨다면 뽑을게요.',ok:'뽑기'});
  if(!ok) return;
  const host=pid==='me'?$('home-body'):$('friends-body');
  host.innerHTML='<div class="cardbox"><div class="ink-wait"><div class="ink-dot"></div></div><p class="hint center">말씀을 펼치는 중이에요</p></div>';
  const v=randomVerse(); const t=await bookText(v.b);
  const text=t[v.c-1][v.v-1]||'';
  const words=text.split(/\s+/).filter(Boolean);
  const d={b:v.b,c:v.c,v:v.v,ts:Date.now(),text,emph:words.length>3?[0,Math.min(1,words.length-1)]:[0,words.length-1],
    bg:window.BGS[Math.floor(Math.random()*window.BGS.length)].id,layout:'flow',shape:'tall'};
  person(pid).draws=person(pid).draws||{}; person(pid).draws[year]=d; savePerson(pid);
  await new Promise(r=>setTimeout(r,1500));
  openWord(pid,year,from,true);
}

// ── 말씀 화면
async function openWord(pid,year,from,fresh){
  cur={pid,year,from}; const d=drawOf(pid,year); if(!d) return go('home');
  go('word'); pick=null;
  $('v-word').classList.toggle('unroll',!!fresh);
  $('w-eyebrow').textContent=year+'년, '+(pid==='me'?(person('me').name?person('me').name+' 님에게':'나에게'):person(pid).name+' 님에게')+' 주신 말씀';
  $('w-addr').textContent=addrOf(d);
  const [s,e]=ctxRange(d);
  $('w-ctx').textContent='이 말씀의 문맥 · '+BOOKS[d.b].n+' '+d.c+':'+s+'–'+e;
  $('d-ctx-state').textContent=d.c+':'+s+'–'+e;
  $('q-year').textContent=year;
  $('w-text').value=d.text||''; $('w-saved').textContent='';
  const t=await bookText(d.b); const ch=t[d.c-1];
  let h=''; for(let v=s;v<=e;v++){ const line=esc(ch[v-1]||''); h+=`<sup>${v}</sup>`+(v===d.v?`<mark>${line}</mark> `:line+' '); }
  $('w-para').innerHTML=h;
  $('d-text-state').textContent=(d.text===ch[d.v-1])?'개역한글':'직접 고쳐 적음';
  setSeg('seg-shape',d.shape||'tall'); setSeg('seg-layout',d.layout||'flow');
  renderWords(); renderStrip(); drawCard();
}
function words(){ const d=drawOf(cur.pid,cur.year); return (d.text||'').split(/\s+/).filter(Boolean); }
function renderWords(){
  const d=drawOf(cur.pid,cur.year), w=words(); const em=d.emph;
  $('w-words').innerHTML=w.map((x,i)=>`<button data-i="${i}" class="${em&&i>=em[0]&&i<=em[1]?'on':''}" aria-pressed="${!!(em&&i>=em[0]&&i<=em[1])}">${esc(x)}</button>`).join('');
}
function renderStrip(){
  const d=drawOf(cur.pid,cur.year);
  $('bg-strip').innerHTML=window.BGS.map(b=>`<button data-id="${b.id}" class="${b.id===d.bg?'on':''}" aria-label="${esc(b.name)} 바탕"><img src="${b.src}" alt="" loading="lazy"></button>`).join('');
  const b=window.BGS.find(x=>x.id===d.bg)||window.BGS[0]; $('bg-name').textContent='· '+b.name;
}
function setSeg(id,v){ document.querySelectorAll('#'+id+' button').forEach(b=>{b.classList.toggle('on',b.dataset.v===String(v)); b.setAttribute('aria-pressed',b.dataset.v===String(v));}); }
function cardOpts(){
  const d=drawOf(cur.pid,cur.year), w=words();
  let em=d.emph; if(em&&(em[0]>=w.length)) em=null; if(em) em=[em[0],Math.min(em[1],w.length-1)];
  const bg=window.BGS.find(x=>x.id===d.bg)||window.BGS[0];
  return {shape:d.shape||'tall',layout:d.layout||'flow',words:w,emph:em,addr:addrOf(d),year:cur.year,bg};
}
async function drawCard(){
  const o=cardOpts(); const c=$('card'); c.classList.toggle('square',o.shape==='square');
  $('d-card-state').textContent=(o.shape==='square'?'정방형':'세로형')+' · '+({flow:'가로 흘림',vertical:'세로쓰기',big:'한 구절 크게'}[o.layout]);
  await window.Card.render(c,o);
}
function touch(){ savePersonSoon(); }
function savePersonSoon(){ clearTimeout(saveT); saveT=setTimeout(()=>{ savePerson(cur.pid); $('w-saved').textContent='저장했어요'; },600); }

async function saveImage(){
  await drawCard(); const o=cardOpts(); const who=cur.pid==='me'?(person('me').name||'나'):person(cur.pid).name;
  const name=`올해의말씀_${cur.year}_${who}_${o.shape==='square'?'정방형':'세로형'}.png`;
  $('card').toBlob(async blob=>{
    if(!blob) return toast('그림을 만들지 못했어요.');
    const file=new File([blob],name,{type:'image/png'});
    if(matchMedia('(pointer:coarse)').matches && navigator.canShare && navigator.canShare({files:[file]})){
      try{ await navigator.share({files:[file],title:'올해의 말씀'}); return; }catch(e){ if(e&&e.name==='AbortError') return; }
    }
    const a=document.createElement('a');
    const ios=/iP(hone|ad|od)/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
    if(OLD||ios||!('download' in a)){ // 파일로 내려받기가 안 되는 폰: 그림을 띄워 길게 눌러 저장
      $('shot-img').src=$('card').toDataURL('image/jpeg',.92); $('shot').hidden=false; return;
    }
    a.href=URL.createObjectURL(blob); a.download=name; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(()=>URL.revokeObjectURL(a.href),4000); toast('그림을 저장했어요.');
  },'image/png');
}

// ── 내 말씀
function renderMine(){
  const p=person('me'), ys=Object.keys(p.draws||{}).sort((a,b)=>b-a), el=$('mine-body');
  if(!ys.length){ el.innerHTML=`<div class="empty">${EMPTY}<p>아직 받은 말씀이 없어요.</p><button class="btn primary" id="m-go">말씀 뽑으러 가기</button></div>`; $('m-go').onclick=()=>go('home'); return; }
  const ot=ys.filter(y=>p.draws[y].b<39).length;
  el.innerHTML=`<div class="sum"><div><b>${ys.length}</b><span>받은 말씀</span></div><div><b>${ot}</b><span>구약</span></div><div><b>${ys.length-ot}</b><span>신약</span></div></div>
    <div class="list">`+ys.map(y=>{const d=p.draws[y];return `<div class="item"><div class="grow"><p class="t1">${y}년</p><p class="t2">${esc(addrOf(d))}</p><p class="t3">${esc(d.text||'')}</p></div><button class="btn sm" data-y="${y}">보기</button></div>`;}).join('')+`</div>`
    +(user?'':'<p class="hint center" style="margin-top:14px">지금은 이 기기에만 저장돼요. 설정에서 구글로 로그인하면 계정에 남아요.</p>');
  el.querySelectorAll('button[data-y]').forEach(b=>b.onclick=()=>openWord('me',+b.dataset.y,'mine'));
}

// ── 함께하는 사람들
function friendIds(){ return Object.keys(st.people).filter(k=>k!=='me').sort((a,b)=>(person(a).order||0)-(person(b).order||0)); }
function renderFriends(){
  const el=$('friends-body'), y=targetYear();
  if(!user){
    el.innerHTML=`<div class="empty">${EMPTY}<p>${fbReady()?'구글로 로그인하면 함께하는 사람의 말씀을 뽑아 주고 한곳에 모아 볼 수 있어요.':'로그인 기능은 준비 중이에요. 연결이 끝나면 여기서 함께하는 사람의 말씀을 뽑아 줄 수 있어요.'}</p>
      ${fbReady()?'<button class="btn primary" id="f-login"><span class="ms" aria-hidden="true">login</span>구글로 로그인</button>':''}</div>`;
    if($('f-login')) $('f-login').onclick=login; return;
  }
  const ids=friendIds(), done=ids.filter(i=>drawOf(i,y)).length;
  el.innerHTML=`<div class="sum"><div><b>${ids.length}</b><span>등록한 사람</span></div><div><b>${done}</b><span>${y}년 말씀 받음</span></div><div><b>${ids.length-done}</b><span>아직</span></div></div>
    <div class="bar" aria-hidden="true"><i style="width:${ids.length?Math.round(done/ids.length*100):0}%"></i></div>
    <div class="row" style="margin-bottom:12px"><button class="btn primary" id="f-add"><span class="ms" aria-hidden="true">person_add</span>사람 등록</button>
    ${ids.length?'<button class="btn" id="f-print"><span class="ms" aria-hidden="true">print</span>말씀판 인쇄</button>':''}</div>
    <div class="list">`+(ids.length?ids.map(i=>{const p=person(i), d=drawOf(i,y);
      return `<div class="item"><div class="grow"><p class="t1">${esc(p.name)}</p>${d?`<p class="t2">${esc(addrOf(d))}</p><p class="t3">${esc(d.text||'')}</p>`:`<span class="chip">${y}년 말씀 아직</span>`}</div>
        <button class="btn sm ${d?'':'primary'}" data-p="${i}">${d?'보기':'뽑기'}</button><button class="icon-btn" data-del="${i}" aria-label="${esc(p.name)} 지우기"><span class="ms" aria-hidden="true">delete</span></button></div>`;}).join('')
      :`<div class="empty">${EMPTY}<p>아직 등록한 사람이 없어요.</p></div>`)+`</div>`;
  $('f-add').onclick=addFriend; if($('f-print')) $('f-print').onclick=()=>window.print();
  el.querySelectorAll('button[data-p]').forEach(b=>b.onclick=()=>{const i=b.dataset.p; drawOf(i,y)?openWord(i,y,'friends'):doDraw(i,y,'friends');});
  el.querySelectorAll('button[data-del]').forEach(b=>b.onclick=()=>delFriend(b.dataset.del));
}
async function addFriend(){
  const name=await ask({title:'사람 등록',msg:'말씀을 뽑아 줄 분의 이름을 적어 주세요.',label:'이름',input:true,ok:'등록'});
  if(!name) return; const id='p'+Date.now().toString(36);
  st.people[id]={name:name.trim().slice(0,20),draws:{},order:Date.now()}; savePerson(id); renderFriends();
}
async function delFriend(id){
  const ok=await ask({title:person(id).name+' 님 지우기',msg:'받은 말씀도 함께 지워져요. 되돌릴 수 없어요.',ok:'지우기'}); if(!ok) return;
  delete st.people[id]; persist(); if(user&&db) db.collection('users').doc(user.uid).collection('people').doc(id).delete().catch(()=>{}); renderFriends();
}

// ── 묻는 창
function ask({title,msg,label,input,ok,value}){
  return new Promise(res=>{
    const d=$('dlg'); $('dlg-title').textContent=title; $('dlg-msg').textContent=msg||''; $('dlg-ok').textContent=ok||'확인';
    $('dlg-lbl').hidden=$('dlg-in').hidden=!input; $('dlg-lbl').textContent=label||''; $('dlg-in').value=value||'';
    const done=yes=>{ d.hidden=true; res(input?(yes&&$('dlg-in').value.trim()?$('dlg-in').value.trim():null):yes); };
    $('dlg-ok').onclick=()=>done(true); $('dlg-cancel').onclick=()=>done(false);
    $('dlg-in').onkeydown=e=>{ if(e.key==='Enter') done(true); };
    d.hidden=false; if(input) try{ $('dlg-in').focus(); }catch(e){}
  });
}

// ── 로그인 (구글) · 간단 가입
function renderAcct(){
  const el=$('acct');
  if(!fbReady()){ el.innerHTML='<p class="hint">로그인 기능은 준비 중이에요. 지금은 이 기기에 저장돼요.</p>'; return; }
  if(user){ el.innerHTML=`<p><b>${esc(person('me').name||user.displayName||'')}</b> <span class="hint">${esc(user.email||'')}</span></p><div class="row"><button class="btn sm" id="a-name">이름 바꾸기</button><button class="btn sm" id="a-out">로그아웃</button></div>`;
    $('a-out').onclick=()=>auth.signOut(); $('a-name').onclick=async()=>{const n=await ask({title:'이름 바꾸기',label:'이름',input:true,value:person('me').name}); if(n){person('me').name=n.slice(0,20);savePerson('me');renderAcct();}}; }
  else{ el.innerHTML='<p class="hint">로그인하면 내 말씀이 계정에 남고, 함께하는 사람의 말씀도 뽑아 줄 수 있어요.</p><button class="btn primary" id="a-in"><span class="ms" aria-hidden="true">login</span>구글로 로그인</button>'; $('a-in').onclick=login; }
}
function login(){ if(!auth) return toast('로그인 기능은 준비 중이에요.'); auth.signInWithPopup(new firebase.auth.GoogleAuthProvider()).catch(e=>{ if(e&&e.code!=='auth/popup-closed-by-user') toast('로그인하지 못했어요. 다시 해 주세요.'); }); }
async function onUser(u){
  user=u;
  if(u){
    try{
      const ref=db.collection('users').doc(u.uid); const snap=await ref.get();
      if(!snap.exists){
        const n=await ask({title:'처음 오셨네요',msg:'카드와 말씀판에 쓸 이름만 정하면 가입이 끝나요.',label:'이름',input:true,value:person('me').name||u.displayName||'',ok:'시작하기'});
        person('me').name=(n||u.displayName||'').slice(0,20);
        await ref.set({email:u.email||'',joined:Date.now(),set:st.set});
      }else if(snap.data().set){ st.set=Object.assign(st.set,snap.data().set); applySettings(); }
      const ps=await ref.collection('people').get(); const cloud={}; ps.forEach(d=>cloud[d.id]=d.data());
      // 합치기: 계정에 있는 것이 먼저, 이 기기에서 뽑은 내 말씀은 계정에 없을 때만 올림
      const localMe=person('me'); const me=cloud.me||{name:localMe.name,draws:{}};
      me.name=me.name||localMe.name||''; me.draws=me.draws||{};
      Object.keys(localMe.draws||{}).forEach(y=>{ if(!me.draws[y]) me.draws[y]=localMe.draws[y]; });
      st.people=Object.assign({},cloud,{me}); savePerson('me');
    }catch(e){ toast('계정 자료를 불러오지 못했어요.'); }
  }else{
    Object.keys(st.people).forEach(k=>{ if(k!=='me') delete st.people[k]; }); persist();
  }
  renderAcct(); const v=['home','mine','friends'].find(x=>!$('v-'+x).hidden); if(v) go(v);
}

// ── 보기 설정
function applySettings(){
  document.documentElement.style.setProperty('--fs',st.set.fs||'1');
  const dark=st.set.theme==='dark'||(st.set.theme!=='light'&&matchMedia('(prefers-color-scheme: dark)').matches);
  document.documentElement.dataset.theme=dark?'dark':'light';
  document.querySelector('meta[name=theme-color]').content=dark?'#1C1915':'#F4EFE4';
  setSeg('seg-font',st.set.fs||'1'); setSeg('seg-theme',st.set.theme||'auto');
}

// ── 시작
function bind(){
  document.querySelectorAll('.tabs button').forEach(b=>b.onclick=()=>go(b.dataset.go));
  $('word-back').onclick=()=>go(cur&&cur.from||'home');
  $('btn-set').onclick=()=>{ $('sheet').hidden=$('sheet-bg').hidden=false; renderAcct(); };
  $('btn-set-x').onclick=$('sheet-bg').onclick=()=>{ $('sheet').hidden=$('sheet-bg').hidden=true; };
  $('seg-font').onclick=e=>{ const b=e.target.closest('button'); if(!b) return; st.set.fs=b.dataset.v; applySettings(); saveSettings(); };
  $('seg-theme').onclick=e=>{ const b=e.target.closest('button'); if(!b) return; st.set.theme=b.dataset.v; applySettings(); saveSettings(); };
  $('seg-shape').onclick=e=>{ const b=e.target.closest('button'); if(!b) return; drawOf(cur.pid,cur.year).shape=b.dataset.v; setSeg('seg-shape',b.dataset.v); drawCard(); touch(); };
  $('seg-layout').onclick=e=>{ const b=e.target.closest('button'); if(!b) return; drawOf(cur.pid,cur.year).layout=b.dataset.v; setSeg('seg-layout',b.dataset.v); drawCard(); touch(); };
  $('bg-strip').onclick=e=>{ const b=e.target.closest('button'); if(!b) return; drawOf(cur.pid,cur.year).bg=b.dataset.id; renderStrip(); drawCard(); touch(); };
  $('w-words').onclick=e=>{ const b=e.target.closest('button'); if(!b) return; const i=+b.dataset.i, d=drawOf(cur.pid,cur.year);
    if(pick===null){ d.emph=[i,i]; pick=i; } else { d.emph=[Math.min(pick,i),Math.max(pick,i)]; pick=null; }
    renderWords(); drawCard(); touch(); };
  $('w-text').oninput=()=>{ const d=drawOf(cur.pid,cur.year); d.text=$('w-text').value.replace(/\s+/g,' ').trim(); const w=words(); d.emph=w.length>3?[0,1]:(w.length?[0,w.length-1]:null); pick=null;
    $('d-text-state').textContent='직접 고쳐 적음'; renderWords(); clearTimeout(drawCard.t); drawCard.t=setTimeout(drawCard,300); touch(); };
  $('w-reset').onclick=async()=>{ const d=drawOf(cur.pid,cur.year); const t=await bookText(d.b); d.text=t[d.c-1][d.v-1]; savePerson(cur.pid); openWord(cur.pid,cur.year,cur.from); };
  $('btn-save').onclick=saveImage;
  $('shot-x').onclick=()=>{ $('shot').hidden=true; $('shot-img').removeAttribute('src'); };
  try{ const mq=matchMedia('(prefers-color-scheme: dark)'); if(mq.addEventListener) mq.addEventListener('change',applySettings); else if(mq.addListener) mq.addListener(applySettings); }catch(e){}
  window.addEventListener('error',e=>{ try{ window.dispatchEvent(new CustomEvent('app-error',{detail:{msg:String(e.message||''),at:(e.filename||'')+':'+(e.lineno||'')}})); }catch(_){} });
}
// ── 구형 폰 살피기: 간격(gap) · webp 그림을 아는지 확인하고, 모르면 다른 방법으로
function showErr(m){ try{ const b=$('errbar'); b.textContent='문제가 생겼어요: '+m; b.hidden=false; b.onclick=()=>b.hidden=true; }catch(e){} }
function checkGap(){ try{ const f=document.createElement('div'); f.style.cssText='display:flex;flex-direction:column;row-gap:1px;position:absolute;visibility:hidden'; f.appendChild(document.createElement('div')); f.appendChild(document.createElement('div')); document.body.appendChild(f); const ok=f.scrollHeight===1; f.remove?f.remove():document.body.removeChild(f); return ok; }catch(e){ return false; } }
function checkWebp(){ return new Promise(res=>{ const i=new Image(); i.onload=()=>res(i.width===1); i.onerror=()=>res(false); i.src='data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA'; setTimeout(()=>res(false),1500); }); }
async function start(){
  window.addEventListener('error',e=>showErr(String(e.message||'')+' ('+String(e.filename||'').split('/').pop()+':'+(e.lineno||'')+')'));
  window.addEventListener('unhandledrejection',e=>showErr(String(e.reason&&e.reason.message||e.reason||'')));
  if(OLD||!checkGap()) document.documentElement.className+=' no-gap';
  if(OLD||!(await checkWebp())) window.BGS.forEach(b=>b.src=b.src.replace('.webp','.jpg'));
  applySettings(); bind();
  try{ await loadData(); }catch(e){ $('home-body').innerHTML='<div class="empty"><p>성경 자료를 불러오지 못했어요. 인터넷을 확인하고 다시 열어 주세요.</p></div>'; return; }
  if(fbReady()){
    try{ firebase.initializeApp(window.FIREBASE_CONFIG); auth=firebase.auth(); db=firebase.firestore(); auth.onAuthStateChanged(onUser); }catch(e){}
  }
  go('home'); renderAcct();
  if('serviceWorker' in navigator && location.protocol==='https:') navigator.serviceWorker.register('sw.js').catch(()=>{});
}
window.__app={st:()=>st,go,openWord,randomVerse,targetYear,ctxRange};
if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',start); else start();
})();
