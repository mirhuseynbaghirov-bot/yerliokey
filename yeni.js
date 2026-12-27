// Fade keçidləri, nəticə pəncərəsi, yenidən oyna və enli daşlar
(()=>{
document.head.insertAdjacentHTML('beforeend',`<style>
#app .rack{grid-template-columns:repeat(var(--cols,10),minmax(0,1fr));margin-left:-6px;margin-right:-6px;padding-left:3px;padding-right:3px;column-gap:1px}
#app .slot{height:68px}
#app .rack .tile{height:62px;font-size:clamp(20px,6.4vw,30px)}
#app .board .seat.me>span,#app .board .seat.me>small{display:none}
dialog[open]{animation:fadein .35s ease}dialog[open]::backdrop{animation:fadein .35s ease}
@keyframes fadein{from{opacity:0}}
#res{width:min(86vw,340px);text-align:center;color:#f6eed8;background:linear-gradient(160deg,#451522,#17305a);border:2px solid #e9b94f;border-radius:24px;padding:26px 20px}
#res::backdrop{background:#000b}
#app #again{display:none}
#res h2{margin:0 0 8px}#res p{margin:0 0 18px}#res button{display:block;width:100%;margin-top:10px}
@media (prefers-reduced-motion:reduce){dialog[open],dialog[open]::backdrop{animation:none}}
</style>`);
document.body.insertAdjacentHTML('beforeend','<dialog id="res" aria-labelledby="res_t"><h2 id="res_t"></h2><p></p><button id="res_again">Yenidən oyna</button><button id="res_menu" class="alt">Əsas menyuya qayıt</button></dialog>');
const d=$('res');d.oncancel=e=>e.preventDefault();

// köhnə səhnə sönür, yenisi MutationObserver-də açılır
async function fade(fn){
 const x=matchMedia('(prefers-reduced-motion:reduce)').matches?null:$('app').animate([{opacity:1},{opacity:0}],{duration:220,fill:'forwards'});
 try{await x?.finished;await fn()}finally{x?.cancel()}}
const _go=go;go=t=>t===tab&&!room?_go(t):fade(()=>_go(t));
document.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>go(b.dataset.tab));
enter=id=>{if(id)return fade(()=>{room={id};hand=[];sel=null;return refresh()})};

async function menu(){d.close();
 if(room?.bot)return fade(()=>$('back').onclick());
 if(room)await rpc('leave_room',{rid:room.id});
 room=null;go('oyun')}

// İlk basan şifrəli yeni otaq açır və köhnə otağa dəvət yazır; qalanları ora qoşulur
async function rematch(){
 const old=room,find=async()=>{const {data}=await db.from('messages').select().eq('room_id',old.id).like('body','!yeni:%').order('id').limit(1);return data?.[0]?.body.split(':')};
 let inv=await find();
 if(!inv){
  const pass=Math.random().toString(36).slice(2,8),a={p_name:old.name,p_pass:pass},u=old.rules;
  const id=old.variant==='101'
   ?await rpc('create101',{...a,p_teams:u.teams,p_fold:u.fold,p_hands:u.hands,p_stake:u.stake})
   :await rpc('create_private',{...a,p_server:server});
  if(!id)return;
  await sized(id,old.size);
  if(!await send(`!yeni:${id}:${pass}`)){await rpc('leave_room',{rid:id});return}
  inv=await find();
  if(!inv||inv[1]===id){d.close();return enter(id)}
  await rpc('leave_room',{rid:id})}
 const id=await rpc('join_private',{rid:inv[1],p_pass:inv[2]});
 if(id){d.close();enter(id)}}

let shown=false;
const _table=table;
table=function(){_table();
 if(!room||room.status!=='done'){shown=false;if(d.open)d.close();return}
 if(shown)return;shown=true;
 const text=$('app').querySelector('h2').textContent,draw=/Yığın bitdi|heç-heçə/i.test(room.winner);
 d.querySelector('h2').textContent=draw?'Heç-heçə':'Oyun nəticəsi';
 d.querySelector('p').textContent=text;
 $('res_again').textContent=$('again')?.textContent||'Yenidən oyna';
 d.showModal()};
const _refresh=refresh;refresh=function(){if(!room&&d.open)d.close();return _refresh()};

$('res_menu').onclick=menu;
$('res_again').onclick=async e=>{const b=e.target;b.disabled=true;
 try{if(room.bot){d.close();shown=false;$('again').onclick()}else await rematch()}finally{b.disabled=false}};
})();

;(()=>{const beat=()=>{if(document.visibilityState!=='visible'||typeof me==='undefined'||!me?.id)return;
 db.rpc('goruldu',{p_oyun:room?.status==='playing'}).then(()=>{},()=>{})};
 setInterval(beat,60000);document.addEventListener('visibilitychange',beat);setTimeout(beat,5000)})();

;(()=>{const _p=profile;
profile=async function(){await _p();
 const h=document.querySelector('#app .phead');if(!h||$('foto'))return;
 h.insertAdjacentHTML('beforeend','<button type="button" class="alt" id="foto">📷 Şəkli dəyiş</button><input type="file" id="fotof" accept="image/*" hidden>');
 $('foto').onclick=()=>$('fotof').click();
 $('fotof').onchange=async e=>{const f=e.target.files[0],b=$('foto');if(!f)return;b.disabled=true;
  const src=URL.createObjectURL(f);
  try{const img=new Image();img.src=src;await img.decode();
   const s=Math.min(img.naturalWidth,img.naturalHeight),c=document.createElement('canvas');c.width=c.height=256;
   c.getContext('2d').drawImage(img,(img.naturalWidth-s)/2,(img.naturalHeight-s)/2,s,s,0,0,256,256);
   const blob=await new Promise(r=>c.toBlob(r,'image/jpeg',.85)),path=`${me.id}/${Date.now()}.jpg`,bucket=db.storage.from('avatars');
   const {error}=await bucket.upload(path,blob,{contentType:'image/jpeg'});if(error)throw error;
   const url=bucket.getPublicUrl(path).data.publicUrl;
   const {data,error:err}=await db.auth.updateUser({data:{foto:url,avatar_url:url}});if(err)throw err;
   me=data.user;say('Şəkil dəyişdi');await profile();
  }catch(x){say('Şəkil yüklənmədi: '+x.message)}
  finally{URL.revokeObjectURL(src);b.disabled=false}}};
})();