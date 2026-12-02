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
