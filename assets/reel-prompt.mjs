import {copyAgentText} from './chat-launch.mjs';

const clean=(v,max)=>String(v??'').trim().replace(/\s+/gu,' ').slice(0,max);
export function makeReelPrompt(input){
 const product=clean(input.product,80),benefit=clean(input.benefit,360);
 if(!product||!benefit)throw Error('Enter a product name and what it does.');
 const platform=['Instagram Reels','TikTok','YouTube Shorts'].includes(input.platform)?input.platform:'Instagram Reels';
 const style=['Clear and practical','Fast and punchy','Warm and conversational'].includes(input.style)?input.style:'Clear and practical';
 let url='';
 if(input.url?.trim()){
  let u;
  try{u=new URL(input.url);}catch{throw Error('Enter a complete public website URL, or leave it blank.');}
  if(!['https:','http:'].includes(u.protocol)||u.username||u.password)throw Error('Use a public HTTP or HTTPS URL without sign-in details.');
  u.search='';u.hash='';url=u.href.slice(0,300);
 }
 const brief={'Product':product,'What it does':benefit,'Audience':clean(input.audience,120)||'People who would benefit from the product','Platform':platform,'Tone':style,'Call to action':clean(input.cta,100)||'Try the product'};
 if(url)brief['Public reference URL']=url;
 return [
  'Create a 30-second vertical (9:16) product demo for '+platform+'. Use this brief as source material:',
  JSON.stringify(brief,null,2),
  'Show the actual product. Use screenshots or screen recordings I attach. If I provide a public link and you can browse, use it for reference. If you cannot see a screen, label the shot I need to capture rather than inventing an interface, feature, result, price, customer quote, or claim.',
  'Use three beats: 0–4s, a specific hook about the problem; 4–24s, show one key action and its real result; 24–30s, end with the call to action. Write a natural voiceover of 55–70 words, short on-screen captions that stay within the central safe area, and specific shot directions tied to the provided UI.',
  'If you can generate or edit a video with the supplied media, create the vertical demo. Otherwise give me a timecoded shot list, voiceover, captions, and an editing plan I can use in a video editor. Never claim an MP4 was created unless one is actually attached.'
 ].join('\n\n');
}

const form=typeof document==='undefined'?null:document.getElementById('reel-prompt-form');
if(form){
 const analytics=(type,slug)=>import('./my-agents.mjs').then(m=>m.event(type,slug)).catch(()=>{});
 const result=document.getElementById('reel-prompt-result'),output=document.getElementById('reel-prompt-text'),status=document.getElementById('reel-prompt-status');
 const copy=document.getElementById('reel-copy-prompt');
 form.querySelector('button[type=submit]').disabled=false;
 form.addEventListener('submit',e=>{
  e.preventDefault();
  try{
   output.value=makeReelPrompt(Object.fromEntries(new FormData(form)));
   result.hidden=false;
   status.textContent='Prompt ready. Copy it and paste it into your AI chat.';
   output.focus({preventScroll:true});
   result.scrollIntoView({block:'nearest'});
   analytics('tool_run','product-demo-reel-prompt-create');
  }catch(error){
   result.hidden=true;output.value='';status.textContent=error.message;
  }
 });
 form.addEventListener('input',()=>{if(!result.hidden){result.hidden=true;output.value='';status.textContent='Generate a new prompt to use the updated details.';}});
 copy.addEventListener('click',async()=>{
  if(await copyAgentText(output.value)){status.textContent='Copied. Paste the prompt into your AI chat.';analytics('copy','product-demo-reel-prompt');}
  else{output.focus();output.select();status.textContent='Copy the selected prompt manually.';}
 });
}
