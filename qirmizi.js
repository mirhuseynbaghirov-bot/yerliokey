// Oyun ekranının qırmızı, tam ekran dizaynı. Yalnız görünüşü dəyişir.
(()=>{
const svg=s=>`url("data:image/svg+xml,${encodeURIComponent(s)}")`;
// pilləli xalça gölü (arxa fon naxışı)
const gol=(op)=>{const d=(r,k)=>{let a=[],n=4,u=r/n;for(let i=0;i<n;i++)a.push([i*u,-r+i*u],[(i+1)*u,-r+i*u]);const q=[...a,...[...a].reverse().map(p=>[p[0],-p[1]]),...a.map(p=>[-p[0],-p[1]]),...[...a].reverse().map(p=>[-p[0],p[1]])];return `<path d="M${q.map(p=>p.join(' ')).join('L')}Z" stroke-width="${k}"/>`};
 return svg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-110 -110 220 220" width="220" height="220"><g fill="none" stroke="#e0a45a" opacity="${op}">${d(100,7)}${d(78,3)}${d(58,6)}${d(36,2)}${d(18,5)}</g></svg>`)};
const G='html body:has(.board)',A=G+' #app:has(.board)';
const css=`
html:has(.board){background:#4a0914}
${G}{--g:#d9a755;--g2:#f8dfa6;background:
 ${gol(.13)} 50% 45%/min(92vw,420px) no-repeat,
 ${gol(.09)} -110px 108%/240px no-repeat,
 ${gol(.09)} calc(100% + 110px) 108%/240px no-repeat,
 radial-gradient(130% 26% at 50% 0,#76121f 0 62%,#0000 63%),
 radial-gradient(90% 60% at 50% 45%,#7a1224,#560a18 60%,#3d0610)!important}
${A}{padding:max(8px,env(safe-area-inset-top)) 12px calc(env(safe-area-inset-bottom) + 10px)}

/* yuxarı hissə */
${A}>.row:first-child{padding-right:52px}
${A}>.row:first-child b{font-size:17px;color:#fff0cf}
${A}>.row:first-child b::before,${A}>.row:first-child b::after{content:"◈";color:var(--g);margin:0 10px;font-weight:400}
${G} #app #back,${G} #snd{border:1px solid #d9a75588;border-radius:99px;background:#ffffff0d;box-shadow:none!important;color:#fbe9c3}
${G} #snd{width:42px;height:42px;border-radius:50%}
${A} h2{margin:4px auto 2px;width:max-content;min-width:64%;justify-content:space-between!important;align-items:center!important;gap:18px;text-align:center;border-radius:10px;border:1.5px solid var(--g);background:linear-gradient(180deg,#8d1a2b,#56091a);box-shadow:0 4px 12px #0007;color:var(--g2)}

${A} h2::before,${A} h2::after{display:block!important;position:static!important;margin:0!important;flex:none}
${A} h2::after{transform:scaleX(-1)!important}

/* masa çərçivəsi yoxdur: oyun sahəsi ekranın özüdür */
${A}>.board{border:0;border-image:none;border-radius:0;background:none;box-shadow:none;margin:0 -6px;padding:2px 0}
${G} #app .board::before,${G} #app .board::after{display:none}
${G} #app .board .av{width:46px;height:46px;font-size:22px}
${G} #app .board .seat span{margin-top:7px;border-radius:7px;border:1px solid var(--g);background:linear-gradient(180deg,#8d1a2b,#5a0a1b);box-shadow:0 3px 8px #0006;font-size:13px;padding:2px 14px;color:#fff0cf}
${G} #app .board .seat small{color:#f3ddc0;font-size:11px;margin-top:3px}
${G} #app .board .seat.turn .av{animation:qpar 1.4s ease-in-out infinite}
${G} #app .board .seat.turn span{border-color:#ffe9a8}
@keyframes qpar{0%,100%{box-shadow:0 0 0 3px #ffd773,0 0 8px #ffd773}50%{box-shadow:0 0 0 3px #fff0c0,0 0 24px #ffc44d}}
${G} #app .board .pile{width:44px;min-height:58px;border:1px solid #d9a755cc;border-radius:9px;background:#2a030b66;box-shadow:inset 0 0 0 3px #2a030b66,inset 0 0 0 4px #d9a75533}
${G} #app .board .mid{gap:12px;align-items:center}
${G} #app .board .mid .lbl{font-size:0}
${G} #app .board .mid .lbl br{display:none}
${G} #app .board .mid .tile{width:42px;height:62px;font-size:24px;margin:0}
${G} #app .board #deck{width:56px;min-height:76px;border:2px solid var(--g);background:linear-gradient(160deg,#97192e,#610a1d);color:var(--g2)}
${G} #app .board #deck:not(:disabled){box-shadow:0 0 0 3px #ffd773,0 5px 0 #c9a15c,0 0 20px #ffc44d99!important}
${G} #app .timer i{background:linear-gradient(90deg,#d9a755,#ffe9a8)}

/* daş rəfi */
${A}>.rack{margin:4px -4px 12px;padding:10px 6px;gap:8px 3px;border:1.5px solid #c98d4a;border-radius:14px;background:#3a040fcc;box-shadow:inset 0 0 0 1px #0006,0 10px 22px #0007}
${G} #app .rack .slot{border:0;border-radius:7px;background:#22010899;box-shadow:inset 0 2px 5px #0006}

/* düymələr */
${A}>.rack+.row{gap:12px;margin:0}
${G} #app .rack+.row button,${G} #app .rack+.row #sort,${G} #app .rack+.row #finish{max-width:none;min-height:48px;border-radius:99px;border:1.5px solid #c98d4a88;background:#ffffff0a;box-shadow:none!important;color:#fbe9c3}
${G} #app .rack+.row #discard{border:2px solid var(--g);background:linear-gradient(180deg,#9c1b31,#660b1f);box-shadow:0 6px 16px #0008!important}
${G} #app .rack+.row button::after{display:none}

/* 101 okey */
html body:has(#sum) #app:has(#sum)>.board{border:0;margin:0 -6px;padding:0}
html body:has(#sum) #app:has(#sum) .melds{background:#2a030b77;border:1px solid #d9a75555}
html body:has(#sum) #app .rack~.row button,html body:has(#sum) #app #s1,html body:has(#sum) #app #s2{border-radius:99px;border:1px solid #d9a755aa;background:linear-gradient(180deg,#8d1a2b,#56091a)!important}
html body:has(#sum) #app .board .av{width:32px;height:32px;font-size:15px}
html body:has(#sum) #app .board .seat span{margin-top:4px;font-size:10px;padding:0 7px}
html body:has(#sum) #app .board .pile{width:28px;min-height:34px}
html body:has(#sum) #app .board .mid .tile{width:30px;height:42px;font-size:16px}
html body:has(#sum) #app .board #deck{width:40px;min-height:50px}
html body:has(#sum) #app:has(#sum)>.rack{padding:8px 4px;gap:4px 2px}

/* kiçik ekranlar */
@media (max-height:700px){
 ${G} #app .board .av{width:30px;height:30px;font-size:14px}
 ${G} #app .board .seat span{margin-top:3px;font-size:10px;padding:0 8px}
 ${G} #app .board .pile{width:30px;min-height:34px;height:34px}
 ${G} #app .board .pile .tile{width:26px;height:32px;font-size:14px}
 ${G} #app .board .mid{gap:6px}
 ${G} #app .board .mid .tile{width:28px;height:40px;font-size:16px}
 ${G} #app .board #deck{width:40px;min-height:50px;font-size:17px}
 ${A} h2{font-size:13px;margin-top:0}
 ${A}>.rack{margin-bottom:6px;padding:6px 4px;gap:4px 2px}
 ${G} #app .rack+.row button{min-height:40px}
}`;
const qur=()=>{document.body.insertAdjacentHTML('beforeend',`<style id="qirmizi">${css}</style>`);
 // telefonun yuxarı zolağı da oyunun rəngində olsun
 const m=document.querySelector('meta[name="theme-color"]'),kohne=m?.content,
  reng=()=>{if(m)m.content=document.querySelector('#app .board')?'#76121f':kohne};
 new MutationObserver(reng).observe(document.getElementById('app'),{childList:true});reng()};
document.readyState==='loading'?addEventListener('DOMContentLoaded',qur):qur();
})();
