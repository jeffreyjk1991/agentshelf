export const aiProviders=Object.freeze(['chatgpt','claude','gemini']);
const destinations={
 'chatgpt.com':['chatgpt',/^\/(?:$|(?:c|g|share|project|projects|tasks)(?:\/|$))/],
 'claude.ai':['claude',/^\/(?:$|(?:new|chat|project|projects|artifacts)(?:\/|$))/],
 'gemini.google.com':['gemini',/^\/(?:$|(?:app|share|gem|gems)(?:\/|$))/]
};
export function aiProviderFor(raw){
 try{
  const u=new URL(raw);
  if(u.protocol!=='https:'||u.port||u.username||u.password||!Object.hasOwn(destinations,u.hostname))return null;
  const [provider,path]=destinations[u.hostname];
  return path.test(u.pathname)?provider:null;
 }catch{return null;}
}
export function recordProviderOpen(href){
 try{
  if(navigator.globalPrivacyControl||navigator.doNotTrack==='1'||localStorage.getItem('agentshelf:analytics-off')==='1')return;
  const provider=aiProviderFor(href);
  if(!provider)return;
  fetch('/api/provider-usage',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({provider}),keepalive:true}).catch(()=>{});
 }catch{/* Analytics must not interrupt the handoff. */}
}
if(typeof document!=='undefined'){
 const linkOpen=e=>{
  // Normal navigation is counted here; clipboard-gated navigations are counted only
  // where the app actually sends the visitor to the provider after successful copy.
  if(!e.isTrusted||e.defaultPrevented||(e.type==='auxclick'&&e.button!==1))return;
  const anchor=e.target instanceof Element?e.target.closest('a[href]'):null;
  if(!anchor||anchor.hasAttribute('download')||anchor.closest('[hidden]'))return;
  recordProviderOpen(anchor.href);
 };
 document.addEventListener('click',linkOpen);
 document.addEventListener('auxclick',linkOpen);
}
