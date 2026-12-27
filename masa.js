// Masada profil şəkilləri + hər gediş üçün 20 saniyə
(()=>{
const VAXT=20, sira={2:['me','top'],3:['me','right','left'],4:['me','right','top','left']};
const sekil=new Map(), gozleyen=new Set();
const bos='data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><rect width="40" height="40" fill="#6b0f20"/><g fill="#f8dfa6"><circle cx="20" cy="15" r="7"/><path d="M6 38c1-10 7-14 14-14s13 4 14 14z"/></g></svg>');
document.head.insertAdjacentHTML('beforeend','<style>#app .board .av img{display:block;width:100%;height:100%;object-fit:cover;border-radius:50%}#app .board .av{padding:0;overflow:visible}</style>');

async function yukle(ids){
 ids.forEach(i=>gozleyen.add(i));
 const {data,error}=await db.rpc('sekiller',{ids});
 ids.forEach(i=>gozleyen.delete(i));
 if(error)return;
 ids.forEach(i=>sekil.set(i,''));(data||[]).forEach(x=>sekil.set(x.uid,x.url||''));
 cek()}

function cek(){
 if(!room?.players||!me)return;
 const n=room.status==='waiting'?room.size:room.players.length,s=room.players.indexOf(me.id),lazim=[];
 sira[n]?.forEach((yer,o)=>{
  const av=document.querySelector(`#app .board .seat.${yer} .av`),id=room.players[(s+o)%n];
  if(!av||!id)return;
  const bot=id!==me.id&&(room.bot||room.bots?.includes(id));
  if(bot){av.textContent='🤖';return}
  const oz=id===me.id?me.user_metadata?.avatar_url:'',url=oz||sekil.get(id);
  if(!url&&!room.bot&&!sekil.has(id)&&!gozleyen.has(id))lazim.push(id);
  const img=new Image();img.alt='';img.referrerPolicy='no-referrer';img.onerror=()=>{img.onerror=null;img.src=bos};img.src=url||bos;
  av.replaceChildren(img)});
 if(lazim.length)yukle(lazim)}

const _table=table;
table=function(){_table();cek();
 // vaxt zolağı 20 saniyəlik olsun
 document.querySelector('#app .timer i')?.style.setProperty('animation-duration',VAXT+'s','important')};

// vaxt bitən kimi serverə xəbər ver (avtomatik daş üçün)
setInterval(()=>{if(room&&!room.bot&&room.status==='playing'&&Date.now()-t0>(VAXT+.5)*1000)ping()},1000);
})();
