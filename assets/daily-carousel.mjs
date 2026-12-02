import {dailyDateKey,selectDailyAgents,deckCard,validDeckItem} from './daily-carousel-core.mjs';
const root=document.querySelector('#daily-deck');
if(root){
 const stage=root.querySelector('#deck-stage'),controls=root.querySelector('.deck-controls'),prev=root.querySelector('.deck-prev'),next=root.querySelector('.deck-next'),play=root.querySelector('.deck-play'),position=root.querySelector('#deck-position'),status=root.querySelector('#deck-status'),source=root.querySelector('#deck-source'),dots=[...root.querySelectorAll('[data-deck-jump]')];
 const reduce=matchMedia('(prefers-reduced-motion: reduce)');
 let cards=[...stage.querySelectorAll('.daily-card')],active=0,day=root.dataset.day,playing=!reduce.matches,hovered=false,interacted=false,busy=false,loadedDay='',lastRefresh=0,touch=null,visible=true;
 const offset=(i,n)=>{const d=(i-active+n)%n;return d>Math.floor(n/2)?d-n:d;};
 function show(i,announce=false){
  if(!cards.length)return;active=(i%cards.length+cards.length)%cards.length;
  cards.forEach((card,index)=>{const off=offset(index,cards.length);card.dataset.deckOffset=String(off);card.hidden=Math.abs(off)>3;card.querySelector('.deck-actions').hidden=off!==0;card.querySelector('.deck-details').hidden=off!==0;card.querySelector('.deck-select').hidden=off===0;});
  position.textContent=String(active+1).padStart(2,'0')+' / '+cards.length;
  dots.forEach((d,i)=>{if(Math.floor(active/4)===i)d.setAttribute('aria-current','true');else d.removeAttribute('aria-current');});
  if(announce)status.textContent='Agent '+(active+1)+' of '+cards.length+': '+cards[active].querySelector('h3').textContent;
 }
 function setPlaying(v){playing=v&&!reduce.matches;play.textContent=playing?'Ⅱ':'▶';const label=playing?'Pause automatic slides':'Play automatic slides';play.setAttribute('aria-label',label);play.title=label;play.hidden=reduce.matches;}
 function manual(i){interacted=true;setPlaying(false);show(i,true);}
 controls.hidden=false;show(0);setPlaying(playing);
 prev.addEventListener('click',()=>manual(active-1));next.addEventListener('click',()=>manual(active+1));
 dots.forEach(b=>b.addEventListener('click',()=>manual(Number(b.dataset.deckJump))));
 play.addEventListener('click',()=>{interacted=true;setPlaying(!playing);});
 stage.addEventListener('click',e=>{const b=e.target.closest('.deck-select');if(!b)return;const i=cards.indexOf(b.closest('.daily-card'));if(i<0)return;manual(i);prev.focus({preventScroll:true});});
 root.addEventListener('keydown',e=>{if(e.altKey||e.ctrlKey||e.metaKey||e.shiftKey||!['ArrowLeft','ArrowRight'].includes(e.key))return;e.preventDefault();manual(active+(e.key==='ArrowLeft'?-1:1));});
 root.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')hovered=true;});root.addEventListener('pointerleave',()=>{hovered=false;});
 stage.addEventListener('touchstart',e=>{const p=e.changedTouches[0];touch={x:p.clientX,y:p.clientY};},{passive:true});
 stage.addEventListener('touchend',e=>{if(!touch)return;const p=e.changedTouches[0],dx=p.clientX-touch.x,dy=p.clientY-touch.y;touch=null;if(Math.abs(dx)>48&&Math.abs(dx)>Math.abs(dy)*1.4)manual(active+(dx<0?1:-1));},{passive:true});
 stage.addEventListener('touchcancel',()=>{touch=null;},{passive:true});
 reduce.addEventListener?.('change',()=>setPlaying(!reduce.matches&&!interacted));
 if('IntersectionObserver' in window)new IntersectionObserver(entries=>{visible=entries[0]?.isIntersecting??true;},{threshold:.2}).observe(root);
 setInterval(()=>{if(playing&&visible&&!hovered&&!document.hidden&&!root.contains(document.activeElement))show(active+1);},7500);
 async function json(url){const r=await fetch(url,{signal:AbortSignal.timeout(6000)});if(!r.ok)throw Error('Unavailable');return r.json();}
 async function refresh(){
  const today=dailyDateKey();if(busy||loadedDay===today||Date.now()-lastRefresh<30000)return;busy=true;lastRefresh=Date.now();
  try{
   const [catalog,ranked]=await Promise.allSettled([json('/daily-agents.json'),json('/api/trending?window=daily&day='+encodeURIComponent(today))]);
   if(catalog.status!=='fulfilled'||!Array.isArray(catalog.value.items))return;
   const measured=ranked.status==='fulfilled'&&ranked.value.day===today&&Array.isArray(ranked.value.items);
   const items=selectDailyAgents(catalog.value.items.filter(validDeckItem),measured?ranked.value.items:[],today);
   if(items.length!==20)return;
   // Don't replace an active link while someone is using it.
   if(root.contains(document.activeElement))return;
   const old=cards[active]?.dataset.deckSlug,keep=interacted?items.findIndex(a=>a.slug===old):-1;
   stage.innerHTML=items.map((a,i)=>deckCard(a,i,keep>=0?keep:0)).join('');
   cards=[...stage.querySelectorAll('.daily-card')];day=today;root.dataset.day=day;
   const count=items.filter(a=>a.feature==='popular').length;
   source.textContent=count?'Popular picks + daily discoveries':'New discoveries every day';
   source.title=count?'Based on recorded opens, copies and saves: yesterday first, then the last seven completed days. Remaining picks rotate daily.':'Featured agents rotate daily; not a usage ranking.';
   if(measured)loadedDay=today;
   show(keep>=0?keep:0);
  }catch{}finally{busy=false;}
 }
 refresh();setInterval(refresh,60000);document.addEventListener('visibilitychange',()=>{if(!document.hidden)refresh();});
}
