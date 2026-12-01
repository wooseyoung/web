/* ===== 기본 ===== */
(()=>{
/* =========================================================
   설정 — 여기만 고치면 돼요
   ========================================================= */
const CONFIG={
  /* 책을 펼치면 이동할 주소. */
  storyUrl:b=>b.shared?`tales.html?story=${b.story}&book=${encodeURIComponent(b.docId)}`:`tales.html?story=${b.id}`,
  /* 지금 읽을 수 있게 만들어 둔 동화. 새 동화를 만들면 여기에 id 를 더하면 돼요. */
  ready:['hansel','jack','pigs'],
};
const canRead=b=>!!b.shared||(b.real&&CONFIG.ready.includes(b.id));

/* 실제로 읽을 수 있는 동화 3편 (id 는 tales.html 의 STORIES 이름과 같아야 해요)
   desc = 숫자를 눌렀을 때, 책장에서 책을 꺼냈을 때 카드에 나오는 짧은 소개 */
const REAL={
  hansel:{title:'헨젤과 그레텔',origin:'그림 형제',icon:'candy',
    desc:'숲에서 길을 잃은 남매 앞에 과자로 지은 집이 나타났어요. 들어가도 괜찮을까요?'},
  jack:{title:'잭과 콩나무',origin:'영국 옛이야기',icon:'bean',
    desc:'소 한 마리와 바꾼 콩 몇 알. 하룻밤 새 어디까지 자라날까요?'},
  pigs:{title:'아기 돼지 삼형제',origin:'영국 옛이야기',icon:'houses',
    desc:'짚, 나무, 벽돌로 집을 지은 세 형제. 늑대가 찾아오면 누구의 집이 버텨 낼까요?'},
};
/* =========================================================
   그림 재료
   ========================================================= */
const G=(d,fill)=>`<svg viewBox="0 0 20 20" fill="${fill?'currentColor':'none'}" stroke="${fill?'none':'currentColor'}" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const GLYPHS=[
  G('<path d="M4 15 8 5M8 15l4-10M12 15l4-10"/>'),
  G('<path d="M10 3v14M3 10h14M5 5l10 10M15 5 5 15"/>'),
  G('<path d="M10 2l1.8 6.2L18 10l-6.2 1.8L10 18l-1.8-6.2L2 10l6.2-1.8z"/>',1),
  G('<path d="M4 16V9l6-5 6 5v7zM8.5 16v-4h3v4"/>'),
  G('<path d="M2 8q2-3 4 0t4 0 4 0 4 0M2 13q2-3 4 0t4 0 4 0 4 0"/>'),
  G('<circle cx="5" cy="10" r="1.6"/><circle cx="10" cy="10" r="1.6"/><circle cx="15" cy="10" r="1.6"/>',1),
  G('<circle cx="10" cy="10" r="6"/><circle cx="10" cy="10" r="2"/>'),
  G('<path d="M3 16h4v-4h4V8h4V4h2"/>'),
  G('<path d="M13 3a7 7 0 1 0 4 12.5A6 6 0 0 1 13 3z"/>'),
  G('<path d="M5 4v12M10 4v12M15 4v12"/>'),
];
const I=d=>`<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const ICONS={
  candy:I('<path d="M22 86V50L50 26l28 24v36z"/><path d="M14 54 50 20l36 34"/><path d="M42 86V68a8 8 0 0 1 16 0v18"/><circle cx="32" cy="60" r="5"/><circle cx="68" cy="60" r="5"/><path d="M24 46q6.5 6 13 0 6.5 6 13 0 6.5 6 13 0 6.5 6 13 0"/><path d="M88 86V64"/><circle cx="88" cy="57" r="7"/><path d="M6 86h88"/>'),
  bean:I('<path d="M48 94C42 74 58 62 50 44S52 18 62 8"/><path d="M49 74c-13-1-19-9-17-16 10 1 15 7 17 16zM52 54c12-1 18-8 16-15-9 0-14 6-16 15zM55 32c-9 0-13-6-12-11 7 1 11 5 12 11z"/><path d="M60 15h26a7 7 0 0 0-7-9 9 9 0 0 0-16 1 6 6 0 0 0-3 8z"/><path d="M10 94h80"/>'),
  houses:I('<path d="M8 86V66l12-11 12 11v20zM36 86V58l14-13 14 13v28zM68 86V62l12-11 12 11v24z"/><path d="M16 86V76h8v10M46 86V72h8v14M76 86V74h8v12"/><path d="M38 64h24M70 68h20M70 73h20" opacity=".55"/><path d="M4 86h92"/>'),
};
const ARROW='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h15M13 6l6 6-6 6"/></svg>';

/* 읽을 수 있는 세 동화는 숫자 색과 같은 색 표지 (헨젤 과자색 · 잭 초록 · 돼지 분홍) */
const TALE_PAL={
  hansel:{sh:{bg:'#b0702f',fg:'#fff5e6'}},
  jack:{sh:{bg:'#247a37',fg:'#effaf1'}},
  pigs:{sh:{bg:'#cc4673',fg:'#fff0f5'}}
};
/* =========================================================
   책 만들기
   ========================================================= */
const $=q=>document.querySelector(q);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const eul=w=>{const c=String(w).trim().slice(-1).charCodeAt(0);return c>=0xAC00&&c<=0xD7A3&&(c-0xAC00)%28?'을':'를'};
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
function seeded(a){return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const rnd=seeded(1118);

/* 숫자 뒤에 숨은 세 동화 (책장에는 꽂지 않아요. 책장에는 모두가 쓴 책만 꽂혀요) */
const BOOKS=Object.keys(REAL).map((id,i)=>({id,real:true,...REAL[id],i,sh:TALE_PAL[id].sh,
  w:Math.round(44+rnd()*26),h:Math.round(236+rnd()*64),glyph:Math.floor(rnd()*GLYPHS.length)}));
const titleLen=t=>t.replace(/ /g,'').length+(t.split(' ').length-1)*.5;

/* =========================================================
   상태
   ========================================================= */
const S={scene:'intro',num:null,picked:null,map:{},open:null,busy:false,src:null,mode:null};
function deal(){
  const ids=Object.keys(REAL);
  for(let i=ids.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[ids[i],ids[j]]=[ids[j],ids[i]]}
  S.map={1:ids[0],2:ids[1],3:ids[2]};
  document.querySelectorAll('.num').forEach(b=>{ b.dataset.tale=S.map[+b.dataset.n] || '' });
}
deal();

/* =========================================================
   처음 화면 : 1 2 3  →  숫자 자리에서 바로 책이 나와요
   ========================================================= */
const intro=$('#intro');
function choose(n){
  if(S.scene!=='intro'||S.open||S.busy||intro.classList.contains('picking')) return;
  S.num=n; S.picked=S.map[n];
  intro.querySelectorAll('.num').forEach(b=>b.classList.toggle('chosen',+b.dataset.n===n));
  $('#pickMsg').textContent=`${['첫','두','세'][n-1]||n} 번째 책 꺼내는 중…`;
  intro.classList.add('picking');
  setTimeout(()=>openBook(BOOKS.find(b=>b.id===S.picked),'intro'),reduced?100:750);
}
intro.addEventListener('click',e=>{const b=e.target.closest('.num'); if(b) choose(+b.dataset.n)});
/* 숫자를 다시 섞고 처음 모습으로 */
function resetIntro(){
  deal(); S.num=null; S.picked=null;
  intro.classList.remove('picking');
  intro.querySelectorAll('.num').forEach(b=>b.classList.remove('chosen','gone'));
}

/* =========================================================
   화면 전환 : 1·2·3 / 모두가 쓴 책
   ========================================================= */
const views={intro,shelf:$('#shelf')};
function show(name){
  S.scene=name; document.body.dataset.scene=name;
  for(const k in views) views[k].classList.toggle('on',k===name);
  document.querySelectorAll('.switch button').forEach(b=>b.classList.toggle('on',b.dataset.scene===name));
}
function go(name){
  if(S.busy||(name===S.scene&&!S.open)) return;
  if(S.open) resetReveal();
  if(S.scene==='intro') resetIntro();
  show(name);
  if(name==='shelf'){ updateShelf(); loadShared() }
}
document.querySelector('.switch').addEventListener('click',e=>{const b=e.target.closest('button'); if(b) go(b.dataset.scene)});
intro.querySelector('.intro-foot').addEventListener('click',e=>{const b=e.target.closest('[data-go]'); if(b) go(b.dataset.go)});

/* =========================================================
   모두가 쓴 책 : 방문자들이 꾸며 꽂은 책 (가장 최근 책이 맨 앞)
   ========================================================= */
const scroller=$('#shelfScroll'), row=$('#shelfRow'), bar=$('#shelfBar');
function spineHTML(b){
  const fs=clamp((b.h-80)/titleLen(b.title),10,15).toFixed(1);
  const tip=`${esc(b.author||'누군가')}의 책`;
  return `<div class="slot shared" role="button" tabindex="0" data-i="${b.i}" aria-label="${esc(b.title)} (지은이 ${esc(b.author||'누군가')})" style="--w:${b.w};--h:${b.h};--d:180;--fs:${fs}">
    <span class="tip mono">${tip}</span>
    <div class="bk" style="--bg:${b.sh.bg};--fg:${b.sh.fg}">
      <svg class="fx" aria-hidden="true"></svg>
      <div class="f spine"><span class="sp-no mono"></span><span class="sp-title">${esc(b.title)}</span><span class="sp-glyph">${GLYPHS[b.glyph]}</span></div>
      <div class="f side"></div><div class="f lside"></div>
    </div><span class="ground"></span></div>`;
}
/* 책 순서: 기본은 가장 최근 책이 맨 앞. 꾹 눌러 옮긴 순서는 이 기기에 기억해요 (새로 꽂힌 책은 맨 앞) */
const ORDER_K='moduShelfOrder';
const readOrder=()=>{try{const v=JSON.parse(localStorage.getItem(ORDER_K)||'[]');return Array.isArray(v)?v:[]}catch(e){return []}};
const shelfList=()=>{ const pos=new Map(readOrder().map((id,k)=>[id,k]));
  return BOOKS.filter(b=>b.shared).sort((a,b)=>{ const pa=pos.has(a.docId)?pos.get(a.docId):-1, pb=pos.has(b.docId)?pos.get(b.docId):-1;
    return pa!==pb?pa-pb:String(b.created||'').localeCompare(String(a.created||'')) }) };
let shelfReady=false;
function buildShelf(){
  const L=shelfList();
  row.innerHTML=L.map(spineHTML).join('');
  $('#shelfEmpty').hidden=!shelfReady||L.length>0;
  $('#shelfHint').textContent=L.length?`${L.length}권 · 책을 눌러 꺼내 보세요. 꾹 누른 채 옮기면 자리를 바꿀 수 있어요.`:shelfReady?'':'책을 불러오는 중…';
  scroller.scrollLeft=0; updateShelf();
}
const slotOf=i=>row.querySelector(`.slot[data-i="${i}"]`);

/* 책 두께: 화면 가운데 위쪽에 눈이 있다고 보고, 책마다 보이는 윗면(종이)과 옆면(겉표지)을 원근대로 그려요.
   눈에서 가까운 책일수록 위에 그려서, 옆면이 옆 책 뒤로 자연스럽게 숨어요 */
function shelfFaces(){
  const slots=row.querySelectorAll('.slot'); if(!slots.length) return;
  const ex=innerWidth/2, ey=innerHeight*.28, f=.055, n=v=>v.toFixed(1);
  slots.forEach(s=>{
    const svg=s.querySelector('.fx'); if(!svg) return;
    const r=s.getBoundingClientRect(), w=r.width, h=r.height; if(!w) return;
    const X=x=>x+(ex-x)*f-r.left, Y=y=>y+(ey-y)*f-r.top;           // 책 뒤쪽 모서리가 보이는 곳 (책 왼쪽 위 기준)
    const bl=[X(r.left),Y(r.top)], br=[X(r.right),Y(r.top)];
    const P=a=>a.map(p=>n(p[0])+','+n(p[1])).join(' ');
    let out='';
    // 옆면: 눈이 책 오른쪽에 있으면 오른쪽 면, 왼쪽에 있으면 왼쪽 면
    if(ex>r.right+1||ex<r.left-1){
      const right=ex>r.right, x0=right?w:0, xb=right?br[0]:bl[0];
      const side=[[x0,0],[xb,br[1]],[xb,Y(r.bottom)],[x0,h]];
      out+=`<polygon class="cv" points="${P(side)}"/><polygon class="sd" points="${P(side)}"/><line class="eg" x1="${n(x0)}" y1="0" x2="${n(x0)}" y2="${n(h)}"/>`;
    }
    // 윗면: 앞쪽 겉표지 테두리 + 종이
    if(br[1]<-.5){
      const L=(s0,t)=>[(1-t)*(s0*w)+t*(bl[0]+s0*(br[0]-bl[0])),t*br[1]];
      const top=[[0,0],[w,0],br,bl], c=Math.min(.2,2.2/w);
      const pp=[L(c,.16),L(1-c,.16),L(1-c,.95),L(c,.95)];
      out+=`<polygon class="cv" points="${P(top)}"/><polygon class="tp" points="${P(top)}"/><polygon class="pp" points="${P(pp)}"/>`;
      for(const k of [.3,.5,.7]){const a=L(c+(1-2*c)*k,.2),b=L(c+(1-2*c)*k,.92); out+=`<line class="pl" x1="${n(a[0])}" y1="${n(a[1])}" x2="${n(b[0])}" y2="${n(b[1])}"/>`}
    }
    svg.innerHTML=out;
    s.style.setProperty('--zi',String(1000-Math.round(Math.abs(r.left+w/2-ex)/4)));
  });
}
function updateShelf(){
  const sl=scroller.scrollLeft, left=row.getBoundingClientRect().left;
  row.style.setProperty('--po',(innerWidth/2-left).toFixed(1)+'px');
  shelfFaces();
  const max=scroller.scrollWidth-scroller.clientWidth, vis=Math.min(1,scroller.clientWidth/scroller.scrollWidth);
  bar.parentNode.style.visibility=max>2?'':'hidden';
  bar.style.width=(vis*100)+'%'; bar.style.left=(max>0?sl/max*(1-vis)*100:0)+'%';
}
let shelfRaf=0;
scroller.addEventListener('scroll',()=>{ if(!shelfRaf) shelfRaf=requestAnimationFrame(()=>{shelfRaf=0;updateShelf()}) },{passive:true});
scroller.addEventListener('wheel',e=>{
  if(S.open) return;
  if(Math.abs(e.deltaY)>Math.abs(e.deltaX)){ e.preventDefault(); stopShelfAnim(); scroller.scrollLeft+=e.deltaY }
},{passive:false});
let shelfAnim=0;
const stopShelfAnim=()=>{cancelAnimationFrame(shelfAnim);shelfAnim=0};
function scrollShelfTo(i,dur){
  stopShelfAnim();
  const s=slotOf(i), from=scroller.scrollLeft;
  const to=clamp(s.offsetLeft+s.offsetWidth/2-scroller.clientWidth/2,0,scroller.scrollWidth-scroller.clientWidth);
  if(reduced||dur<=0){scroller.scrollLeft=to;return}
  const t0=performance.now(), ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
  const step=now=>{const t=Math.min(1,(now-t0)/dur); scroller.scrollLeft=from+(to-from)*ease(t); if(t<1) shelfAnim=requestAnimationFrame(step); else shelfAnim=0};
  shelfAnim=requestAnimationFrame(step);
}
/* 마우스로 끌어서 넘기기 */
let drag=null, dragMoved=false;
scroller.addEventListener('pointerdown',e=>{ dragMoved=false; if(e.pointerType!=='mouse'||e.button!==0) return; stopShelfAnim(); drag={x:e.clientX,sl:scroller.scrollLeft} });
addEventListener('pointermove',e=>{ if(!drag) return; const dx=e.clientX-drag.x; if(!dragMoved&&Math.abs(dx)>6){dragMoved=true;scroller.classList.add('dragging')} if(dragMoved) scroller.scrollLeft=drag.sl-dx });
addEventListener('pointerup',()=>{ if(drag){drag=null;scroller.classList.remove('dragging')} });
row.addEventListener('click',e=>{
  if(dragMoved){dragMoved=false;return}
  const s=e.target.closest('.slot'); if(s) openBook(BOOKS[+s.dataset.i],'shelf');
});
/* 책 자리 옮기기: 책을 꾹 누르면(0.35초) 살짝 들리고, 그대로 옆으로 옮기면 자리가 바뀌어요 */
let pick=null, holdT=0;
row.addEventListener('pointerdown',e=>{
  const s=e.target.closest('.slot'); if(!s||S.open||(e.pointerType==='mouse'&&e.button!==0)) return;
  clearTimeout(holdT); const x0=e.clientX, y0=e.clientY;
  const off=()=>{ removeEventListener('pointermove',mv); removeEventListener('pointerup',off); removeEventListener('pointercancel',off); clearTimeout(holdT) };
  const mv=ev=>{ if(!pick&&Math.hypot(ev.clientX-x0,ev.clientY-y0)>7) off() };
  addEventListener('pointermove',mv); addEventListener('pointerup',off); addEventListener('pointercancel',off);
  holdT=setTimeout(()=>{ off(); startPick(s,x0) },350);
});
function startPick(s,x){
  stopShelfAnim(); drag=null; scroller.classList.remove('dragging'); dragMoved=true;   // 놓을 때 책이 열리지 않게
  pick={s,x,lastX:x,raf:0}; s.classList.add('picking'); row.classList.add('reordering');
  try{ navigator.vibrate&&navigator.vibrate(10) }catch(e){}
  const loop=()=>{ if(!pick) return; const r=scroller.getBoundingClientRect(), ed=Math.min(90,r.width*.12);
    const v=pick.lastX<r.left+ed?-(r.left+ed-pick.lastX)/ed*14:pick.lastX>r.right-ed?(pick.lastX-(r.right-ed))/ed*14:0;
    if(v){ const b=scroller.scrollLeft; scroller.scrollLeft+=v; pick.x-=scroller.scrollLeft-b; movePick() }
    pick.raf=requestAnimationFrame(loop) };
  pick.raf=requestAnimationFrame(loop);
}
function movePick(){
  const s=pick.s; s.style.translate=`${pick.lastX-pick.x}px 0`;
  const r=s.getBoundingClientRect(), cx=r.left+r.width/2, nx=s.nextElementSibling, pv=s.previousElementSibling;
  const mid=el=>{const q=el.getBoundingClientRect(); return q.left+q.width/2};
  let other=null, after=false;
  if(nx&&cx>mid(nx)){ other=nx; after=true } else if(pv&&cx<mid(pv)) other=pv;
  if(!other) return;
  const vis=r.left, o0=other.getBoundingClientRect().left;
  after?other.after(s):other.before(s);
  s.style.translate='0px 0'; const lay=s.getBoundingClientRect().left;
  pick.x=pick.lastX-(vis-lay); s.style.translate=`${vis-lay}px 0`;
  const o1=other.getBoundingClientRect().left;                      // 옆 책은 비켜 주듯 미끄러져요
  other.animate([{translate:`${o0-o1}px 0`},{translate:'0px 0'}],{duration:220,easing:'cubic-bezier(.2,.7,.3,1)'});
}
addEventListener('pointermove',e=>{ if(!pick) return; pick.lastX=e.clientX; movePick() });
scroller.addEventListener('touchmove',e=>{ if(pick) e.preventDefault() },{passive:false});
row.addEventListener('contextmenu',e=>{ if(pick||holdT) e.preventDefault() });
function dropPick(){
  if(!pick) return; const s=pick.s; cancelAnimationFrame(pick.raf); pick=null;
  const t=parseFloat(s.style.translate)||0;
  s.animate([{translate:`${t}px 0`},{translate:'0px 0'}],{duration:200,easing:'ease-out'}); s.style.translate='';
  s.classList.remove('picking'); row.classList.remove('reordering');
  try{ localStorage.setItem(ORDER_K,JSON.stringify([...row.querySelectorAll('.slot')].map(el=>BOOKS[+el.dataset.i].docId))) }catch(e){}
  updateShelf();
}
addEventListener('pointerup',dropPick); addEventListener('pointercancel',dropPick);
row.addEventListener('keydown',e=>{
  const s=e.target.closest('.slot'); if(!s) return;
  if(e.key==='Enter'||e.key===' '){e.preventDefault(); openBook(BOOKS[+s.dataset.i],'shelf')}
});
row.addEventListener('focusin',e=>{const s=e.target.closest('.slot'); if(s&&!S.open) s.scrollIntoView({inline:'nearest',block:'nearest'})});

/* =========================================================
   책 꺼내기 → 표지 + 카드 → 펼치기
   ========================================================= */
const rv=$('#reveal'), rvBook=$('#rvBook'), rvCover=$('#rvCover'), rvCard=$('#rvCard'), rvSpine=$('#rvSpine'), rvRead=$('#rvRead');
let geo=null;
function layout(){
  const vw=innerWidth, vh=innerHeight, narrow=vw<720;
  let H;
  if(narrow) H=Math.min(380,vh*.42,vw*.72);
  else{ const cardW=Math.min(340,vw*.32); H=Math.min(440,vh*.58,vw-cardW-48-90) }
  H=Math.round(H); return {H,C:H,narrow};
}
function startTransform(mode,faceEl,H,T){
  const r=faceEl.getBoundingClientRect();
  const cx=r.left+r.width/2, cy=r.top+r.height/2;
  const s=mode==='intro'?r.height*.8/H:r.height/H;
  const rx=0, rz=0;
  // 책등이 화면 바로 그 깊이(z=0)에 오게 T/2 만큼 앞으로: 원근 때문에 책장 책보다 작아 보이지 않게
  return {s,cx,cy,rx,rz,t:`translate3d(${cx}px,${cy-H/2}px,${(T/2).toFixed(2)}px) scale3d(${s},${s},${s}) rotateX(${rx}deg) rotateZ(${rz}deg) rotateY(90deg)`};
}
const tf=(x,y,z,s,rx,rz,ry)=>`translate3d(${x}px,${y}px,${z}px) scale3d(${s},${s},${s}) rotateX(${rx}deg) rotateZ(${rz}deg) rotateY(${ry}deg)`;

/* 책장(또는 숫자)에서 날아갈 때는 그 자리를 똑바로 보는 원근으로: 내려앉을 때 책 옆면이 보였다 사라지지 않게 */
const rvStage=$('.rv-stage');
function stageFrom(st0,dur,opening){
  const at=`${st0.cx.toFixed(1)}px ${st0.cy.toFixed(1)}px`;
  if(opening){ rvStage.style.transition='none'; rvStage.style.perspectiveOrigin=at; void rvStage.offsetWidth;
    rvStage.style.transition=`perspective-origin ${dur}ms cubic-bezier(.3,.1,.2,1)`; rvStage.style.perspectiveOrigin='50% 50%' }
  else{ rvStage.style.transition=`perspective-origin ${dur}ms cubic-bezier(.4,0,.2,1)`; rvStage.style.perspectiveOrigin=at }
}
function stageReset(){ rvStage.style.transition='none'; rvStage.style.perspectiveOrigin=''; rvStage.style.perspective='' }
/* 책장 책과 같은 눈높이·원근: 책장은 화면 가운데 위(28%)에 눈이 있다고 보고 윗면·옆면을 그려요(shelfFaces).
   날아가는 책도 책장 쪽 끝에서는 같은 눈 위치·같은 깊이감으로 보여서, 꽂히는 순간 모양이 바뀌지 않아요 */
const SHELF_EYE=()=>[innerWidth/2,innerHeight*.28], SHELF_F=.055;
function shelfStage(st0){ const [ex,ey]=SHELF_EYE(); return {o:`${ex.toFixed(1)}px ${ey.toFixed(1)}px`, p:Math.round(st0.s*geo.H*(1/SHELF_F-1))+'px'} }
function stageShelf(st0,dur,opening){
  const z=shelfStage(st0), ease=opening?'cubic-bezier(.3,.1,.2,1)':'cubic-bezier(.4,0,.2,1)';
  if(opening){ rvStage.style.transition='none'; rvStage.style.perspectiveOrigin=z.o; rvStage.style.perspective=z.p; void rvStage.offsetWidth;
    rvStage.style.transition=`perspective-origin ${dur}ms ${ease},perspective ${dur}ms ${ease}`; rvStage.style.perspectiveOrigin='50% 50%'; rvStage.style.perspective='' }
  else{ rvStage.style.transition=`perspective-origin ${dur}ms ${ease},perspective ${dur}ms ${ease}`; rvStage.style.perspectiveOrigin=z.o; rvStage.style.perspective=z.p }
}
/* 꾸민 겉표지가 있는 책: 꺼내 놓은 동안만 책등에 꾸민 책등을 보여 줘요 (날아갈 때는 책장의 책등 그대로) */
function stripSpine(on){
  const b=S.open, st=b&&b.shared&&b.cover&&b.strip; if(!st) return;
  if(on){ rvSpine.className='rv-spine shelf img'; rvSpine.innerHTML='<i class="sp-img" aria-hidden="true"></i>'; cutStrip(rvSpine.firstChild,b,st.F,st.S) }
  else{ rvSpine.className='rv-spine shelf'; rvSpine.innerHTML=plainSpine(b) }
}
const plainSpine=b=>`<span class="sp-no mono"></span><span class="sp-title">${esc(b.title)}</span><span class="sp-glyph">${GLYPHS[b.glyph]}</span>`;
function cutStrip(el,b,x,wid){ const st=b.strip; el.style.backgroundImage=`url("${b.cover}")`; el.style.backgroundSize=`${(st.W/wid*100).toFixed(4)}% 100%`; el.style.backgroundPosition=`${(st.W>wid?x/(st.W-wid)*100:0).toFixed(4)}% 0` }
try{ CSS.registerProperty({name:'--t',syntax:'<number>',inherits:true,initialValue:'40'}) }catch(e){}

/* 꺼낸 책: 끌면 360° 빙글 돌려 볼 수 있고, 그냥 누르면 펼쳐져요 */
const spin={rx:0,ry:0,drag:null,moved:false};
const spinTf=(rx,ry)=>`translate3d(${geo.tx}px,${geo.ty}px,0px) scale3d(1,1,1) rotateX(${rx.toFixed(2)}deg) rotateZ(0deg) rotateY(${ry.toFixed(2)}deg)`;
const axisOrigin=()=>`0px ${geo.H/2}px ${-geo.T/2}px`, midOrigin=()=>`${geo.C/2}px ${geo.H/2}px ${-geo.T/2}px`;
rvBook.addEventListener('pointerdown',e=>{
  if(!S.open||S.busy||!rv.classList.contains('card-on')||e.button!==0) return;
  spin.drag={x:e.clientX,y:e.clientY,rx:spin.rx,ry:spin.ry,id:e.pointerId}; spin.moved=false;
});
rvBook.addEventListener('pointermove',e=>{
  const d=spin.drag; if(!d||e.pointerId!==d.id) return;
  const dx=e.clientX-d.x, dy=e.clientY-d.y;
  if(!spin.moved){
    if(Math.hypot(dx,dy)<6) return;
    spin.moved=true; rv.classList.add('spinning'); rvBook.style.transformOrigin=midOrigin();   // 책 가운데를 축으로
    try{ rvBook.setPointerCapture(e.pointerId) }catch(x){}
  }
  spin.ry=d.ry+dx*.55; spin.rx=Math.max(-35,Math.min(35,d.rx-dy*.3));
  rvBook.style.transform=spinTf(spin.rx,spin.ry);
});
const spinEnd=e=>{ const d=spin.drag; if(!d||e.pointerId!==d.id) return; spin.drag=null; rv.classList.remove('spinning') };
rvBook.addEventListener('pointerup',spinEnd); rvBook.addEventListener('pointercancel',spinEnd); rvBook.addEventListener('lostpointercapture',spinEnd);
/* 펼치거나 닫기 전에 앞표지가 보이게 되돌려요 */
function unspin(then){
  const ry=((spin.ry%360)+540)%360-180, rx=spin.rx;
  S.busy=true; spin.drag=null; rv.classList.remove('spinning');
  const a=rvBook.animate([{transform:spinTf(rx,ry)},{transform:spinTf(0,0)}],{duration:reduced?1:380+Math.abs(ry)*1.4,easing:'cubic-bezier(.4,0,.2,1)'});
  rvBook.style.transform=spinTf(0,0);
  a.onfinish=()=>{ spin.rx=spin.ry=0; rvBook.style.transformOrigin=axisOrigin(); rvBook.style.transform=tf(geo.tx,geo.ty,0,1,0,0,0); S.busy=false; then() };
}

function fill(b,mode){
  const c=b.sh;
  rvBook.style.setProperty('--bg',c.bg); rvBook.style.setProperty('--fg',c.fg);
  const st=b.shared&&b.cover&&b.strip, rvBack=rvBook.querySelector('.rv-back');
  rvBook.classList.toggle('strip',!!st);
  /* 한 장짜리 겉표지에서 면 하나만 보이게: 너비 wid 인 면을 왼쪽에서 x 만큼 떨어진 자리에서 잘라요 */
  const cut=(el,x,wid)=>{el.style.backgroundImage=`url("${b.cover}")`;el.style.backgroundSize=`${(st.W/wid*100).toFixed(4)}% 100%`;el.style.backgroundPosition=`${(st.W>wid?x/(st.W-wid)*100:0).toFixed(4)}% 0`};
  rvBack.style.backgroundImage=rvBack.style.backgroundSize=rvBack.style.backgroundPosition='';
  rvSpine.className='rv-spine shelf';
  rvSpine.innerHTML=plainSpine(b);   // 꾸민 책등은 꺼내 놓은 뒤에 (stripSpine)
  if(st) cut(rvBack,0,st.F);
  $('#rvFront').innerHTML=st
    ?`<i class="cv-img cv-strip" role="img" aria-label="${esc(b.title)} 표지"></i>`
    :b.shared&&b.cover
    ?`<img class="cv-img" src="${b.cover}" alt="${esc(b.title)} 표지">`
    :b.shared
    ?`<h3 class="cv-title">${esc(b.title)}</h3><i class="cv-rule"></i><div class="cv-icon">${ICONS[b.icon]}</div><p class="cv-by mono">지은이 ${esc(b.author||'누군가')}</p>`
    :`<h3 class="cv-title">${esc(b.title)}</h3><i class="cv-rule"></i><div class="cv-icon">${b.real?ICONS[b.icon]:GLYPHS[b.glyph]}</div><p class="cv-by mono">${b.real?b.origin:'준비 중'}</p>`;
  if(st) cut($('#rvFront .cv-strip'),st.F+st.S,st.F);
  $('#rvPage').innerHTML='';
  $('#rvTitle').textContent=b.title;
  $('#rvDesc').textContent=b.desc;
  rvRead.disabled=!canRead(b);
  rvRead.innerHTML=!canRead(b)?'준비 중이에요':mode==='intro'?`이야기 시작하기 ${ARROW}`:`책 펼치기 ${ARROW}`;
  rv.dataset.theme=mode;
}

/* 책이 어디에서 나왔는지 : 숫자 / 책장의 책등 */
const sourceOf=(b,mode)=>mode==='shelf'?slotOf(b.i):intro.querySelector('.num.chosen');
const faceOf=(src,mode)=>src.querySelector(mode==='shelf'?'.spine':'.digit');
function openBook(b,mode){
  if(S.open||S.busy) return;
  S.busy=true; S.open=b; S.mode=mode;
  stopShelfAnim();
  const src=sourceOf(b,mode), face=faceOf(src,mode);
  const g=layout();
  const r=face.getBoundingClientRect();
  const s=mode==='intro'?r.height*.8/g.H:r.height/g.H;
  const T=mode==='intro'?40:Math.max(22,(mode==='shelf'?r.width:r.height)/s);   // 책장에 꽂힌 책과 똑같은 두께로 날아가요 (위쪽 제한 없이)
  const Ts=(b.shared&&b.cover&&b.strip)?Math.max(18,g.C*b.strip.S/b.strip.F):T;   // 꺼내 놓은 뒤: 꾸민 책과 같은 두께 비율
  spin.rx=spin.ry=0; spin.drag=null;
  rvBook.style.transition='none';
  const fsBase=mode==='shelf'?parseFloat(src.style.getPropertyValue('--fs'))*parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--u')||1)
    :16*s;
  rvBook.style.setProperty('--H',g.H); rvBook.style.setProperty('--C',g.C); rvBook.style.setProperty('--t',T.toFixed(1));
  rvBook.style.setProperty('--k',(1/s).toFixed(3)); rvBook.style.setProperty('--sfs',(fsBase/s).toFixed(1));
  rvBook.style.transformOrigin=`0px ${g.H/2}px ${-T/2}px`;
  fill(b,mode);
  rvCover.getAnimations().forEach(a=>a.cancel()); rvCover.style.transform='';
  rv.hidden=false; rv.classList.remove('card-on');
  // 카드 크기를 먼저 재고 책 자리를 정해요
  const cardH=rvCard.offsetHeight, cardW=rvCard.offsetWidth;
  let tx,ty;
  if(g.narrow){ tx=innerWidth/2-g.C/2; ty=Math.max(64,(innerHeight-cardH-24-g.H)/2+20) }
  else{ const total=g.C+48+cardW; tx=innerWidth/2-total/2; ty=innerHeight/2-g.H/2+12 }
  geo={...g,T,T0:T,Ts,tx,ty,cardW,cardH};
  const st0=startTransform(mode,face,g.H,T);
  (mode==='shelf'?stageShelf:stageFrom)(st0,reduced?1:1150,true); rvBook.classList.add('flying');
  const end=tf(tx,ty,0,1,0,0,0);
  const mid=tf((st0.cx+tx)/2,Math.min(st0.cy-g.H/2,ty)-40,90,(st0.s+1)/2,st0.rx/2,st0.rz/2,50);
  src.classList.add('gone'); S.src=src;
  requestAnimationFrame(()=>rv.classList.add('on'));
  const a=rvBook.animate([{transform:st0.t},{transform:mid,offset:.5},{transform:end}],{duration:reduced?1:1150,easing:'cubic-bezier(.3,.1,.2,1)',fill:'forwards'});
  a.onfinish=()=>{
    rvBook.style.transform=end; a.cancel(); rvBook.classList.remove('flying');
    if(geo.Ts!==geo.T0){ rvBook.style.transition='--t .45s ease'; rvBook.style.setProperty('--t',geo.Ts.toFixed(1)); geo.T=geo.Ts; rvBook.style.transformOrigin=axisOrigin() }
    stripSpine(true);   // 앞을 보고 있을 때 바꿔요: 책등은 안 보이는 쪽이라 바뀌는 게 보이지 않아요
    if(g.narrow){ rvCard.style.left=''; rvCard.style.top='' }
    else{ rvCard.style.left=(tx+g.C+48)+'px'; rvCard.style.top=(ty+g.H/2-cardH/2)+'px' }
    rv.classList.add('card-on'); S.busy=false;
    (canRead(b)?rvRead:$('#rvX')).focus({preventScroll:true});
  };
}
function closeBook(){
  if(!S.open||S.busy) return;
  if(spin.rx||spin.ry){ unspin(closeBook); return }
  S.busy=true;
  rv.classList.remove('card-on');
  const b=S.open, mode=S.mode, src=S.src;
  /* 책장 책과 똑같은 모습으로 돌아가요: 책등은 책장의 책등, 두께도 책장 책 두께 */
  stripSpine(false);
  if(geo.T!==geo.T0){ rvBook.style.transition='--t .3s ease'; rvBook.style.setProperty('--t',geo.T0.toFixed(1)); geo.T=geo.T0; rvBook.style.transformOrigin=axisOrigin() }
  const st0=startTransform(mode,faceOf(src,mode),geo.H,geo.T);
  (mode==='shelf'?stageShelf:stageFrom)(st0,reduced?1:900,false); rvBook.classList.add('flying');
  const end=tf(geo.tx,geo.ty,0,1,0,0,0);
  const mid=tf((st0.cx+geo.tx)/2,Math.min(st0.cy-geo.H/2,geo.ty)-40,90,(st0.s+1)/2,st0.rx/2,st0.rz/2,50);
  rv.classList.remove('on');
  const a=rvBook.animate([{transform:end},{transform:mid,offset:.5},{transform:st0.t}],{duration:reduced?1:900,easing:'cubic-bezier(.4,0,.2,1)',fill:'forwards'});
  a.onfinish=()=>{
    /* 책장 책을 먼저 그 자리에 보이고, 날아온 책은 아주 짧게 사라져요 (모양이 같아서 이어져 보여요) */
    src.classList.remove('gone');
    const fin=()=>{ rv.hidden=true; a.cancel(); fade&&fade.cancel(); S.open=null; S.src=null; S.busy=false; stageReset(); rvBook.classList.remove('flying');
      if(mode==='intro') resetIntro(); else try{ src.focus({preventScroll:true,focusVisible:false}) }catch(e){ src.focus({preventScroll:true}) } };
    const fade=(mode==='shelf'&&!reduced)?rvBook.animate([{opacity:1},{opacity:0}],{duration:140,easing:'ease-out',fill:'forwards'}):null;
    if(fade) fade.onfinish=fin; else fin() };
}
function readBook(){
  const b=S.open; if(!b||S.busy) return;
  if(!canRead(b)){ rvRead.classList.remove('nope'); void rvRead.offsetWidth; rvRead.classList.add('nope'); return }
  if(spin.rx||spin.ry){ unspin(readBook); return }
  S.busy=true; rv.classList.remove('card-on');
  const {H,C,tx,ty}=geo, vw=innerWidth, vh=innerHeight;
  const sc=Math.min(1.12,(vw*.9)/(2*C),(vh*.84)/H);
  const centre=tf(vw/2,vh/2-H/2,0,sc,0,0,0);
  const D1=reduced?1:950, D2=reduced?1:1100;
  rvBook.animate([{transform:tf(tx,ty,0,1,0,0,0)},{transform:centre}],{duration:D1,easing:'cubic-bezier(.4,0,.2,1)',fill:'forwards'});
  const open=rvCover.animate([{transform:'rotateY(0deg)'},{transform:'rotateY(-168deg)'}],{duration:D2,delay:reduced?0:250,easing:'cubic-bezier(.45,.05,.3,1)',fill:'forwards'});
  open.onfinish=()=>{
    const k=Math.max(vw/(C*.62),vh/(H*.7));
    rvBook.animate([{transform:centre},{transform:tf(vw/2-k*C/2,vh/2-H/2,0,k,0,0,0)}],{duration:reduced?1:900,easing:'cubic-bezier(.5,0,.2,1)',fill:'forwards'});
    $('#paper').classList.add('on');
    setTimeout(()=>{ openStory(CONFIG.storyUrl(b)) },reduced?50:820);
  };
}
/* =========================================================
   동화는 이 화면 위에 겹쳐 열려요 (안쪽 창)
   - 그래야 이 페이지가 받은 Claude(AI) 연결을 동화에서도 쓸 수 있어요
   ========================================================= */
const story=$('#story'), frame=$('#storyFrame');
function openStory(url){
  frame.src=url; story.hidden=false; void story.offsetWidth; story.classList.add('on');
  try{ frame.focus() }catch(e){}
}
function closeStory(){
  story.classList.remove('on');
  setTimeout(()=>{ story.hidden=true; frame.src='about:blank'; resetReveal(); if(S.scene==='intro') resetIntro() },reduced?0:560);
}
window.__backToMain=to=>{closeStory();if(to==='shelf') setTimeout(()=>{go('shelf');loadShared(true)},reduced?0:620)};
let aiSample;                         /* undefined: 아직 모름 · null: 쓸 수 없음 */
async function parentSample(){
  if(aiSample!==undefined) return aiSample;
  try{ const c=window.claude; aiSample=(c&&typeof c.use==='function')?await c.use('sample'):null }catch(e){ aiSample=null }
  return aiSample;
}
const aiJobs=new Map();
addEventListener('message',async e=>{
  if(e.source!==frame.contentWindow) return;
  const d=e.data; if(!d||typeof d!=='object') return;
  const reply=m=>{ try{ e.source.postMessage(m,'*') }catch(x){} };
  if(d.k==='home'){ closeStory(); return }
  if(d.k==='ai-hello'){ reply({k:'ai-ack',ok:!!(await parentSample())}); return }
  if(d.k==='ai-abort'){ const j=aiJobs.get(d.id); if(j) j.abort(); return }
  if(d.k==='ai-req'&&typeof d.input==='string'&&d.input.length<60000){
    const s=await parentSample();
    if(!s){ reply({k:'ai-err',id:d.id,code:'unavailable',message:'sample unavailable'}); return }
    const ac=new AbortController(); aiJobs.set(d.id,ac); let last=0;
    try{
      const r=await s(d.input,{signal:ac.signal,modelTier:d.tier==='quick'?'quick':'default',cache:false,
        onText:({text})=>{ const t=Date.now(); if(t-last>300){ last=t; reply({k:'ai-text',id:d.id,n:String(text||'').length}) } }});
      reply({k:'ai-done',id:d.id,text:r&&r.text!=null?String(r.text):String(r||'')});
    }catch(err){
      reply({k:'ai-err',id:d.id,code:(err&&err.code)||'error',message:String((err&&err.message)||'')});
    }finally{ aiJobs.delete(d.id) }
  }
});
function resetReveal(){
  spin.rx=spin.ry=0; spin.drag=null; rv.classList.remove('spinning'); stageReset();
  rvBook.getAnimations().forEach(a=>a.cancel()); rvCover.getAnimations().forEach(a=>a.cancel());
  rvCover.style.transform=''; rv.classList.remove('on','card-on'); rv.hidden=true; $('#paper').classList.remove('on');
  if(S.src) S.src.classList.remove('gone');
  S.open=null; S.src=null; S.busy=false;
}
rvRead.addEventListener('click',readBook);
rvBook.addEventListener('click',()=>{ if(spin.moved){ spin.moved=false; return } readBook() });
$('#rvX').addEventListener('click',closeBook);
$('#veil').addEventListener('click',closeBook);
/* 동화에서 '뒤로 가기'로 돌아왔을 때 화면 정리 */
addEventListener('pageshow',e=>{ if(e.persisted){ resetReveal(); if(S.scene==='intro') resetIntro() } });

/* =========================================================
   키보드 · 화면 크기
   ========================================================= */
addEventListener('keydown',e=>{
  if(e.key==='Escape'){ if(S.open) closeBook(); return }
  if(S.scene==='intro'&&['1','2','3'].includes(e.key)){ choose(+e.key); return }
  if(S.open) return;
  if(S.scene==='shelf'&&(e.key==='ArrowRight'||e.key==='ArrowLeft')&&!e.target.closest?.('.slot')){
    scroller.scrollBy({left:(e.key==='ArrowRight'?1:-1)*240,behavior:'smooth'})
  }
});
function sizeShelf(){ document.documentElement.style.setProperty('--u',clamp((innerHeight-250)/400,.6,1).toFixed(3)); alignHeads() }
/* '모두가 쓴 책' 제목을 '숫자 하나를 골라 주세요'와 같은 높이에 둬요 (탭을 바꿔도 제목이 제자리에) */
function alignHeads(){
  const h=intro.querySelector('.intro-copy h1'), head=document.querySelector('.shelf-head'); if(!h||!head) return;
  head.style.top=Math.round(h.getBoundingClientRect().top)+'px';
}
try{ document.fonts.ready.then(alignHeads) }catch(e){}
let lastW=innerWidth, rT=0;
addEventListener('resize',()=>{
  clearTimeout(rT);
  rT=setTimeout(()=>{
    sizeShelf(); updateShelf();
    if(innerWidth!==lastW){ lastW=innerWidth; if(S.open){ resetReveal(); if(S.scene==='intro') resetIntro() } }
  },150);
});

/* =========================================================
   모두가 쓴 책 — 방문자가 꽂은 책을 책장에 꽂아요 (shelf.js)
   ========================================================= */
const SHARED_IDS=new Set(); let sharedAt=0, sharedBusy=false;
const inkOf=hex=>{const n=parseInt(hex.slice(1),16),r=n>>16&255,g=n>>8&255,bl=n&255;return (0.299*r+0.587*g+0.114*bl)/255>.62?'#2a1f14':'#fbf6ea'};
const hashOf=s=>{let h=2166136261;for(const c of s){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return h>>>0};
function sharedBook(d){
  const r=seeded(hashOf(d.id)), ink=inkOf(d.color), base=REAL[d.story], t=new Date(d.created);
  const when=isNaN(t)?'':` · ${t.getMonth()+1}월 ${t.getDate()}일`;
  const cover=/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+\/=]+$/.test(d.cover||'')?d.cover:'';
  const bk={id:'shared-'+d.id,docId:d.id,shared:true,real:true,story:d.story,title:d.title,author:d.author||'',created:d.created||'',origin:base.title,icon:base.icon,cover,
    desc:`‘${base.title}’${when}`,
    i:BOOKS.length,sh:{bg:d.color,fg:ink},
    w:Math.round(46+r()*22),h:Math.round(240+r()*56),glyph:Math.floor(r()*GLYPHS.length)};
  /* 뒤표지|책등|앞표지 한 장이면(가로가 세로의 두 배보다 길면) 면마다 잘라 붙여요 */
  if(cover){ const im=new Image(); im.onload=()=>{ const W=im.naturalWidth, F=im.naturalHeight; if(W>F*2&&W<F*2.6) bk.strip={W,F,S:W-2*F} }; im.src=cover }
  return bk;
}
async function loadShared(force){
  if(!window.ModuShelf||!ModuShelf.on){ if(!shelfReady){ shelfReady=true; buildShelf() } return }
  if(sharedBusy||(!force&&Date.now()-sharedAt<15000)) return;
  sharedBusy=true;
  try{
    const list=await ModuShelf.list(60); sharedAt=Date.now();
    const fresh=list.filter(d=>!SHARED_IDS.has(d.id)).reverse();   // 오래된 것부터 앞에 끼워서, 가장 최근 책이 맨 앞에 와요
    for(const d of fresh){ SHARED_IDS.add(d.id); BOOKS.push(sharedBook(d)) }
    if((fresh.length||!shelfReady)&&!S.open){ shelfReady=true; buildShelf() }
  }catch(e){ console.warn('모두가 쓴 책',e) }
  finally{ sharedBusy=false; if(!shelfReady&&!S.open){ shelfReady=true; buildShelf() } }
}
sizeShelf(); buildShelf(); show('intro'); loadShared(true);
/* 밝은 화면 ↔ 어두운 화면 */
const themeBtn=$('#themeBtn');
const syncThemeBtn=()=>{ const d=document.documentElement.getAttribute('data-theme')==='dark'; themeBtn.setAttribute('aria-pressed',String(d)); themeBtn.setAttribute('aria-label',d?'밝은 화면으로':'어두운 화면으로'); themeBtn.title=d?'밝은 화면':'어두운 화면' };
themeBtn.addEventListener('click',()=>{
  const dark=document.documentElement.getAttribute('data-theme')!=='dark';
  try{ localStorage.setItem(window.__theme.K,dark?'dark':'light') }catch(e){}
  window.__theme.set(); syncThemeBtn();
  try{ frame.contentWindow.__theme&&frame.contentWindow.__theme.set() }catch(e){}
});
addEventListener('storage',e=>{ if(window.__theme&&e.key===window.__theme.K) syncThemeBtn() });
try{ matchMedia('(prefers-color-scheme: dark)').addEventListener('change',syncThemeBtn) }catch(e){}
syncThemeBtn();
if(location.hash==='#shelf'){ go('shelf'); history.replaceState(null,'',location.pathname) }
/* 쉬는 틈에 동화 책 페이지를 미리 받아 둬요: 책을 펼칠 때 빨리 열리게 */
addEventListener('load',()=>{(window.requestIdleCallback||(f=>setTimeout(f,800)))(()=>{try{ fetch('tales.html').then(r=>r.text()).then(t=>{ for(const m of t.matchAll(/(?:href|src)="((?:css|js)\/[^"]+)"/g)){ const l=document.createElement('link'); l.rel='prefetch'; l.href=m[1]; document.head.appendChild(l) } }).catch(()=>{}) }catch(e){}})});
})();
