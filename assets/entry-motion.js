// Enhance the first entry only. A failed or late script leaves content immediately usable.
(()=>{
 const loader=document.querySelector('.site-preloader');
 if(!loader||!window.matchMedia('(prefers-reduced-motion: no-preference)').matches||document.visibilityState==='hidden')return;
 const navigation=performance.getEntriesByType('navigation')[0];
 if(navigation?.type==='back_forward'||performance.now()>500)return;
 // If storage is blocked, the same-origin referrer still prevents an internal replay.
 try{if(document.referrer&&new URL(document.referrer).origin===location.origin)return;}catch{}
 try{if(sessionStorage.getItem('aibin-entry-seen'))return;sessionStorage.setItem('aibin-entry-seen','1');}catch{}
 const dismiss=()=>{loader.hidden=true;window.removeEventListener('pointerdown',dismiss,true);window.removeEventListener('keydown',dismiss,true);};
 window.addEventListener('pointerdown',dismiss,{capture:true,once:true});
 window.addEventListener('keydown',dismiss,{capture:true,once:true});
 window.addEventListener('pagehide',dismiss,{once:true});
 loader.addEventListener('animationend',e=>{if(e.target===loader)dismiss();});
 loader.hidden=false;
 window.setTimeout(dismiss,800);
})();

// A small, best-effort marker animation across primary links, without opting
// the entire document into a native view transition or delaying navigation.
(()=>{
 const nav=document.querySelector('.market-nav'), marker=nav?.querySelector('.nav-morph-marker');
 if(!nav||!marker)return;
 const key='aibin-nav-marker-motion', motion=window.matchMedia('(prefers-reduced-motion: no-preference)');
 let previous=null;
 try{previous=JSON.parse(sessionStorage.getItem(key)||'null');sessionStorage.removeItem(key);}catch{}
 if(motion.matches&&previous&&typeof marker.animate==='function'){
  try{
   const from=new URL(document.referrer), rect=marker.getBoundingClientRect();
   if(from.origin===location.origin&&from.pathname===previous.from&&location.pathname===previous.to&&
      Date.now()-previous.at>=0&&Date.now()-previous.at<5000&&Math.abs(innerWidth-previous.viewport)<2&&
      [previous.x,previous.y,previous.width].every(Number.isFinite)&&previous.width>0&&rect.width>0){
    marker.animate([{transform:'translate('+(previous.x-rect.x)+'px,'+(previous.y-rect.y)+'px) scaleX('+(previous.width/rect.width)+')'},{transform:'none'}],
     {duration:280,easing:'cubic-bezier(.2,.8,.2,1)'});
   }
  }catch{} // Storage, referrer or animation unavailable: keep the static marker.
 }
 nav.addEventListener('click',event=>{
  if(!motion.matches||event.defaultPrevented||event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
  const anchor=event.target.closest?.('a[href]');
  if(!anchor||anchor.target&&anchor.target!=='_self'||anchor.hasAttribute('download'))return;
  try{
   const url=new URL(anchor.href,location.href);
   if(url.origin!==location.origin||url.pathname===location.pathname)return;
   const rect=marker.getBoundingClientRect();
   if(rect.width>0)sessionStorage.setItem(key,JSON.stringify({from:location.pathname,to:url.pathname,at:Date.now(),viewport:innerWidth,x:rect.x,y:rect.y,width:rect.width}));
  }catch{}
  // No preventDefault: links, history, accessibility, and keyboard use remain native.
 });
})();
