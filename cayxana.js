/* Yerli Çayxana – klassik okey masası. Səhnə 1170×2532 ölçüdə çəkilib və ekrana uyğunlaşdırılır. */
(()=>{
const app=document.getElementById('app'), B=document.body;

/* ---------- səhnə (SVG) ---------- */
const R=(x,y,w,h,f,r=0,e='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${e}/>`;
const P=(d,f,e='')=>`<path d="${d}" fill="${f}" ${e}/>`;
const E=(x,y,a,b,f,e='')=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" ${e}/>`;
const L=(d,c,w,e='')=>P(d,'none',`stroke="${c}" stroke-width="${w}" ${e}`);
const dia=(x,y,w,h,f)=>P(`M${x} ${y-h}L${x+w} ${y}L${x} ${y+h}L${x-w} ${y}z`,f);
const dash=(x,y,w,h)=>R(x,y,w,h,'none',0,'stroke="#3f4a4c" stroke-width="15" stroke-dasharray="21 12"');
const side=x=>R(x-168,180,336,900,'#6a2114')+R(x-150,198,300,864,'none',0,'stroke="#a8763a" stroke-width="9"')+dash(x-129,219,258,822)+
 [['#a8763a',150,390],['#26303a',122,318],['#9a7a4c',93,237],['#6a2114',62,162],['#a8763a',33,87],['#6a2114',12,30]].slice(0,5).map(([c,w,h])=>dia(x,630,w,h,c)).join('');
const wall=R(0,0,1170,2532,'#2a120a')+R(0,156,1170,930,'url(#wall)')+R(0,156,1170,18,'#a0602e')+side(78)+side(1092)+
 R(312,210,546,570,'#6a2a18')+R(330,228,510,534,'none',0,'stroke="#b7843f" stroke-width="9"')+dash(351,249,468,492)+
 [['#b7843f',213,222],['#6a5038',162,171],['#b7843f',117,123],['#8a3a22',77,81],['#b7843f',38,41]].map(([c,w,h])=>dia(585,495,w,h,c)).join('');

/* oyunçular */
const eyes=(x,y)=>L(`M${x-36} ${y-18}q14-12 28 0M${x+8} ${y-18}q14-12 28 0`,'#2c160c',8)+E(x-22,y,7,7,'#2c160c')+E(x+22,y,7,7,'#2c160c')+L(`M${x} ${y}q-13 30 6 28`,'#a9663f',5);
const man=(x,y,skin,coat,shirt)=>
 P(`M${x-153} ${y+351}C${x-145} ${y+160} ${x-110} ${y+110} ${x-50} ${y+92}H${x+50}C${x+110} ${y+110} ${x+145} ${y+160} ${x+153} ${y+351}z`,coat)+
 P(`M${x-54} ${y+100}L${x} ${y+70}L${x+54} ${y+100}L${x} ${y+270}z`,shirt)+L(`M${x-58} ${y+100}l46 180M${x+58} ${y+100}l-46 180`,'#0005',9)+
 R(x-26,y+40,52,66,skin,20)+E(x-62,y,13,21,skin)+E(x+62,y,13,21,skin)+E(x,y-8,63,74,skin)+eyes(x,y-6);
const kamal=man(585,594,'#dca578','#1f4a3a','#f1e6cf')+
 P('M514 556C505 455 675 455 659 545z','#8c8784')+P('M515 556Q590 510 676 549Q600 556 515 556z','#17110e')+
 P('M547 632q22-18 38-6q16-12 38 6q-22 10-38 2q-16 8-38-2z','#8c8784')+L('M568 646q17 10 34 0','#7a3320',6);
const resad=man(996,736,'#d59a6c','#263450','#f1e6cf')+
 P('M936 722C918 618 1062 618 1058 722L1045 692Q1020 668 988 678Q954 688 940 722z','#2c1a12')+
 P('M960 772q20-20 36-6q16-14 36 6q-20 10-36 0q-16 10-36 0z','#24140d')+L('M980 786q16 9 32 0','#7a3320',6);
const nigar=P('M87 760C75 590 273 590 260 760L256 797L229 855L120 855L91 797z','#8a1f3c')+
 man(174,736,'#e6b48c','#5b2150','#e8c46c').replace(/<ellipse cx="(112|236)"[^>]*>/g,'')+
 P('M113 718C105 625 242 625 235 718Q205 678 174 678Q138 678 113 718z','#3c1d14')+L('M99 697C130 608 218 608 249 697','#e2b35c',8)+
 L('M154 772q20 14 40 0','#a8252f',9);

/* masa və üstündəkilər */
const tea=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})">`+E(4,82,66,21,'#0006')+E(0,76,66,21,'#f3e2bd')+E(0,75,42,11,'none','stroke="#8e1f22" stroke-width="5"')+
 P('M-34-45C-40 0-8 2-10 18C-14 38-38 42-33 68Q0 82 33 68C38 42 14 38 10 18C8 2 40 0 34-45z','url(#tea)','stroke="#f8e6c4" stroke-width="5"')+
 E(0,-45,34,7,'none','stroke="#f4c66c" stroke-width="5"')+L('M-23-32q-3 24 8 36M-27 44q-3 15 6 21','#fffa',4)+'</g>';
const cube=(x,y)=>P(`M${x} ${y}l12-12h33l-12 12z`,'#f8f1e2')+R(x,y,33,24,'#fff',0,'stroke="#cbb58c" stroke-width="3"');
const table=P('M117 978H1053L1290 1740H-120z','url(#wood)')+R(115,966,940,24,'#a5602e')+
 Array.from({length:17},(_,i)=>L(`M${9+i*72} 990L${-360+i*118} 1710`,'#2b0f0766',4)).join('')+
 L('M180 1032q50 5 100 0M700 1070q50 5 100 0M250 1195q70 6 130 0M140 1335q60-10 120 0M980 1630q60 8 130 0M490 1016q60-7 120 0','#b0683655',3)+
 P('M336 1116H834L936 1566H234z','#6e1520')+P('M357 1137H813L903 1542H267z','none','stroke="#dba956" stroke-width="6"')+
 P('M378 1161H792L868 1518H303z','none','stroke="#dba956" stroke-width="3" stroke-dasharray="12 12"');
const things=tea(324,1014,.6)+tea(864,1014,.6)+L('M177 1017q27 30-3 68q-25 30 0 42','#fff5',7,'stroke-linecap="round"')+tea(186,1190,1)+
 /* samovar */E(996,1368,120,33,'#0006')+P('M945 1062q5-36 36-36t36 36z','url(#brass)')+E(981,1014,15,15,'#3a1b0b')+
 L('M900 1140q-50 0-30 66M1062 1140q52 0 30 66','#6b4213',18)+P('M890 1100H1072C1080 1220 1068 1270 1024 1310H938C894 1270 882 1220 890 1100z','url(#brass)')+
 L('M892 1170q90 24 180 0M900 1266q80 24 162 0','#7a4c14',6)+P('M938 1314h86l22 42H915z','url(#brass)')+R(867,1212,36,12,'#5a3410')+P('M876 1227h99v18h-81v27h-18z','#e6b354')+
 /* nar */E(126,1443,96,27,'#0006')+E(120,1422,90,36,'url(#brass)')+E(120,1413,69,24,'#6d0f16')+
 [[88,1411],[104,1420],[120,1408],[137,1419],[156,1402],[158,1416],[126,1416]].map(([x,y])=>E(x,y,13,13,'#a8182a')).join('')+
 /* qənd */E(1044,1509,84,25,'#0006')+E(1032,1494,84,33,'#e9d5aa')+[[978,1464],[1014,1454],[1047,1468],[1005,1479],[1038,1488],[1011,1431]].map(([x,y])=>cube(x,y)).join('');
const lamp=E(585,330,420,400,'url(#glow)')+R(582,150,6,132,'#b98a45')+P('M504 369C504 253 666 253 666 369z','url(#brass)')+E(585,369,81,15,'#fff0bd');
const rack=P('M24 1638H1146L1164 2112H6z','url(#rack)')+R(36,1647,1098,6,'#d79a4c')+R(18,1845,1134,36,'#2a0f08')+R(12,2070,1146,42,'#2a0f08')+
 R(0,2112,1170,36,'#1c0a06')+R(0,2148,1170,384,'url(#floor)');
const G=(id,stops,dir='x2="0" y2="1"')=>`<linearGradient id="${id}" ${dir}>${stops.map((c,i)=>`<stop offset="${i/(stops.length-1)}" stop-color="${c}"/>`).join('')}</linearGradient>`;
const defs='<defs>'+G('wall',['#4a2410','#5a3014','#2c130a'])+G('wood',['#4f2211','#8a421d','#6a2e15'])+G('tea',['#e98a45','#8c3a24'])+
 G('brass',['#5c390f','#f2c766','#fff0bd','#b8792a','#4a2b0b'],'x2="1" y2="0"')+G('rack',['#8a4820','#3a1609'])+G('floor',['#3a1710','#150805'])+
 '<radialGradient id="glow"><stop offset="0" stop-color="#ffd99a" stop-opacity=".55"/><stop offset="1" stop-color="#ffd99a" stop-opacity="0"/></radialGradient></defs>';
const cache={};
const scene=(t,l,r,n=true)=>cache[''+t+l+r+n]??=`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="1170" height="2532">${defs}${wall}${t?kamal:''}${l?nigar:''}${r?resad:''}${table}${things}${n?lamp:''}${rack}</svg>`)}")`;

/* ---------- yerləşdirmə ---------- */
const box=(x,y,w,h)=>`position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${h}px;margin:0;padding:0;min-height:0;min-width:0;max-width:none`;
const serif="font-family:Tinos,'Times New Roman',serif";
const pill=(bg,bd,w=3)=>`background:${bg};border:${w}px solid ${bd};border-radius:999px;color:#fbe3b4;${serif};font-weight:700;box-shadow:none`;
const icon="url('data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 54 54%22%3E%3Ccircle cx=%2227%22 cy=%2227%22 r=%2225%22 fill=%22%238c1a2a%22 stroke=%22%23f2cf8a%22 stroke-width=%223%22/%3E%3Cg fill=%22%23f6dca2%22%3E%3Ccircle cx=%2227%22 cy=%2219%22 r=%229%22/%3E%3Cpath d=%22M9 45q18-32 36 0z%22/%3E%3C/g%3E%3C/svg%3E')";
const q=(s,css)=>[s.split(',').map(x=>'html body.cx '+x.trim()).join(','),css];
const rules=[
 q('','background:#170a06;padding:0;overflow:hidden;min-height:0;height:100dvh'),
 ['body.cx::before,body.cx::after,html:has(body.cx)::before','display:none'],
 q('#chat,#app#app .timer,#app#app>p,#app#app .backs,#app#app .av,#app#app .seat small,#app#app .lbl br','display:none'),
 q('#app#app',`${box(0,0,1170,2532)};position:fixed;left:var(--ox);top:var(--oy);transform:scale(var(--kx),var(--ky));transform-origin:0 0;opacity:1;background-size:1170px 2532px;overflow:visible`),
 q('#app#app>.row:first-child','position:static;display:block;padding:0'),
 q('#app#app #back',`${box(36,36,312,102)};${pill('#2b1108','#c99a4e')};font-size:36px`),
 q('#app#app>.row:first-child b',`${box(360,48,450,78)};font-size:0;text-align:center`),
 ['body.cx #app#app>.row:first-child b::after',`content:'Yerli Çayxana';${serif};font-size:54px;line-height:78px;color:#fbe0a6;white-space:nowrap`],
 q('#snd',`position:fixed;left:calc(var(--ox) + 1023px * var(--kx));top:calc(var(--oy) + (36px + var(--t)) * var(--ky));right:auto;width:102px;height:102px;min-height:0;padding:0;font-size:48px;transform:scale(var(--kx),var(--ky));transform-origin:0 0;${pill('#2b1108','#c99a4e')}`),
 q('#app#app #back,#app#app>.row:first-child b','top:calc(var(--t) + 40px)'),
 q('#app#app h2',`${box(390,1548,390,78)};display:flex;align-items:center;justify-content:center;white-space:nowrap;font-size:36px;letter-spacing:0;${pill('#8c1a2a','#f6dca2')};z-index:4`),
 ['body.cx #app#app h2::before,body.cx #app#app h2::after','display:none'],
 q('#app#app .board','position:static;display:block;border:0;background:none;box-shadow:none;min-height:0;padding:0;margin:0;border-image:none'),
 ['body.cx #app#app .board::before,body.cx #app#app .board::after','display:none'],
 q('#app#app .seat,#app#app .mid','position:static;display:block;border:0;background:none;box-shadow:none;padding:0;min-width:0'),
 q('#app#app .seat>span',`display:flex;align-items:center;justify-content:center;white-space:nowrap;overflow:hidden;font-size:36px;z-index:3;${pill('#1f0b07','#b98a45')}`),
 ['body.cx #app#app .seat>span::before',`content:'';position:absolute;left:9px;top:50%;width:54px;height:54px;margin-top:-27px;background:${icon} center/contain;padding:0`],
 q('#app#app .seat.top>span',`${box(453,918,264,72)};padding-left:54px`),
 q('#app#app .seat.left>span',`${box(36,1062,264,72)};padding-left:54px`),
 q('#app#app .seat.right>span',`${box(870,1062,264,72)};padding-left:54px`),
 q('#app#app .seat.me>span','display:none'),
 q('#app#app .seat.turn>span','border:7px solid #ffd577;color:#fbe3b4'),
 q('#app#app .pile','border:0;background:none;box-shadow:none;border-radius:0;display:block;z-index:2'),
 q('#app#app .seat.top .pile',box(546,1095,72,100)),
 q('#app#app .seat.left .pile',box(288,1350,72,102)),
 q('#app#app .seat.right .pile',box(810,1350,72,102)),
 q('#app#app .seat.me .pile',box(549,1440,78,108)),
 q('#app#app .mid .lbl','font-size:0'),
 q('#app#app .mid .lbl:nth-child(1) .tile',box(384,1266,96,138)),
 q('#app#app .mid .lbl:nth-child(2) .tile',`${box(501,1266,96,138)};outline:9px solid #c17d38`),
 q('#app#app .tile',`display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px;border:0;border-radius:15px;background:linear-gradient(#fffdf6,#e8d4a6);box-shadow:0 9px 0 #a98a50,3px 12px 6px #0007;${serif};font-weight:700;opacity:1;overflow:visible`),
 q('#app#app .tile svg','display:none'),
 q('#app#app .tile b','line-height:1;text-shadow:none'),
 ['body.cx #app#app .tile::after,html body.cx .ghost.tile::after',"content:'';display:block;width:27px;height:27px;background:currentColor;clip-path:polygon(50% 0,60% 27%,85% 15%,73% 40%,100% 50%,73% 60%,85% 85%,60% 73%,50% 100%,40% 73%,15% 85%,27% 60%,0 50%,27% 40%,15% 15%,40% 27%)"],
 q('#app#app .seat .tile','width:100%;height:100%;font-size:46px;gap:9px'),
 q('#app#app .mid .tile','font-size:60px'),
 q('#app#app #deck',`${box(642,1248,114,138)};font-size:54px;color:#fbe0a6;background:#5f0d1b;border:3px solid #dba956;border-radius:15px;box-shadow:0 12px 0 -3px #5f0d1b,0 12px 0 0 #dba956,0 24px 0 -3px #5f0d1b,0 24px 0 0 #dba956,0 36px 0 -3px #5f0d1b,0 36px 0 0 #dba956;${serif};animation:none`),
 q('#app#app #deck small','display:block;font-size:27px;font-weight:400'),
 q('#app#app #deck:not(:disabled)','outline:6px solid #ffd577'),
 q('#app#app .rack','position:static;display:block;padding:0;margin:0;border:0;background:none;box-shadow:none'),
 q('#app#app .slot','position:absolute;width:102px;height:162px;border:0;box-shadow:none;margin:0'),
 ...Array.from({length:20},(_,i)=>q(`#app#app .slot:nth-child(${i+1})`,`left:${33+(i%10)*111}px;top:${i<10?1674:1899}px`)),
 q('#app#app .rack .tile,.ghost.tile','width:102px;height:162px;font-size:64px;touch-action:none'),
 q('.ghost.tile','transform:translate(-50%,-80%) scale(var(--kx),var(--ky))'),
 q('#app#app .tile.sel','transform:translateY(-24px);outline:6px solid #ffd577;animation:none'),
 q('#app#app .rack+.row','position:static;display:block;margin:0'),
 q('#app#app .rack+.row button',`${pill('#2b1108','#dba956')};font-size:45px`),
 ['body.cx #app#app .rack+.row button::before,body.cx #app#app .rack+.row button::after','display:none'],
 q('#app#app .rack+.row #sort',`${box(48,2190,312,138)};${pill('#2b1108','#dba956')}`),
 q('#app#app .rack+.row #discard',`${box(396,2190,378,138)};${pill('#8c1a2a','#dba956',6)}`),
 q('#app#app .rack+.row #finish',`${box(810,2190,312,138)};${pill('#2b1108','#dba956')}`),
 q('#app#app #cx-say',`${box(312,2358,546,90)};display:flex;justify-content:center;align-items:center;${pill('#1f0b07','#c99a4e')};font-size:36px;font-weight:400`),
 q('#app#app #cx-say button','background:none;border:0;box-shadow:none;color:inherit;font:inherit;padding:0 6px;min-height:80px'),
 q('#app#app #inv',box(435,1300,300,90)),
 q('#app#app .mix','display:none'),
 q('#app#app .bub',`font-size:32px;max-width:320px;top:auto;left:585px;z-index:8;padding:10px 24px`),
 q('#app#app .seat.top .bub','top:840px'),q('#app#app .seat.left .bub','top:985px;left:170px'),
 q('#app#app .seat.right .bub','top:985px;left:1000px'),q('#app#app .seat.me .bub','top:1630px')
];
const st=document.createElement('style');
st.textContent=rules.map(([s,c])=>`${s}{${c.split(';').filter(Boolean).map(d=>d+'!important').join(';')}}`).join('\n');
document.head.append(st);
document.head.insertAdjacentHTML('beforeend','<link href="https://fonts.googleapis.com/css2?family=Tinos:wght@400;700&display=swap" rel="stylesheet">');

const probe=document.createElement('i');
probe.style.cssText='position:fixed;visibility:hidden;padding:env(safe-area-inset-top) 0 env(safe-area-inset-bottom)';
B.append(probe);
let T=0;
function fit(){
 const p=getComputedStyle(probe), top=parseFloat(p.paddingTop)||0;
 const w=innerWidth, h=innerHeight-top-(parseFloat(p.paddingBottom)||0);
 const k=Math.min(w/1170,h/2122), s=B.style;
 T=Math.max(0,Math.min(340,2462-h/k));
 s.setProperty('--kx',k);s.setProperty('--ky',k);s.setProperty('--t',T+'px');
 s.setProperty('--ox',(w-1170*k)/2+'px');
 s.setProperty('--oy',top+(T?-T*k:Math.max(0,(h-2532*k)/2))+'px');
}
addEventListener('resize',()=>{if(B.classList.contains('cx'))update()});

function update(){
 const board=app.querySelector('.board'), on=!!board&&!app.querySelector('#sum'); // 101 ekranı dəyişmir
 B.classList.toggle('cx',on);
 if(!on){app.style.backgroundImage='';return}
 fit();
 app.style.backgroundImage=scene(!!board.querySelector('.top'),!!board.querySelector('.left'),!!board.querySelector('.right'),T<=120);
 const h=app.querySelector('h2'), turn=board.querySelector('.seat.turn:not(.me)>span');
 if(h&&turn&&h.textContent==='Rəqib oynayır'){
  const n=turn.textContent, v=(n.toLocaleLowerCase('az').match(/[aıoueəiöü]/g)||['a']).pop();
  h.textContent=`Sıra ${n}${'aıou'.includes(v)?'dadır':'dədir'}`;
 }
 if(app.querySelector('.rack')&&!app.querySelector('#cx-say')){
  const d=document.createElement('div');d.id='cx-say';
  [['🍵 Çay göndər','🍵 Çay göndər'],['😂','😂'],['👏','👏 Halal olsun']].forEach(([label,msg],i)=>{
   if(i===1)d.append('·');
   const b=document.createElement('button');b.textContent=label;b.onclick=async()=>{const {error}=await db.from('messages').insert({room_id:room.id,body:msg});
    if(error){console.warn(error.message);say('Mesaj göndərilmədi')}};d.append(b)});
  app.append(d);
 }
}
for(const n of [true,false])new Image().src=scene(true,true,true,n).slice(5,-2);
new MutationObserver(update).observe(app,{childList:true});
update();
})();
