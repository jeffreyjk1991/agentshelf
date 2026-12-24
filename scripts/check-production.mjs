import fs from 'node:fs';
const base='https://www.aibin.me';
const groups=[['agents','catalog.json'],['agents','prompt-agents/catalog.json'],['automations','automations/catalog.json'],['tools','everyday/catalog.json'],['live-agents','live-agents/catalog.json']];
const entries=groups.flatMap(([prefix,file])=>JSON.parse(fs.readFileSync(file,'utf8')).map(a=>({prefix,...a})));
const expectedCredits=entries.length,expectedCompatibility=entries.filter(a=>a.prefix!=='live-agents').length;
const failures=[],stats={compatibilityCards:0,handoffLinksOk:0,pagesOk:0,pagesFailed:0,downloadLinksOk:0,downloadLinksMissing:0,liveOk:0,liveFailed:0};
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const request=(path,options={})=>fetch(base+path,{...options,headers:{'User-Agent':'AIBin authorized marketplace QA/1.0',...(options.headers||{})},signal:AbortSignal.timeout(15000),redirect:'error'});
const fail=(type,slug,error)=>failures.push({type,slug,error:String(error).slice(0,240)});
try{
 const r=await request('/');const html=await r.text();stats.compatibilityCards=(html.match(/class="compatibility-icon"/g)||[]).length;const credits=(html.match(/class="agent-creator editorial-credit"/g)||[]).length;const handles=new Set([...html.matchAll(/class="agent-creator editorial-credit"[^>]*>(@[a-z0-9.-]+) /g)].map(m=>m[1]));console.log('PUBLIC_EDITORIAL_CREDITS',JSON.stringify({credits,profiles:handles.size}));if(handles.size!==22)fail('home','editorial-profiles','Expected 22 distinct AIBin editorial profiles');if(credits!==expectedCredits)fail('home','creator-credits',`Expected ${expectedCredits} built-in creator credits`);console.log('PUBLIC_COMPATIBILITY',JSON.stringify({cards:stats.compatibilityCards,expected:expectedCompatibility}));if(stats.compatibilityCards!==expectedCompatibility)fail('home','compatibility-icons',`Expected ${expectedCompatibility} chat-compatible listings with one mark each`);
 console.log('PUBLIC_HOME',JSON.stringify({http:r.status,categoryOnly:html.includes('home-category-filters'),sortMenu:html.includes('id="market-sort"'),typeFilters:html.includes('data-filter="Use here"')||html.includes('data-filter="Get agent"'),liveIcons:(html.match(/class="live-indicator"/g)||[]).length,tagline:html.includes('Don’t just chat with AI.<br><span>Make it work for you.</span>')}));
 if(!r.ok||!html.includes('home-category-filters')||html.includes('id="market-sort"')||html.includes('data-filter="Use here"')||html.includes('data-filter="Get agent"'))fail('home','homepage','Latest homepage markers missing');
}catch(e){fail('home','homepage',e.message);}
for(const a of entries.filter(a=>a.prefix==='live-agents')){
 try{
  const r=await request('/api/live-run',{method:'POST',headers:{'Content-Type':'application/json','Origin':base},body:JSON.stringify({slug:a.slug,input:a.example})});
  const raw=await r.text();let j;try{j=JSON.parse(raw);}catch{j={message:'Non-JSON response'};}
  const rows=Array.isArray(j?.result?.rows)?j.result.rows.length:0;
  console.log('PRODUCTION_LIVE',JSON.stringify({agent:a.slug,http:r.status,rows,message:r.ok?undefined:String(j.message||'').slice(0,180)}));
  if(!r.ok||rows===0)throw Error('HTTP '+r.status+': '+String(j.message||'No result rows'));
  stats.liveOk++;
 }catch(e){stats.liveFailed++;fail('live-api',a.slug,e.message);}
 await sleep(300);
}
// Public read-only checks for all listing paths. No votes or submissions are posted.
let index=0;
async function worker(){
 while(index<entries.length){
  const a=entries[index++],path='/'+a.prefix+'/'+a.slug;
  try{
   const r=await request(path),html=await r.text();
   if(!r.ok||!html.includes('<h1>')||!html.includes('<title>'))throw Error('Invalid page HTTP '+r.status);
   stats.pagesOk++;
   if(a.prefix!=='live-agents'){
    const launch=html.match(/class="btn primary ready-use" data-launch-mode="(prefill|copy)" href="([^"]+)"/);if(launch&&html.includes('ready-copy-primary')&&html.includes('ready-open-fallback'))stats.handoffLinksOk++;else fail('chat-handoff',a.slug,'New launch control or clipboard fallback missing');
    const target='/downloads/'+a.slug+'-agent.txt';
    if(html.includes('href="'+target+'" download'))stats.downloadLinksOk++;
    else{stats.downloadLinksMissing++;fail('download-link',a.slug,'Ready-to-download link missing');}
   }
  }catch(e){stats.pagesFailed++;fail('page',a.slug,e.message);}
  await sleep(150);
 }
}
await Promise.all(Array.from({length:3},worker));
try{
 const r=await request('/api/marketplace-votes');console.log('PUBLIC_VOTING_RETIRED',r.status);if(r.status!==410)fail('retired-api','marketplace-votes','HTTP '+r.status);
 const form=await request('/community'),html=await form.text();
 const fields=['name','creator','category','provider','description','source','consent'];
 if(!form.ok||(html.match(/<form\b/g)||[]).length!==1||!html.includes('<label>Username<input name="creator"')||!fields.every(k=>html.includes('name="'+k+'"')))fail('submission-form','community','Unified form missing');
 console.log('PUBLIC_SUBMISSION_FORM',JSON.stringify({http:form.status,forms:(html.match(/<form\b/g)||[]).length}));
 const db=await request('/api/submissions'),j=await db.json();console.log('PUBLIC_SUBMISSION_DB',JSON.stringify({http:db.status,valid:Array.isArray(j.agents),diagnostic:typeof j.code==='string'&&/^DB_[A-Z_]+$/.test(j.code)?j.code:undefined}));
 if(!db.ok||!Array.isArray(j.agents))fail('submission-db','submissions','HTTP '+db.status+(typeof j.code==='string'&&/^DB_[A-Z_]+$/.test(j.code)?' '+j.code:''));
}catch(e){fail('submissions','community',e.message);}
console.log('PRODUCTION_SUMMARY',JSON.stringify(stats));
for(const failure of failures)console.log('PRODUCTION_FAILURE',JSON.stringify(failure));
if(failures.length)process.exitCode=1;
