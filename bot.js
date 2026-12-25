// Botlarla məşq: hər şey brauzerdə işləyir, bazaya heç nə yazılmır (qızıl, xal, EXP yoxdur).
(()=>{
let G=null;
const _refresh=refresh,_table=table,_act=act,_act101=act101,_chat=chatSync,_lv=loadLevels;
const isBot=()=>!!room?.bot;
refresh=function(){if(isBot()){$('nav').hidden=true;return table()}return _refresh()};
chatSync=function(){if(isBot()){$('chat').hidden=true;chatRoom=null;return}return _chat()};
loadLevels=async function(){if(!isBot())return _lv()};
act=(a,t)=>isBot()?classic(0,a,t):_act(a,t);
act101=(a,t,m)=>isBot()?play101(0,a,t,m):_act101(a,t,m);

// ---- "Sürətli oyna" pəncərəsi: 101 və ya klassik, 4 nəfərlik masa, orta səviyyəli botlar
document.head.insertAdjacentHTML('beforeend',`<style>
#qp{width:min(90vw,350px);padding:24px 18px 16px;text-align:center;color:#fff1c9;background:radial-gradient(circle at 50% 0,#1d3566,#0a1230 75%);border:3px solid #d9b266;border-radius:16px;box-shadow:0 0 0 3px #7a1b2b,0 0 0 5px #d9b266,0 24px 60px #000c}
#qp::backdrop{background:#030716d9}
#qp h2{margin:0;font-size:22px;color:#f7e2a4}
#qp p{margin:6px 0 16px;font-size:13px;color:#bfd3e6}
#qp .pick{display:grid;grid-template-columns:1fr 1fr;gap:12px}
#qp .pick button{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;min-height:138px;padding:10px 4px;border:1px solid #f7e2a4;border-radius:12px;color:#fff1c9;font-size:13px;box-shadow:inset 0 0 0 3px #0005,inset 0 0 0 4px #d9b26699,0 4px 0 #0007}
#qp .pick button:active{transform:translateY(3px)}
#qp .pick b{font:900 34px 'Noto Serif Display',serif;color:#f7e2a4}
#qp #q101{background:linear-gradient(170deg,#a52b40,#4a0d1a)}
#qp #qok{background:linear-gradient(170deg,#148a75,#063a31)}
#qp #qok b{font-size:24px;line-height:40px}
#qp #qx{margin-top:14px;width:100%;background:none;border:0;color:#d9c48f}
</style>`);
document.body.insertAdjacentHTML('beforeend','<dialog id="qp" aria-labelledby="qp_t"><h2 id="qp_t">✦ Sürətli oyun ✦</h2><p>4 nəfərlik masa · orta səviyyəli botlar<br>Qızıl və xal yazılmır</p><div class="pick"><button id="q101"><b>101</b>101 Okey</button><button id="qok"><b>Klassik</b>Klassik okey</button></div><button id="qx">Bağla</button></dialog>');
window.quickPick=()=>$('qp').showModal();
$('qx').onclick=()=>$('qp').close();
for(const [id,v] of [['q101','101'],['qok','ok']])$(id).onclick=()=>{$('qp').close();start({v,n:4,easy:false,hands:1,fold:false})};

// ---- oyunun qurulması
function start(o){G={...o,h:[],deck:[]};const n=o.n,big=o.v==='101';
 room={bot:true,variant:big?'101':'ok',name:big?'101 Okey':'Klassik',size:n,players:[me.id,...Array.from({length:n-1},(_,i)=>'bot'+i)],names:[me.user_metadata?.full_name||'Sən',...Array.from({length:n-1},(_,i)=>'Bot '+(i+1))],rules:{teams:false,fold:o.fold,hands:o.hands,stake:0},turn_at:0,
  g101:big?{hand:0,score:Array(n).fill(0),last:null}:null};
 deal()}
function deal(){const r=room,n=G.n,big=r.variant==='101';
 const d=Array.from({length:106},(_,i)=>i);for(let i=105;i>0;i--){const j=Math.random()*(i+1)|0;[d[i],d[j]]=[d[j],d[i]]}
 const ind=d.splice(d.findIndex(t=>t<104),1)[0],first=big?r.g101.hand%n:0,size=big?21:14;
 G.h=Array.from({length:n},(_,i)=>d.splice(0,size+(i===first?1:0)));G.deck=d;
 Object.assign(r,{status:'playing',indicator:ind,turn:first,drawn:true,discards:G.h.map(()=>[]),deck_count:d.length,winner:''});
 if(big)Object.assign(r.g101,{hand:r.g101.hand+1,open:Array(n).fill(null),melds:[],bar:101,pbar:5,pen:Array(n).fill(0),took:null,winners:[]});
 hand=[];sel=null;skey='';tkey='';wasMine=false;update();next()}
function update(){const r=room;r.deck_count=G.deck.length;if(r.g101)r.g101.counts=G.h.map(h=>h.length);
 hand=[...hand.filter(t=>G.h[0].includes(t)),...G.h[0].filter(t=>!hand.includes(t))];table()}
function next(){const R=room,at=R.turn_at;if(R.status!=='playing'||R.turn===0)return;
 setTimeout(()=>{if(room===R&&R.turn_at===at&&R.status==='playing')(R.variant==='101'?bot101:botClassic)(R.turn)},900)}
function pass(){const r=room;r.turn=(r.turn+1)%G.n;r.drawn=false;r.turn_at++;if(r.g101)r.g101.took=null;update();next()}
const remove=(p,t)=>G.h[p].splice(G.h[p].indexOf(t),1);
const prevPile=p=>room.discards[(p+G.n-1)%G.n];
function draw(p,a){const t=a==='take'?prevPile(p).pop():G.deck.pop();if(t==null)return null;G.h[p].push(t);room.drawn=true;return t}
function finishRound(text){room.status='done';room.winner=text;update()}

// ---- klassik
function solve(c,w){const i=c.findIndex(x=>x>0);if(i<0)return true;
 const col=i/13|0,v=i%13;
 for(let s=0;s<=v;s++)for(let e=Math.max(v,s+2);e<13;e++){const d=[...c];let left=w;
  for(let x=s;x<=e;x++){const f=col*13+x;if(d[f])d[f]--;else left--}
  if(left>=0&&solve(d,left))return true}
 for(let m=1;m<16;m++){if(!(m>>col&1))continue;const d=[...c];let left=w,size=0;
  for(let q=0;q<4;q++)if(m>>q&1){size++;if(d[q*13+v])d[q*13+v]--;else left--}
  if(size>=3&&left>=0&&solve(d,left))return true}
 return false}
function wins(tiles){const k=okeyOf(room.indicator),c=Array(52).fill(0);let w=0;
 tiles.forEach(t=>{const f=face(t,k);f<0?w++:c[f]++});
 return c.filter(x=>x%2).length<=w||solve(c,w)}
function use(t,h){const k=okeyOf(room.indicator),f=face(t,k);if(f<0)return 99;
 return h.reduce((s,x)=>{const y=face(x,k);if(x===t||y<0)return s;const d=Math.abs(y%13-f%13),same=(y/13|0)===(f/13|0);
  return s+(y===f?1.5:same&&d===1?2:same&&d===2?1:!same&&d===0?2:0)},0)}
const worst=h=>G.easy&&Math.random()<.3?h.filter(t=>use(t,h)<99)[Math.random()*(h.length-2)|0]??h[0]:[...h].sort((a,b)=>use(a,h)-use(b,h))[0];
function classic(p,a,t){const r=room;if(r.status!=='playing'||r.turn!==p)return;
 if(a==='deck'||a==='take'){if(r.drawn)return;if(draw(p,a)==null)return;return update()}
 if(!r.drawn||!G.h[p].includes(t))return say('Daş seçin');
 if(a==='finish'){if(!wins(G.h[p].filter(x=>x!==t)))return say('Əl hələ bitməyib');remove(p,t);return finishRound(p?r.names[p]+' əli bitirdi':'Təbriklər, əli sən bitirdin!')}
 remove(p,t);r.discards[p].push(t);beep(420);
 if(!G.deck.length)return finishRound('Yığın bitdi, heç-heçə');
 pass()}
function botClassic(p){const h=G.h[p];
 if(!room.drawn){const t=prevPile(p).at(-1);draw(p,!G.easy&&t!=null&&use(t,h)>=4?'take':'deck')}
 const end=h.find(t=>wins(h.filter(x=>x!==t)));
 end!=null?classic(p,'finish',end):classic(p,'discard',worst(h))}

// ---- 101
const value=t=>{const f=face(t,okeyOf(room.indicator));return f<0?101:f%13+1};
function extend(m,t){const k=okeyOf(room.indicator);if(m.t==='pair')return null;
 const ok=a=>meld(a,k)?.t===m.t;
 if(face(t,k)>=0)for(let j=0;j<m.tiles.length;j++){const x=m.tiles[j];if(face(x,k)>=0)continue;
  const a=m.tiles.map((y,i)=>i===j?t:y);if(ok(a)&&meld(a,k).sum===meld(m.tiles,k).sum)return{tiles:a,back:x}}
 for(const a of [[...m.tiles,t],[t,...m.tiles]])if(ok(a))return{tiles:a};
 return null}
function play101(p,a,t,melds){const r=room,g=r.g101,h=G.h[p],k=okeyOf(r.indicator),fail=x=>{if(!p)say(x);return false};
 if(r.status!=='playing'||r.turn!==p)return false;
 if(a==='deck'||a==='take'){if(r.drawn)return false;const x=draw(p,a);if(x==null)return false;if(a==='take')g.took=x;update();return true}
 if(!r.drawn)return fail('Əvvəlcə daş götür');
 if(a==='back'){if(g.took==null||!h.includes(g.took))return false;remove(p,g.took);prevPile(p).push(g.took);g.took=null;r.drawn=false;update();return true}
 if(a==='open'){const ms=melds.map(x=>({tiles:x,...meld(x,k)})),pairs=ms[0].t==='pair',type=pairs?'cut':'ser';
  if(ms.some(m=>!m.t||(m.t==='pair')!==pairs))return fail('Per düzgün deyil');
  if(ms.reduce((s,m)=>s+m.tiles.length,0)>=h.length)return fail('Atmaq üçün bir daş saxla');
  if(g.open[p]){if(g.open[p]!==type)return fail('Açdığın növdən per əlavə et')}
  else{const sum=ms.reduce((s,m)=>s+m.sum,0);
   if(pairs?ms.length<g.pbar:sum<g.bar)return fail('Açmaq üçün kifayət deyil');
   if(G.fold){if(pairs)g.pbar=ms.length+1;else g.bar=sum+1}
   g.open[p]=type}
  ms.forEach(m=>{m.tiles.forEach(x=>remove(p,x));g.melds.push({tiles:m.tiles,t:m.t})});update();return true}
 if(!h.includes(t))return fail('Daş seçin');
 if(a==='put'){const m=g.melds[melds[0]],e=g.open[p]&&extend(m,t);
  if(!e)return fail(g.open[p]?'Bu daş həmin perə uyğun deyil':'Əvvəlcə əlini aç');
  if(h.length<2&&!e.back)return fail('Son daşı atmalısan');
  remove(p,t);m.tiles=e.tiles;if(e.back!=null)h.push(e.back);update();return true}
 if(g.took!=null&&h.includes(g.took))return fail('Götürdüyün daşı işlət və ya geri qoy');
 const okey=face(t,k)<0,works=g.melds.some(m=>extend(m,t));
 remove(p,t);r.discards[p].push(t);beep(420);
 if(!h.length){endHand(p,okey);return true}
 if(okey||works){g.pen[p]+=101;if(!p)say('101 cərimə')}
 if(!G.deck.length){endHand(null);return true}
 pass();return true}
function endHand(w,okey){const r=room,g=r.g101,x=okey?2:1;
 const points=G.h.map((h,i)=>i===w?-101*x:!g.open[i]?202*x:h.reduce((s,t)=>s+value(t),0)*(g.open[i]==='cut'?2:1)*x);
 g.last={points};points.forEach((v,i)=>g.score[i]+=v+g.pen[i]);
 if(g.hand<G.hands){r.status='done';r.winner=w==null?'Yığın bitdi':r.names[w]+' əli bitirdi';return update()}
 const min=Math.min(...g.score);finishRound('Oyun bitdi. Ən az xal: '+r.names.filter((_,i)=>g.score[i]===min).join(', '))}
function arranged(h,pairs){const keep=[hand,place];let out=[];hand=h;place=x=>out=x;
 try{arrange(pairs)}finally{[hand,place]=keep}
 const k=okeyOf(room.indicator);return out.filter(a=>{const m=meld(a,k);return m&&(m.t==='pair')===pairs})}
function bot101(p){const r=room,g=r.g101,h=G.h[p],k=okeyOf(r.indicator);
 if(!r.drawn){const t=prevPile(p).at(-1);
  play101(p,!G.easy&&g.open[p]&&t!=null&&g.melds.some(m=>extend(m,t))?'take':'deck')}
 for(const pairs of [false,true]){if(g.open[p]&&(g.open[p]==='cut')!==pairs)continue;
  const list=arranged([...h],pairs);
  while(list.length&&list.reduce((s,a)=>s+a.length,0)>=h.length)list.pop();
  if(list.length)play101(p,'open',null,list)}
 if(g.open[p])for(let again=true;again&&h.length>1;){again=false;
  for(const t of [...h]){if(face(t,k)<0&&t!==g.took)continue;const i=g.melds.findIndex(m=>extend(m,t));
   if(i>=0&&play101(p,'put',t,[i])){again=true;break}}}
 if(g.took!=null&&h.includes(g.took)){play101(p,'back');play101(p,'deck')}
 play101(p,'discard',worst(h))}

// ---- masadakı fərqlər: taymer və mükafat yoxdur
table=function(){_table();if(!isBot()||!$('back'))return;
 document.querySelector('.timer')?.remove();
 $('back').onclick=()=>{room=null;G=null;hand=[];sel=null;go('oyun')};
 if(room.status!=='done')return;
 const more=room.g101&&room.g101.hand<G.hands;
 $('back').parentElement.insertAdjacentHTML('afterend',`<button id="again" class="gift">${more?'Növbəti əl':'Yenidən oyna'}</button>`);
 $('again').onclick=()=>more?deal():start(G)};
})();

// ---- mobil görünüş: tək ekran, iri daşlar, çat düymə ilə
(()=>{
if($('cbtn'))return;
document.head.insertAdjacentHTML('beforeend',`<style id="mobil">
html,body{height:100%;overflow:hidden;overscroll-behavior:none}
body{position:fixed;inset:0;min-height:0!important;display:flex;flex-direction:column}
#app{flex:1;min-height:0;width:100%;overflow-y:auto;overscroll-behavior:none}
body:has(.board)::before,body:has(.board)::after,#app:has(.board)>p,#app:has(.rack) .score,#app:has(.board) h2::after,.board::before,.board::after{display:none}
body:has(.board) #nav{display:none}
#app:has(.board){display:flex;flex-direction:column;overflow:hidden;padding:4px 8px}
#app:has(.board)>*{flex:none;margin:3px 0}
#app:has(.board)>.row:first-child{padding-right:56px}
#app:has(.board) h2{font-size:18px}
#app:has(.board) .row{justify-content:center;gap:6px}
body:has(.board) #snd{top:calc(env(safe-area-inset-top) + 4px);right:8px}
#app>.board{flex:1;min-height:0;overflow:hidden;margin:2px 0;border-width:7px}
.board .av{width:34px;height:34px;font-size:17px}
.board .backs{display:none}
#app .board .pile{min-height:50px;width:40px;margin-top:2px}
#app .board .pile .tile,#app .mid .tile{width:32px;height:44px;font-size:18px}
#app .melds{max-height:84px;min-height:44px;overflow-y:auto;padding:5px}
#app .rack{margin:4px -5px 10px;padding:8px 3px 4px;gap:5px 1px}
#app .slot{height:64px;border-bottom-width:4px}
#app .rack .tile{height:58px;font-size:clamp(18px,5.6vw,26px);padding:5px 0 6px}
#app .rack .tile svg{width:38%}
#chat{position:fixed;left:0;right:0;bottom:8px;z-index:11;background:#160b1d}
#chat:not(.open),#chat[hidden]{display:none}
#cbtn{position:fixed;left:8px;top:calc(env(safe-area-inset-top) + 56px);z-index:13;padding:6px 10px}
body:not(:has(.board)) #cbtn,body:has(#chat[hidden]) #cbtn{display:none}
</style>`);
document.body.insertAdjacentHTML('beforeend','<button id="cbtn" class="alt" aria-label="Çat">💬</button>');
$('cbtn').onclick=()=>$('chat').classList.toggle('open');
document.addEventListener('touchmove',e=>{
 if(e.target.closest('#quicks'))return;
 for(let n=e.target;n&&n!==document.body;n=n.parentElement)
  if(n.scrollHeight>n.clientHeight+1&&/auto|scroll/.test(getComputedStyle(n).overflowY))return;
 e.preventDefault()},{passive:false});
})();
