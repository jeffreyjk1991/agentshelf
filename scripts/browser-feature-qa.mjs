// Browser tests run against a locally built site with mocked APIs. They never write to production or call external AI services.
import { chromium } from 'playwright';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import {createServer} from 'node:http';
const root=path.resolve('dist');
const homepageCatalogs=['catalog.json','prompt-agents/catalog.json','automations/catalog.json','everyday/catalog.json','live-agents/catalog.json'];
const [baseAgents,promptAgents,automations,browserTools,liveTools]=await Promise.all(
 homepageCatalogs.map(async file=>JSON.parse(await fs.readFile(file,'utf8')).length));
const agentCardCount=baseAgents+promptAgents;
const homepageCardCount=agentCardCount+automations+browserTools+liveTools;
const toolsCardCount=browserTools+liveTools+1; // Reel Maker is generated separately.
const types={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.mjs':'text/javascript; charset=utf-8','.css':'text/css','.json':'application/json','.webmanifest':'application/manifest+json','.png':'image/png','.svg':'image/svg+xml','.txt':'text/plain'};
const events=[],traffic=[],newsletterRequests=[];
let community=[],catalogFailures=0;
const server=createServer(async(req,res)=>{
 const url=new URL(req.url,'http://localhost');const name=url.pathname;
 if(name.startsWith('/api/')){
  res.setHeader('Content-Type','application/json');
  if(name==='/api/trending'&&req.method==='GET'){res.end(JSON.stringify({items:[{slug:'job-opening-scout',actions:5},{slug:'flight-price-watcher',actions:2},{slug:'unknown-agent',actions:100}]}));return;}
  if(name==='/api/newsletter'&&req.method==='POST'){let body='';for await(const chunk of req)body+=chunk;const data=JSON.parse(body);newsletterRequests.push(data);res.end(JSON.stringify(data.action==='subscribe'?{message:'Thanks! You’re on the list.',withdrawToken:'a'.repeat(43)}:{message:'Subscription request canceled if the link was valid.'}));return;}
  if(name==='/api/submissions'&&req.method==='GET'){res.end(JSON.stringify({agents:community}));return;}
  if(name==='/api/traffic'&&req.method==='POST'){let body='';for await(const chunk of req)body+=chunk;traffic.push(JSON.parse(body));res.end('{}');return;}
  if(name==='/api/engagement'&&req.method==='POST'){let body='';for await(const chunk of req)body+=chunk;events.push(JSON.parse(body));res.end('{}');return;}
  res.statusCode=503;res.end('{}');return;
 }
 if(name==='/agent-experience.json'&&catalogFailures>0){catalogFailures--;res.statusCode=503;res.end('Unavailable');return;}
 try{let file=path.resolve(root,'.'+(name==='/'?'/index.html':name));if(!file.startsWith(root+path.sep))throw Error('Invalid path');if(!path.extname(file))file+='.html';
 const b=await fs.readFile(file);res.setHeader('Content-Type',types[path.extname(file)]||'application/octet-stream');res.setHeader('Content-Security-Policy',"default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; connect-src 'self'; object-src 'none'; base-uri 'self'; frame-ancestors 'none'; form-action 'self'");res.end(b);
 }catch{res.statusCode=404;res.end('Not found');}
});
await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
const base='http://127.0.0.1:'+server.address().port;
const browser=await chromium.launch({headless:true,...(process.env.CHROME_BIN?{executablePath:process.env.CHROME_BIN}:{})});
const failures=[];
async function run(name,fn){try{await fn();console.log('PASS',name);}catch(error){failures.push(name);console.error('FAIL',name,error.stack);}}
async function ctx(width=390){const c=await browser.newContext({viewport:{width,height:844},acceptDownloads:true,permissions:['clipboard-read','clipboard-write'],serviceWorkers:'block'});const p=await c.newPage();p.setDefaultTimeout(8000);const errors=[];p.on('pageerror',e=>errors.push(e.message));return {c,p,errors};}
async function visible(p,selector){await p.locator(selector).first().waitFor({state:'visible'});}
async function go(p,route){await p.goto(base+route);await p.waitForLoadState('domcontentloaded');}
async function create(p,goal){await p.locator('#vibe-goal').fill(goal);await p.locator('.vibe-form button[type=submit]').click();await visible(p,'.vibe-result');}
try{
 await run('Growth features are compact, consent-based, responsive and linked to real catalog items',async()=>{
  for(const w of [320,390,1280]){const {c,p,errors}=await ctx(w);try{
   await go(p,'/');await visible(p,'#daily-agent');await p.waitForFunction(()=>document.querySelector('#daily-label').textContent==='AGENT OF THE DAY');assert.equal(await p.locator('.home-categories,#trending-panel').count(),0);const edges=await p.evaluate(()=>{const grid=document.querySelector('.home-agent-grid').getBoundingClientRect();return ['.daily-pick','.weekly-signup'].map(s=>{const r=document.querySelector(s).getBoundingClientRect();return {s,left:Math.abs(r.left-grid.left),right:Math.abs(r.right-grid.right)};});});for(const e of edges)assert.ok(e.left<2&&e.right<2,JSON.stringify(e));await go(p,'/open-source');await visible(p,'#trending-panel summary');await p.locator('#trending-panel summary').click();assert.equal(await p.locator('#trending-list a').count(),2);assert.equal(await p.locator('#trending-list a').first().getAttribute('href'),'/automations/job-opening-scout');const aligned=await p.evaluate(()=>{const grid=document.querySelector('#search-grid').getBoundingClientRect(),panel=document.querySelector('#trending-panel').getBoundingClientRect();return Math.abs(grid.left-panel.left)<2&&Math.abs(grid.right-panel.right)<2;});assert.ok(aligned);assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));await go(p,'/');await visible(p,'#daily-agent');assert.ok(await p.locator('#daily-agent').getAttribute('href'));assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));assert.equal(await p.locator('.weekly-form').count(),1);
   const before=newsletterRequests.length;await p.locator('.weekly-form button').click();assert.equal(newsletterRequests.length,before);assert.equal(await p.locator('.weekly-form input[type=checkbox]').count(),0);await p.locator('.weekly-email-visible').fill('reader@example.test');await p.locator('.weekly-form button').click();await visible(p,'.weekly-withdraw');assert.deepEqual(newsletterRequests.at(-1),{action:'subscribe',email:'reader@example.test',consent:true});assert.ok((await p.locator('.weekly-status').textContent()).includes('on the list'));
   await p.locator('.weekly-withdraw').click();await visible(p,'#weekly-manage-action');await p.locator('#weekly-manage-action').click();await p.waitForFunction(()=>document.querySelector('#weekly-manage-status').textContent.includes('canceled'));assert.deepEqual(newsletterRequests.at(-1),{action:'withdraw',token:'a'.repeat(43)});assert.equal(new URL(p.url()).hash,'');assert.deepEqual(errors,[]);
  }finally{await c.close();}}
 });
 await run('Blog footer, responsive topic library, search, article references and agent links',async()=>{
  for(const w of [320,390,1280]){const {c,p,errors}=await ctx(w);try{
   await go(p,'/');const footer=p.locator('.footlinks');assert.equal(await footer.locator(':scope > a[href="/blog"]').count(),1);
   await footer.locator('a[href="/blog"]').click();await p.waitForURL('**/blog');await visible(p,'.blog-index');
   assert.equal(await p.locator('[data-blog-card]').count(),50);assert.equal(await p.locator('[data-blog-group]').count(),5);
   assert.equal(await p.locator('[data-blog-card]:visible').count(),50);
   await visible(p,'#blog-search');await p.locator('#blog-search').fill('chatgpt vs claude');await p.waitForFunction(()=>document.querySelector('#blog-count').textContent.includes(' of 50 articles'));
   assert.ok(await p.locator('[data-blog-card]:visible').count()>=1);assert.ok(await p.locator('[data-blog-card]:visible').count()<50);
   await p.locator('#blog-search').fill('zzzzzznoarticle');await visible(p,'#blog-empty');assert.equal(await p.locator('[data-blog-card]:visible').count(),0);
   await p.locator('#blog-search').fill('');assert.equal(await p.locator('[data-blog-card]:visible').count(),50);
   assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
   await p.locator('a[href="/blog/chatgpt-vs-claude-ai-agents"]').first().click();await p.waitForURL('**/blog/chatgpt-vs-claude-ai-agents');await visible(p,'.blog-article');
   assert.ok((await p.locator('.blog-references a').count())>=2);assert.equal(await p.locator('.blog-cta a[href="/ai-agents-for-chatgpt"]').count(),1);
   assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
   await p.locator('.blog-cta a').click();await p.waitForURL('**/ai-agents-for-chatgpt');await visible(p,'.blog-related a[href="/blog/chatgpt-vs-claude-ai-agents"]');
   assert.deepEqual(errors,[]);
  }finally{await c.close();}}
 });
 await run('Job-search guide shows an employer shortlist and attributes a Scout handoff, respecting opt-out',async()=>{
  const {c,p,errors}=await ctx(390);
  try{
   await c.route('https://chatgpt.com/**',r=>r.fulfill({body:'Mock provider'}));
   const guide='/blog/ai-agent-for-job-search',scout='/automations/job-opening-scout',handoff='job-opening-scout-from-job-guide';
   const hits=()=>events.filter(e=>e.slug===handoff);
   const start=hits().length;
   await go(p,guide+'?private=discard');
   const shortlist=p.locator('section[aria-labelledby="job-sample"]');
   await shortlist.waitFor();assert.equal(await shortlist.locator('li a').count(),2);
   assert.match(await shortlist.textContent(),/Excluded:/);
   assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
   assert.equal(await p.locator('.blog-cta a').count(),1);
   await p.locator('.blog-cta a').click();await p.waitForURL('**'+scout);
   assert.equal(hits().length,start);
   await p.locator('.ready-use[data-launch-mode=prefill]').waitFor();
   const recorded=p.waitForResponse(r=>r.url().endsWith('/api/engagement')&&r.request().postDataJSON()?.slug===handoff);
   const popup=p.waitForEvent('popup');
   await p.locator('.ready-use').click();await recorded;await (await popup).close();
   assert.deepEqual(hits().slice(start),[{type:'open_chat',slug:handoff}]);
   const repeat=p.waitForEvent('popup');await p.locator('.ready-use').click();await (await repeat).close();
   await go(p,'/privacy');await p.locator('#analytics-opt-out').check();
   await go(p,guide);await p.locator('.blog-cta a').click();await p.waitForURL('**'+scout);
   await p.locator('.ready-use[data-launch-mode=prefill]').waitFor();
   const optedOut=p.waitForEvent('popup');await p.locator('.ready-use').click();await (await optedOut).close();
   await p.waitForLoadState('networkidle');assert.equal(hits().length,start+1);
   assert.deepEqual(errors,[]);
  }finally{await c.close();}
 });
 await run('Anonymous traffic records each page, distinguishes first and returning visits, and honors opt-out',async()=>{
  const {c,p,errors}=await ctx(390);try{
   traffic.length=0;
   async function visit(url){const recorded=p.waitForResponse(r=>r.url().endsWith('/api/traffic')&&r.request().method()==='POST');await go(p,url);await recorded;}
   await visit('/?utm_source=chatgpt&private=discard#private');
   assert.deepEqual(traffic.at(-1),{kind:'first_visit',path:'/',source:'chatgpt'});
   await visit('/agent-teams');
   assert.deepEqual(traffic.at(-1),{kind:'page_view',path:'/agent-teams',source:'direct_or_unknown'});
   await p.evaluate(()=>localStorage.setItem('agentshelf:last-visit',String(Date.now()-31*60000)));
   await visit('/tools');
   assert.equal(traffic.at(-1).kind,'return_visit');assert.equal(traffic.at(-1).path,'/tools');
   await visit('/privacy');await p.locator('#analytics-opt-out').check();
   const before=traffic.length;await go(p,'/open-source');await p.waitForLoadState('networkidle');assert.equal(traffic.length,before);
   assert.deepEqual(errors,[]);
  }finally{await c.close();}
 });
 await run('Electric dash canvas is consistent across the site, reduced motion and print',async()=>{
  for(const w of [390,1280]){const {c,p,errors}=await ctx(w);try{
   for(const route of ['/','/open-source','/agent-teams','/agent-packs','/tools','/agents/social-caption-writer']){
    await go(p,route);
    const bg=await p.evaluate(()=>{const s=getComputedStyle(document.body),main=document.querySelector('main.wrap');const layers=['::before','::after'].map(part=>{const t=getComputedStyle(main,part);return {image:t.backgroundImage,events:t.pointerEvents,motion:t.animationName,iterations:t.animationIterationCount};});return {image:s.backgroundImage,size:s.backgroundSize,repeat:s.backgroundRepeat,color:s.backgroundColor,layers,overflow:document.documentElement.scrollWidth>innerWidth+1};});
    assert.equal(bg.image,'none');assert.equal(bg.color,'rgb(240, 241, 239)');assert.equal(bg.overflow,false);
    for(const layer of bg.layers){assert.ok(layer.image.includes('data:image/svg+xml'));assert.equal(layer.events,'none');assert.equal(layer.motion,'none');}
    await p.emulateMedia({reducedMotion:'reduce'});assert.ok(await p.evaluate(()=>['::before','::after'].every(part=>getComputedStyle(document.querySelector('main.wrap'),part).animationName==='none')));await p.emulateMedia({reducedMotion:'no-preference'});
    await p.emulateMedia({media:'print'});assert.ok(await p.evaluate(()=>getComputedStyle(document.body).backgroundImage==='none'&&['::before','::after'].every(part=>getComputedStyle(document.querySelector('main.wrap'),part).display==='none')));await p.emulateMedia({media:'screen'});
   }
   assert.deepEqual(errors,[]);
  }finally{await c.close();}}
 });
 await run('Homepage responsive, compact and fully navigable',async()=>{
  for(const w of [360,390,768,1280]){const {c,p,errors}=await ctx(w);try{
   await go(p,'/');await p.waitForSelector('#search-grid.library-ready');assert.equal(await p.locator('.vibe-form').count(),0);assert.equal(await p.locator('#search-grid > [data-agent]:visible').count(),6);
   assert.equal(await p.locator('#search-grid > [data-agent]').count(),homepageCardCount);assert.equal(await p.locator('.recurring-strip,.intent-shortcuts,.home-actions').count(),0);
   assert.equal(await p.locator('.home-category-filters [data-filter="All"]').getAttribute('aria-pressed'),'true');
   assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'Horizontal overflow at '+w);
   await p.locator('[data-filter="Photography"]').click();assert.equal(await p.locator('[data-filter="Photography"]').getAttribute('aria-pressed'),'true');
   assert.ok((await p.locator('#search-grid > [data-agent]:visible').count())>0);
   assert.ok(await p.locator('#search-grid > [data-agent]:visible').evaluateAll(nodes=>nodes.every(n=>n.dataset.category==='Photography')));
   await p.locator('[data-filter="All"]').click();await p.locator('#search').fill('passport photo');assert.ok((await p.locator('#search-grid > [data-agent]:visible').first().textContent()).includes('Passport Photo'));
   await p.locator('#search').fill('zzzzzznotanagent');await visible(p,'#empty');await p.locator('#search').fill('');await p.locator('#show-more').click();assert.equal(await p.locator('#search-grid > [data-agent]:visible').count(),homepageCardCount);
   assert.deepEqual(errors,[]);
  }finally{await c.close();}}
 });
 await run('Primary navigation reaches every major section at phone and desktop widths',async()=>{
  const paths=[['Explore','/'],['Agents','/open-source'],['Teams','/agent-teams'],['Prompts','/agent-packs'],['Tools','/tools']];
  for(const w of [320,390,768,1024,1280]){const {c,p,errors}=await ctx(w);try{
   await go(p,'/');const nav=p.locator('.market-nav');
   assert.equal(await nav.locator('a').count(),5);
   assert.ok(await nav.locator('a').evaluateAll(links=>links.every(a=>Math.abs(a.getBoundingClientRect().top-links[0].getBoundingClientRect().top)<=1)),'Primary tabs wrap at '+w);
   assert.ok(await nav.locator('a').evaluateAll(links=>links.every(a=>{const r=a.getBoundingClientRect();return r.width>0&&r.height>=32&&r.left>=-1&&r.right<=innerWidth+1;})),'Navigation clipped at '+w);
   assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'Header overflow at '+w);
   if(w===390||w===1280){for(const [name,path] of paths){await nav.getByRole('link',{name,exact:true}).click();await p.waitForLoadState('domcontentloaded');assert.equal(new URL(p.url()).pathname,path);assert.equal(await p.locator('.market-nav [aria-current]').count(),1);assert.ok(await p.locator('.market-nav [aria-current]').textContent()===name);}}
   if(w===390||w===1280){for(const [name,path] of [['Create an agent','/open-source'],['Automations','/automations'],['My Agents','/my-agents']]){await nav.getByRole('link',{name:'Agents',exact:true}).click();await p.locator('.agent-section-links').getByRole('link',{name,exact:true}).click();await p.waitForLoadState('domcontentloaded');assert.equal(new URL(p.url()).pathname,path);assert.equal(await p.locator('.market-nav [aria-current]').textContent(),'Agents');}}
   await nav.getByRole('link',{name:'Tools',exact:true}).click();await p.waitForSelector('#search-grid.library-ready');assert.equal(await p.locator('#search-grid > [data-agent]').count(),toolsCardCount);assert.equal(await p.locator('#search-grid > [data-agent]:visible').count(),12);await p.locator('#search').fill('unit price');assert.match(await p.locator('#search-grid > [data-agent]:visible').first().textContent(),/Unit Price/i);await p.locator('#search').fill('');await p.locator('#show-more').click();assert.equal(await p.locator('#search-grid > [data-agent]:visible').count(),toolsCardCount);assert.deepEqual(errors,[]);
  }finally{await c.close();}}
 });
 await run('Navigation marker moves without a document transition and respects reduced motion',async()=>{
  for(const reducedMotion of ['no-preference','reduce']){
   const {c,p,errors}=await ctx(390);try{
    await p.emulateMedia({reducedMotion});
    await p.addInitScript(()=>{
     const original=Element.prototype.animate;
     window.__markerAnimations=0;
     Element.prototype.animate=function(...args){
      if(this.classList.contains('nav-morph-marker'))window.__markerAnimations++;
      return original.apply(this,args);
     };
    });
    await go(p,'/');await p.locator('.market-nav').getByRole('link',{name:'Agents',exact:true}).click();
    await p.waitForURL('**/open-source');await p.waitForLoadState('domcontentloaded');
    assert.equal(await p.locator('.market-nav [aria-current]').textContent(),'Agents');
    assert.equal(await p.evaluate(()=>window.__markerAnimations),reducedMotion==='reduce'?0:1);
    assert.deepEqual(errors,[]);
   }finally{await c.close();}
  }
 });
 await run('Personalized builder, retry, invalidation, clipboard, download and save',async()=>{
  const {c,p,errors}=await ctx();try{
   catalogFailures=1;await go(p,'/open-source#create-agent');await create(p,'Find job openings for a data analyst every morning');assert.ok((await p.locator('.vibe-prompt').inputValue()).includes('Find job openings for a data analyst'));
   await p.locator('#vibe-goal').fill('Find job openings for a business analyst every morning');assert.equal(await p.locator('.vibe-result').isVisible(),false);await p.locator('.vibe-form button[type=submit]').click();await visible(p,'.vibe-result');assert.equal(await p.locator('.vibe-match').getAttribute('href'),'/automations/job-opening-scout');
   await p.locator('.vibe-copy').click();await p.waitForFunction(()=>document.querySelector('.vibe-result-status').textContent.includes('copied'));const copied=await p.evaluate(()=>navigator.clipboard.readText());assert.ok(copied.includes('business analyst'));
   const download=p.waitForEvent('download');await p.locator('.vibe-download').click();assert.equal((await download).suggestedFilename(),'aibin-custom-agent.txt');
   await p.locator('.vibe-save').click();assert.ok(await p.locator('.vibe-save').isDisabled());
   await go(p,'/my-agents');await visible(p,'#saved-list .saved-card');assert.equal(await p.locator('#saved-list .saved-card').count(),1);assert.ok((await p.locator('#saved-list .saved-card').first().textContent()).includes('Job Opening Scout'));
   await p.locator('#saved-list').getByRole('button',{name:'Remove',exact:true}).click();await visible(p,'#saved-empty');assert.deepEqual(errors,[]);
  }finally{await c.close();}
 });
 await run('Guided customization stays collapsed and preserves manual text, downloads and privacy',async()=>{
  const {c,p,errors}=await ctx();try{
   await go(p,'/agents/social-caption-writer');const details=p.locator('.ready-edit'),prompt=p.locator('.ready-prompt'),use=p.locator('.ready-use');
   assert.equal(await details.getAttribute('open'),null);const original=await prompt.inputValue(),originalHref=await use.getAttribute('href');
   await details.locator('summary').click();await details.locator('[data-label="Platform"]').selectOption('Instagram');await details.locator('[data-label="Tone"]').selectOption('Friendly');await details.locator('.ready-references').fill('https://example.com/reference');
   const edited=await prompt.inputValue();assert.ok(edited.startsWith(original));assert.match(edited,/Platform: Instagram/);assert.match(edited,/Tone: Friendly/);assert.match(edited,/https:\/\/example\.com\/reference/);assert.equal(await use.getAttribute('data-launch-mode'),'copy');assert.equal(new URL(await use.getAttribute('href')).search,'');
   await prompt.fill('Manual introduction\n'+edited);await details.locator('[data-label="Tone"]').selectOption('Professional');assert.ok((await prompt.inputValue()).startsWith('Manual introduction\n'));assert.match(await prompt.inputValue(),/Tone: Professional/);
   await details.locator('.ready-copy').click();await p.waitForFunction(()=>document.querySelector('.ready-status').textContent.includes('Copied.'));assert.equal(await p.evaluate(()=>navigator.clipboard.readText()),await prompt.inputValue());
   const waiting=p.waitForEvent('download');await p.locator('.ready-download').click();const d=await waiting;assert.equal(d.suggestedFilename(),'social-caption-writer-agent.txt');assert.equal(await fs.readFile(await d.path(),'utf8'),(await prompt.inputValue())+'\n');
   await details.locator('.ready-save').click();assert.match(await p.locator('.ready-status').textContent(),/Saved/);
   await details.locator('.ready-references').fill('javascript:alert(1)');await visible(p,'.customize-error');await use.click();assert.equal(new URL(p.url()).pathname,'/agents/social-caption-writer');
   await details.locator('.ready-reset').click();assert.equal(await prompt.inputValue(),original);assert.equal(await details.locator('[data-label="Platform"]').inputValue(),'');assert.equal(await details.locator('.ready-references').inputValue(),'');assert.equal(await use.getAttribute('href'),originalHref);
   await go(p,'/automations/flight-price-watcher');await p.locator('.ready-edit summary').click();await p.locator('[data-label="From and to (airports or cities)"]').fill('Detroit to Delhi');await p.locator('[data-label="Repeat"]').selectOption('Weekly');assert.match(await p.locator('.ready-prompt').inputValue(),/Repeat: Weekly/);assert.match(await p.locator('.ready-prompt').inputValue(),/Detroit to Delhi/);
   await go(p,'/tools/product-finder');await p.locator('.ai-alternative > summary').click();await p.locator('.ready-edit > summary').click();await p.locator('.ready-variables [data-label="What are you shopping for?"]').fill('Coffee grinder');assert.match(await p.locator('.ready-prompt').inputValue(),/Coffee grinder/);assert.deepEqual(errors,[]);
  }finally{await c.close();}
 });
 await run('Agents and Tools share the collection design; spatial hero remains readable and compact',async()=>{
  for(const w of [320,360,390,430,540,700,701,768,1024,1280]){const {c,p,errors}=await ctx(w);try{
   await go(p,'/');await p.waitForSelector('#search-grid.library-ready');await p.emulateMedia({reducedMotion:'reduce'});
   assert.equal(await p.locator('.vibe-form,.home-robot').count(),0);assert.equal(await p.locator('.daily-card').count(),20);assert.equal(await p.locator('.daily-card[data-deck-offset="0"]').count(),1);await visible(p,'.deck-next');assert.equal(await p.locator('.deck-play').count(),0);assert.ok(await p.locator('.deck-controls').evaluate(n=>n.getBoundingClientRect().height<=35));const first=await p.locator('.daily-card[data-deck-offset="0"]').getAttribute('data-deck-slug');await p.locator('.deck-next').click();assert.notEqual(await p.locator('.daily-card[data-deck-offset="0"]').getAttribute('data-deck-slug'),first);await p.locator('.deck-prev').click();assert.equal(await p.locator('.daily-card[data-deck-offset="0"]').getAttribute('data-deck-slug'),first);
   assert.ok(await p.locator('.home-headline,.deck-stage,.daily-card:visible').evaluateAll(nodes=>nodes.every(n=>{const r=n.getBoundingClientRect();return r.left>=-1&&r.right<=innerWidth+1;})));assert.equal(await p.locator('.daily-card:visible').count(),3);assert.equal(await p.locator('.deck-use:visible').count(),1);assert.equal(await p.locator('.deck-select:visible').count(),2);const providerLogo=p.locator('.daily-card[data-deck-offset="0"] .deck-provider-logo');await providerLogo.waitFor({state:'visible'});assert.equal(await p.locator('.deck-provider-logo:visible').count(),1);assert.match(await providerLogo.getAttribute('alt'),/^Recommended AI: (ChatGPT|Claude|Gemini)$/);await p.waitForFunction(()=>document.querySelector('.daily-card[data-deck-offset="0"] .deck-provider-logo')?.naturalWidth>0);const geometry=await p.evaluate(()=>{const stage=document.querySelector('.deck-stage').getBoundingClientRect(),center=document.querySelector('.daily-card[data-deck-offset="0"]').getBoundingClientRect(),left=document.querySelector('.daily-card[data-deck-offset="-1"]').getBoundingClientRect(),right=document.querySelector('.daily-card[data-deck-offset="1"]').getBoundingClientRect(),cta=document.querySelector('.daily-card[data-deck-offset="0"] .deck-use').getBoundingClientRect();return {height:stage.height,ratio:center.width/stage.width,clear:left.right<center.left&&right.left>center.right,cta:cta.bottom<=center.bottom+1};});assert.ok(geometry.height<=260&&geometry.ratio<=.65&&geometry.clear&&geometry.cta,JSON.stringify(geometry));const style=await p.evaluate(()=>{const c=document.querySelector('.daily-card[data-deck-offset="0"]');return {radius:parseFloat(getComputedStyle(c).borderRadius),art:getComputedStyle(c.querySelector('.deck-art')).animationName,orbit:getComputedStyle(document.querySelector('.deck-stage'),'::before').animationName,dashes:getComputedStyle(document.querySelector('.hero:has(.daily-deck)'),'::after').animationName,bodyWidth:document.documentElement.scrollWidth};});assert.ok(style.radius>=24);assert.ok(style.bodyWidth<=w+1);if(await p.evaluate(()=>matchMedia('(prefers-reduced-motion: reduce)').matches)){assert.equal(style.art,'none');assert.equal(style.orbit,'none');assert.equal(style.dashes,'none');}else{assert.equal(style.art,'emerald-art-drift');assert.equal(style.orbit,'emerald-orbit');assert.equal(style.dashes,'emerald-dash-pulse');}const neighbor=await p.locator('.daily-card[data-deck-offset="1"]').getAttribute('data-deck-slug');await p.locator('.daily-card[data-deck-offset="1"] .deck-select').click();assert.equal(await p.locator('.daily-card[data-deck-offset="0"]').getAttribute('data-deck-slug'),neighbor);
   assert.equal(await p.locator('.home-free').count(),1);assert.equal(await p.locator('.home-copy h1').evaluate(n=>getComputedStyle(n).color),'rgb(32, 34, 32)');assert.equal(await p.locator('.deck-use:visible').evaluate(n=>getComputedStyle(n).backgroundColor),'rgb(8, 121, 90)');assert.equal(await p.locator('.deck-use:visible').evaluate(n=>getComputedStyle(n).color),'rgb(255, 255, 255)');assert.ok(await p.locator('.home-free').isVisible());
   await p.locator('.market-nav a[href="/open-source"]').click();await p.waitForURL('**/open-source');await p.locator('.agent-section-links a[href="#create-agent"]').click();await p.waitForURL('**/open-source#create-agent');await visible(p,'#create-agent .vibe-form');
   assert.equal(await p.locator('#create-agent .home-robot').count(),1);assert.equal(await p.locator('.motion-toggle').count(),0);
   assert.ok(await p.locator('#create-agent').evaluate(n=>{const r=n.getBoundingClientRect();return r.left>=-1&&r.right<=innerWidth+1;}));
   if(w>600){assert.ok(await p.locator('#create-agent .spatial-float').evaluate(n=>getComputedStyle(n).animationName==='none'));await p.emulateMedia({reducedMotion:'no-preference'});assert.ok(await p.locator('#create-agent .spatial-float').evaluate(n=>{const a=n.getAnimations()[0];if(!a)return false;a.pause();a.currentTime=0;const x=getComputedStyle(n).transform;a.currentTime=3000;const y=getComputedStyle(n).transform;a.play();return x!==y;}));}
   await p.emulateMedia({reducedMotion:'no-preference'});
   for(const [url,total,query,match] of [['/open-source',agentCardCount,'passport photo',/Passport Photo/i],['/tools',toolsCardCount,'unit price',/Unit Price/i]]){
    await go(p,url);await p.waitForSelector('#search-grid.library-ready');await visible(p,'.collection-flow');assert.equal(await p.locator('.flow-node').count(),3);await visible(p,'.flow-example');await visible(p,'.flow-output strong');await visible(p,'.flow-replay');assert.equal(await p.locator('#search-grid > [data-agent]').count(),total);assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'Library overflow '+url+' at '+w);
    assert.ok(await p.locator('.collection-flow,.mini-card:visible').evaluateAll(nodes=>nodes.every(n=>{const r=n.getBoundingClientRect();return r.left>=-1&&r.right<=innerWidth+1;})));
    if(w===390){const motion=await p.locator('.flow-track>span').evaluate(node=>{const a=node.getAnimations()[0];if(!a)return false;a.pause();a.currentTime=100;const x=getComputedStyle(node).transform;a.currentTime=2400;const y=getComputedStyle(node).transform;a.finish();return x!==y;});assert.ok(motion,'Progress bar must visibly advance');await p.locator('.flow-replay').click();assert.ok(await p.locator('.flow-track>span').evaluate(node=>node.getAnimations().some(a=>a.playState==='running'&&a.currentTime<1000)),'Replay failed');}
    await p.locator('#search').fill(query);assert.match(await p.locator('#search-grid > [data-agent]:visible').first().textContent(),match);
    await p.locator('#search').fill('');await p.locator('#show-more').click();assert.equal(await p.locator('#search-grid > [data-agent]:visible').count(),total);
    await p.emulateMedia({reducedMotion:'reduce'});assert.ok(await p.locator('.flow-node,.flow-output').evaluateAll(nodes=>nodes.every(n=>getComputedStyle(n).animationName==='none')));await p.emulateMedia({reducedMotion:'no-preference'});
   }
   assert.deepEqual(errors,[]);
  }finally{await c.close();}}
 });
 await run('Compact collection examples remain readable and do not dominate the page',async()=>{
  for(const w of [320,390,430,701,768,1280]){const {c,p,errors}=await ctx(w);try{
   for(const url of ['/open-source','/tools','/agent-packs','/agent-teams','/agent-teams/research-team','/agent-teams/software-team','/agent-teams/customer-support-team']){
    await go(p,url);await visible(p,'.collection-flow');await p.emulateMedia({reducedMotion:'reduce'});
    const g=await p.locator('.collection-flow').evaluate(flow=>{
     const box=flow.getBoundingClientRect(),nodes=[...flow.querySelectorAll('.flow-node')],rows=nodes.map(n=>Math.round(n.getBoundingClientRect().top));
     const text=[...flow.querySelectorAll('.flow-label,.flow-example,.flow-input strong,.flow-output strong')];
     return {height:box.height,width:box.width,rowCount:new Set(rows).size,clipped:text.some(n=>n.scrollWidth>n.clientWidth+1||n.scrollHeight>n.clientHeight+1),font:Math.min(...text.map(n=>parseFloat(getComputedStyle(n).fontSize)))};
    });
    assert.ok(g.height<=205,'Example too tall '+url+' at '+w+': '+JSON.stringify(g));assert.ok(g.width<= Math.min(w,435)+1,'Example too wide '+url+' at '+w);assert.equal(g.rowCount,1,'Steps wrap '+url+' at '+w);assert.equal(g.clipped,false,'Example text clipped '+url+' at '+w);assert.ok(g.font>=11,'Unreadable example text '+url+' at '+w);assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
   }
   assert.deepEqual(errors,[]);
  }finally{await c.close();}}
 });
 await run('Collection heroes, finite motion, responsive cards and prompt downloads',async()=>{
  for(const w of [320,390,768,1280]){const {c,p,errors}=await ctx(w);try{
   await go(p,'/agent-teams');await visible(p,'.collection-flow');assert.equal(await p.locator('.team-collection-card').count(),3);
   assert.equal(await p.locator('.flow-node').count(),4);assert.ok(await p.locator('.flow-node').evaluateAll(nodes=>nodes.every(n=>getComputedStyle(n).animationIterationCount==='1'&&parseFloat(getComputedStyle(n).animationDuration)<1)));
   assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'Team page overflow '+w);
   assert.ok(await p.locator('.collection-card').evaluateAll(nodes=>nodes.every(n=>{const r=n.getBoundingClientRect();return r.left>=-1&&r.right<=innerWidth+1&&n.scrollWidth<=n.clientWidth+1;})),'Team cards clipped '+w);
   await p.locator('.team-collection-card').first().click();await visible(p,'.team-role');assert.equal(await p.locator('.team-role').count(),4);assert.equal(await p.locator('.flow-node').count(),4);assert.equal(await p.locator('.ready-edit').getAttribute('open'),null);
   assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'Team detail overflow '+w);
   await p.locator('.market-nav').getByRole('link',{name:'Prompts',exact:true}).click();await visible(p,'.collection-flow');assert.equal(await p.locator('.pack-collection-card').count(),4);assert.equal(await p.locator('.flow-node').count(),3);assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'Prompt page overflow '+w);
   assert.equal(await p.locator('.pack-contents[open]').count(),0);
   const pack=p.locator('.pack-collection-card').first();await pack.locator('summary').click();assert.equal(await pack.locator('.intent-row:visible').count(),6);
   if(w===390){const waiting=p.waitForEvent('download');await pack.locator('.pack-download').click();const d=await waiting;assert.equal(d.suggestedFilename(),'aibin-everyday-agent-pack.md');assert.match(await fs.readFile(await d.path(),'utf8'),/AIBin — Everyday planning/);}
   await p.emulateMedia({reducedMotion:'reduce'});assert.ok(await p.locator('.flow-node,.flow-output').evaluateAll(nodes=>nodes.every(n=>getComputedStyle(n).animationName==='none')));assert.deepEqual(errors,[]);
  }finally{await c.close();}}
 });
 await run('Agent team navigation, four specialists, customization and downloads',async()=>{
  const {c,p,errors}=await ctx();try{
   await go(p,'/');await p.locator('.home-help a[href="/agent-teams"]').click();await visible(p,'h1');assert.equal(new URL(p.url()).pathname,'/agent-teams');assert.equal(await p.locator('.intent-list .intent-row').count(),3);
   for(const slug of ['research-team','software-team','customer-support-team']){
    await go(p,'/agent-teams/'+slug);assert.equal(await p.locator('.team-role').count(),4);const detail=p.locator('.ready-edit');assert.equal(await detail.getAttribute('open'),null);
    const initial=await p.locator('.ready-prompt').inputValue();await detail.locator('summary').click();await detail.locator('[data-custom-field]').first().fill('Fixture task');
    assert.match(await p.locator('.ready-prompt').inputValue(),/Fixture task/);assert.equal(await p.locator('.ready-use').getAttribute('data-launch-mode'),'copy');
    await detail.locator('.ready-copy').click();await p.waitForFunction(()=>document.querySelector('.ready-status').textContent.includes('Copied.'));assert.equal(await p.evaluate(()=>navigator.clipboard.readText()),await p.locator('.ready-prompt').inputValue());
    await detail.locator('.ready-reset').click();assert.equal(await p.locator('.ready-prompt').inputValue(),initial);
    const waiting=p.waitForEvent('download');await p.locator('.team-runner a[download]').click();const d=await waiting;assert.equal(d.suggestedFilename(),slug+'.zip');const b=await fs.readFile(await d.path());assert.equal(b.subarray(0,2).toString(),'PK');
   }
   assert.deepEqual(errors,[]);
  }finally{await c.close();}
 });
 await run('Recurring request and explicit one-time override',async()=>{
  const {c,p,errors}=await ctx();try{
   await go(p,'/open-source#create-agent');await create(p,'Check my flight prices every Tuesday');assert.ok((await p.locator('.vibe-mode').textContent()).includes('Weekly'));assert.match(await p.locator('.vibe-prompt').inputValue(),/only if this chat supports scheduling/);assert.match(await p.locator('.vibe-limits').textContent(),/Not active/);
   await p.locator('.vibe-options summary').click();await p.locator('.vibe-form select[name=frequency]').selectOption('once');await p.locator('.vibe-form select[name=provider]').selectOption('claude');await p.locator('.vibe-form button[type=submit]').click();await visible(p,'.vibe-result');assert.match(await p.locator('.vibe-mode').textContent(),/One-time assistant.*Claude/);assert.match(await p.locator('.vibe-prompt').inputValue(),/Do not schedule it/);
   await go(p,'/automations/flight-price-watcher');await visible(p,'.ready-use');assert.match(await p.locator('.ready-hint').textContent(),/Confirm the scheduled task/);assert.deepEqual(errors,[]);
  }finally{await c.close();}
 });
 await run('Worked examples, capability disclosure and one share action',async()=>{
  const {c,p,errors}=await ctx();try{
   await go(p,'/agents/professional-headshot-maker');await visible(p,'.worked-example');assert.match(await p.locator('.worked-example').textContent(),/Editorial sample, not a live response/);
   await visible(p,'.qa-line summary');await p.locator('.qa-line summary').click();assert.match(await p.locator('.qa-line').textContent(),/not independently certified/);
   assert.equal(await p.getByRole('button',{name:'Share ↗',exact:true}).count(),1);await p.getByRole('button',{name:'Share ↗',exact:true}).click();await visible(p,'.share-dialog');const dimensions=await p.locator('.share-dialog img').evaluate(img=>({w:img.naturalWidth,h:img.naturalHeight}));assert.deepEqual(dimensions,{w:1080,h:1080});
   await p.getByRole('button',{name:'Copy link',exact:true}).click();await p.waitForFunction(()=>document.querySelector('.share-dialog [role=status]').textContent.includes('copied'));assert.equal(await p.evaluate(()=>navigator.clipboard.readText()),'https://www.aibin.me/agents/professional-headshot-maker?utm_source=agent_share');
   const download=p.waitForEvent('download');await p.getByRole('button',{name:'Download PNG'}).click();const d=await download;assert.equal(d.suggestedFilename(),'aibin-agent-card.png');const b=await fs.readFile(await d.path());assert.equal(b.readUInt32BE(16),1080);assert.equal(b.readUInt32BE(20),1080);
   await p.getByRole('button',{name:'Close ×'}).click();await p.locator('.share-dialog').waitFor({state:'detached'});
   await go(p,'/make-agent');await create(p,'Find vegetarian recipes every week');p.once('dialog',d=>d.accept());await p.locator('.vibe-share').click();await visible(p,'.share-dialog');assert.equal(await p.locator('.share-dialog img').getAttribute('alt'),'AIBin share card for My AI agent');const link=await p.locator('.share-direct-link').getAttribute('href');assert.ok(link.startsWith('https://www.aibin.me/shared-agent?utm_source=agent_share#'));const item=JSON.parse(decodeURIComponent(new URL(link).hash.slice(1)));assert.ok(item.prompt.includes('Find vegetarian recipes every week'));await p.getByRole('button',{name:'Close ×'}).click();await p.locator('.share-dialog').waitFor({state:'detached'});
   await go(p,'/my-agents');await visible(p,'#recent-list .starter-row');assert.match(await p.locator('#recent-list').textContent(),/Professional Headshot/);await p.locator('#clear-recent').click();assert.equal(await p.locator('#recent-panel').isVisible(),false);assert.deepEqual(errors,[]);
  }finally{await c.close();}
 });
 await run('Mobile install guidance and public-only offline cache',async()=>{
  const c=await browser.newContext({viewport:{width:390,height:844}});const p=await c.newPage();p.setDefaultTimeout(10000);try{
   await go(p,'/');await p.evaluate(()=>navigator.serviceWorker.ready);await p.waitForFunction(()=>!!navigator.serviceWorker.controller);
   await go(p,'/my-agents');await p.locator('#install-aibin').click();await visible(p,'#install-help');
   await c.setOffline(true);await p.goto(base+'/make-agent');await create(p,'Help me write a one-time thank-you message');assert.match(await p.locator('.vibe-prompt').inputValue(),/thank-you message/);
   const paths=await p.evaluate(async()=>{const names=await caches.keys();const keys=await (await caches.open(names.find(x=>x.startsWith('aibin-public-')))).keys();return keys.map(x=>new URL(x.url).pathname);});
   assert.ok(paths.includes('/make-agent'));assert.ok(!paths.some(x=>x.startsWith('/api/')||x==='/community'||x==='/shared-agent'));await c.setOffline(false);
  }finally{await c.close();}
 });
 await run('Real creator empty state and approved fixture collection, count and share',async()=>{
  const {c,p,errors}=await ctx();try{
   await go(p,'/creators');await p.waitForFunction(()=>document.querySelector('#creator-status').textContent.includes('No approved community creators'));
   community=[{id:'91',creator:'sample-maker',name:'Sample workflow',description:'Reviewed fixture only.',category:'Travel',kind:'instructions',instructions:'Write an itinerary using public sources.',provider:'chatgpt',usage_count:3},{id:'92',creator:'SAMPLE-MAKER',name:'Second fixture',description:'Reviewed fixture only.',category:'Travel',kind:'instructions',instructions:'Check route options.',provider:'chatgpt',usage_count:2}];
   await go(p,'/creators#sample-maker');await p.reload();await visible(p,'.creator-card');assert.equal(await p.locator('.creator-card').count(),1);assert.match(await p.locator('.creator-card').textContent(),/5 recorded chat\/agent opens/);
   await p.getByRole('button',{name:'Share collection ↗',exact:true}).click();await visible(p,'.share-dialog');assert.match(await p.locator('.share-direct-link').textContent(),/creators\?utm_source=agent_share#sample-maker/);await p.getByRole('button',{name:'Close ×'}).click();
   await go(p,'/community#agent-91');await visible(p,'#agent-91');assert.match(await p.locator('#agent-91').textContent(),/3 recorded opens/);assert.equal(await p.locator('#agent-91 .agent-creator a').getAttribute('href'),'/creators#sample-maker');assert.deepEqual(errors,[]);
  }finally{community=[];await c.close();}
 });
}finally{await browser.close();await new Promise(resolve=>server.close(resolve));}
if(failures.length){console.error('Failed browser scenarios:',failures.join(', '));process.exitCode=1;}else console.log('PASS all eleven browser scenario groups; all APIs mocked, no production records written.');
