import test from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';import {scheduleRequest,SCHEDULERS,personalPrompt} from '../assets/schedule-engine.mjs';import {normalizeCommunity,normalizeEngagement} from '../lib/growth.mjs';
const a=JSON.parse(fs.readFileSync('automations/catalog.json','utf8')),old=JSON.parse(fs.readFileSync('catalog.json','utf8')),p=JSON.parse(fs.readFileSync('prompt-agents/catalog.json','utf8')),tools=JSON.parse(fs.readFileSync('everyday/catalog.json','utf8'));
test('25 new unique templates and 244 helpers',()=>{assert.equal(a.length,25);assert.equal(new Set([...a,...old,...p,...tools].map(x=>x.slug)).size,244);for(const x of a){assert.equal(x.questions.length,3);const req=scheduleRequest(x,{frequency:x.frequency,window:x.window,weekday:'Monday',monthday:1,timezone:'America/New_York',q0:'Example 1',q1:'Example 2',q2:'Example 3'});assert.ok(req.includes(x.task));assert.ok(req.includes('America/New_York'));assert.ok(req.includes('If scheduling is unavailable'));assert.ok(req.includes('do not make purchases'));}});
test('invalid schedules and personalized inputs',()=>{const v={frequency:'Weekly',window:'morning',weekday:'Monday',monthday:1,timezone:'UTC',q0:'A',q1:'B',q2:'C'};assert.throws(()=>scheduleRequest(a[0],{...v,timezone:'fake-zone'}));assert.throws(()=>scheduleRequest(a[0],{...v,q2:''}));assert.throws(()=>scheduleRequest(a[0],{...v,frequency:'Monthly',monthday:31}));assert.ok(personalPrompt('Find a gift','Under $40').includes('Under $40'));assert.throws(()=>personalPrompt('hi',''));});
test('pages and discoverability',()=>{const h=fs.readFileSync('dist/index.html','utf8');assert.ok(h.includes('Don’t just chat with AI'));assert.ok(h.includes('Show all 249 helpers'));for(const x of a){assert.ok(h.includes('href="/automations/'+x.slug+'"'));const s=fs.readFileSync('dist/automations/'+x.slug+'.html','utf8');assert.ok(s.includes('Download agent'));assert.ok(s.includes('Confirm the scheduled task'));assert.ok(s.includes('Customize (optional)'));assert.ok(!s.includes('id="schedule-form"'));assert.ok(fs.existsSync('dist/downloads/'+x.slug+'-agent.txt'));}for(const slug of ['automations','my-agents','shared-agent','community'])assert.ok(fs.existsSync('dist/'+slug+'.html'));assert.equal(JSON.parse(fs.readFileSync('dist/automations.json','utf8')).count,25);assert.ok(fs.readFileSync('dist/my-agents.html','utf8').includes('noindex,follow'));assert.ok(fs.readFileSync('dist/llms.txt','utf8').includes('/automations.json'));assert.ok(Object.values(SCHEDULERS).every(x=>x.help.startsWith('https://')));});
test('community and analytics validation',()=>{const b={name:'Travel helper',creator:'Weekend planner',task:'Help plan a simple trip with a budget.',provider:'chatgpt',consent:true};assert.equal(normalizeCommunity(b).name,b.name);assert.throws(()=>normalizeCommunity({...b,consent:false}));assert.throws(()=>normalizeCommunity({...b,task:'Please use my email me@example.com'}));assert.throws(()=>normalizeCommunity({...b,provider:'unknown'}));assert.deepEqual(normalizeEngagement({type:'copy',slug:'flight-price-watcher',prompt:'discarded'}),{type:'copy',slug:'flight-price-watcher'});assert.throws(()=>normalizeEngagement({type:'copy',slug:'some private text'}));});

import {jobGuidePath,jobScoutSlug,jobGuideHandoffSlug,jobGuideHandoff} from '../assets/job-guide-attribution.mjs';
test('attribute one Scout handoff from the same-site job guide only, without copying referrer data',()=>{
 const origin='https://www.aibin.me',referrer=origin+jobGuidePath+'?discard=private';
 let time=0;
 const params={slug:jobScoutSlug,referrer,origin,now:()=>time};
 const record=jobGuideHandoff(params);
 assert.equal(record(),true);assert.equal(record(),false);
 assert.equal(jobGuideHandoff({...params,referrer:'https://other.example'+jobGuidePath})(),false);
 assert.equal(jobGuideHandoff({...params,referrer:''})(),false);
 assert.equal(jobGuideHandoff({...params,slug:'other'})(),false);
 const expired=jobGuideHandoff(params);time+=30*60*1000;assert.equal(expired(),false);
 assert.throws(()=>normalizeEngagement({type:'copy',slug:jobGuideHandoffSlug}));
 assert.deepEqual(normalizeEngagement({type:'open_chat',slug:jobGuideHandoffSlug,referrer,prompt:'discard'}),{type:'open_chat',slug:jobGuideHandoffSlug});
});

import {aiProviderFor} from '../assets/provider-usage.mjs';
import {createProviderUsageHandler} from '../api/provider-usage.js';
test('provider usage detects real chat links, not help pages or lookalikes',()=>{
 for(const [href,p] of [['https://chatgpt.com/?q=test','chatgpt'],['https://chatgpt.com/g/example','chatgpt'],['https://claude.ai/new','claude'],['https://gemini.google.com/app','gemini']])assert.equal(aiProviderFor(href),p);
 for(const href of ['https://help.openai.com/','https://chatgpt.com/features','https://claude.ai.example.com/new','http://gemini.google.com/app','https://name:pw@claude.ai/new','https://github.com/foo'])assert.equal(aiProviderFor(href),null);
});
test('provider counts accept only a supported provider on production with opt-out respected',async()=>{
 const writes=[];
 const sql=async(strings,...params)=>writes.push({statement:strings.join('?'),params});
 const h=createProviderUsageHandler({getDatabase:async()=>sql,limit:async()=>true,env:{VERCEL_ENV:'production'}});
 const invoke=async(body,extras={},host='www.aibin.me')=>{
  const req={method:'POST',headers:{'content-type':'application/json',origin:'https://'+host,host,'user-agent':'Mozilla/5.0',...extras},body};
  const res={statusCode:null,setHeader(){},status(n){this.statusCode=n;return this;},json(){return this.statusCode;}};
  return h(req,res);
 };
 assert.equal(await invoke({provider:'claude'}),201);
 assert.deepEqual(writes[0].params,['claude']);
 assert.match(writes[0].statement,/ON CONFLICT \(day,provider\).*opens\+1/);
 assert.equal(await invoke({provider:'gemini'},{dnt:'1'}),200);
 assert.equal(await invoke({provider:'gemini'},{'sec-gpc':'1'}),200);
 assert.equal(await invoke({provider:'gemini'},{'user-agent':'HeadlessChrome'}),200);
 assert.equal(await invoke({provider:'gemini'}, {},'example.com'),200);
 assert.equal(await invoke({provider:'x'}),400);
 assert.equal(await invoke({provider:'claude',prompt:'secret'}),400);
 assert.equal(writes.length,1);
});

import {recurringExamples,taskWorkflows,workflowContent} from '../scripts/task-workflows.mjs';
test('all recurring tasks include unique illustrative requests and provider limits',()=>{
 assert.deepEqual(Object.keys(recurringExamples).sort(),a.map(x=>x.slug).sort());
 assert.equal(new Set(Object.values(recurringExamples)).size,25);
 for(const x of a){
  const html=fs.readFileSync('dist/automations/'+x.slug+'.html','utf8');
  assert.ok(html.includes('data-task-workflow'));
  assert.ok(html.includes('Example request for your AI chat'));
  assert.ok(html.includes('Confirm the schedule, access and notification preferences'));
  assert.ok(recurringExamples[x.slug].length>80);
 }
});
test('task workflows link existing public routes without changing indexing behavior',()=>{
 const sitemap=fs.readFileSync('dist/sitemap.xml','utf8');
 const indexed=sitemap.includes('<loc>');
 const origin=process.env.VERCEL_ENV==='production'?'https://www.aibin.me':process.env.SITE_URL?new URL(process.env.SITE_URL).origin:'';
 const routes=new Set([...Object.keys(taskWorkflows),...a.map(x=>'/automations/'+x.slug)]);
 for(const route of routes){
  const html=fs.readFileSync('dist'+route+'.html','utf8');
  const section=html.match(/<section class="related-section" data-task-workflow>[\s\S]*?<\/section>/);
  assert.ok(section,route);
  for(const [path] of taskWorkflows[route]?.links||[]){
   assert.ok(fs.existsSync('dist'+path+'.html'),path);
   assert.ok(section[0].includes('href="'+path+'"'),route+' -> '+path);
  }
  if(origin)assert.ok(html.includes('rel="canonical" href="'+origin+route+'"'));
  assert.ok(html.includes('content="'+(indexed?'index,follow':'noindex,follow')+'"'),route);
  if(indexed)assert.ok(sitemap.includes(route+'</loc>'),route);
 }
 for(const route of ['/my-agents','/shared-agent']){
  const html=fs.readFileSync('dist'+route+'.html','utf8');
  assert.ok(html.includes('noindex,follow'));
  assert.ok(!sitemap.includes(route+'</loc>'));
 }
 assert.equal(workflowContent('/my-agents',String),'');
});

test('crawlable gaming and disruption links exist on public directory pages',()=>{for(const route of ['index','ai-agent-directory','open-source']){const html=fs.readFileSync('dist/'+route+'.html','utf8');for(const path of ['/categories/gaming','/agents/flight-disruption-help']){assert.ok(html.includes('href="'+path+'"'),route);assert.ok(fs.existsSync('dist'+path+'.html'),path);}}});


test('business briefing and evidence-first research examples remain crawlable',()=>{
 for(const [route,marker] of [["/how-to/summarize-news","Build a daily AI briefing for your business"],["/agents/small-business-plan","Test a one-page small business plan before spending money"],["/categories/research","Choose the right AI research workflow"],["/automations/daily-news-brief","Keep a business news brief useful from one day to the next"]]){
  const html=fs.readFileSync('dist'+route+'.html','utf8');
  assert.ok(html.includes(marker),route);
  assert.ok(html.includes('data-task-workflow'),route);
 }
 assert.match(taskWorkflows['/agents/small-business-plan'].copy,/50 drinks/);
 assert.match(taskWorkflows['/how-to/summarize-news'].copy,/scheduled tasks and current sources/);
});


test('laptop comparison and privacy-conscious inbox examples remain crawlable',()=>{
 for(const [route,marker] of [["/agents/laptop-buying-advisor","Compare laptops by workload and total cost"],["/agents/email-organization","Try a privacy-conscious inbox triage routine"]]){
  const html=fs.readFileSync('dist'+route+'.html','utf8');
  assert.ok(html.includes(marker),route);
  assert.ok(html.includes('data-task-workflow'),route);
 }
 assert.match(taskWorkflows['/agents/laptop-buying-advisor'].copy,/independently tested battery life/);
 assert.match(taskWorkflows['/agents/email-organization'].copy,/does not access, label, delete or send email/);
});

test('interview and SQL examples remain crawlable and evidence based',()=>{
 for(const [route,marker] of [["/agents/interview-practice","Practice a behavioral interview using your real experience"],["/agents/sql-query-assistant","Check an AI-generated SQL query against a tiny test dataset"]]){
  const html=fs.readFileSync('dist'+route+'.html','utf8');
  assert.ok(html.includes(marker),route);
  assert.ok(html.includes('data-task-workflow'),route);
 }
 assert.match(taskWorkflows['/agents/interview-practice'].copy,/instead of inventing a metric/);
 assert.match(taskWorkflows['/agents/sql-query-assistant'].copy,/East 50 and West 10/);
 assert.match(taskWorkflows['/agents/sql-query-assistant'].copy,/duplicate matches can inflate revenue/);
 assert.match(taskWorkflows['/agents/sql-query-assistant'].copy,/not a database connection or SQL execution/);
});


test('ChatGPT template directory includes a concrete reusable task and truthful limits',()=>{
 const route='/ai-agents-for-chatgpt';
 const html=fs.readFileSync('dist'+route+'.html','utf8');
 assert.ok(html.includes("Try a reusable ChatGPT agent template with a real task"));
 assert.match(taskWorkflows[route].copy,/three posts per week/);
 assert.match(taskWorkflows[route].copy,/change the product and dates/);
 assert.match(taskWorkflows[route].copy,/does not install a custom GPT, publish posts or create a scheduled task by itself/);
 assert.match(taskWorkflows[route].copy,/Project settings/);
});


test('AI search gap examples distinguish observed citations from measured visits',()=>{
 const route='/agents/seo-content-gap';
 const html=fs.readFileSync('dist'+route+'.html','utf8');
 assert.ok(html.includes('a mention without a link is not a citation'));
 assert.match(taskWorkflows[route].copy,/date, engine, exact question, mentioned brands and cited page URLs separately/);
 assert.match(taskWorkflows[route].copy,/fictional answer/);
 assert.match(taskWorkflows[route].copy,/mark it unverified/);
 assert.match(taskWorkflows[route].copy,/Search Console clicks and AI referral visits/);
});


test('fare alert and grocery search snippets accurately describe the working features',()=>{
 const fare=fs.readFileSync('dist/automations/flight-price-watcher.html','utf8');
 const grocery=fs.readFileSync('dist/tools/grocery-list.html','utf8');
 assert.ok(fare.includes('<title>AI Flight Price Tracker — Free Fare Alert Template | AIBin</title>'));
 assert.ok(grocery.includes('<title>Grocery List Maker — Free Shopping Checklist | AIBin</title>'));
 assert.ok(fare.includes('confirm scheduling, otherwise check manually'));
 assert.match(taskWorkflows['/automations/flight-price-watcher'].copy,/total \$440; two tickets at \$205 each with bags included total \$410/);
 assert.ok(grocery.includes('remove exact duplicates'));
});

test('illustration workflow explains reusable visual constraints and provider limits',()=>{
 const route='/agents/illustration-prompt';
 const html=fs.readFileSync('dist'+route+'.html','utf8');
 assert.ok(html.includes('Create a consistent illustrated character across three scenes'));
 assert.ok(html.includes('data-task-workflow'));
 assert.match(taskWorkflows[route].copy,/change only the action and setting/);
 assert.match(taskWorkflows[route].copy,/Consistency is not guaranteed/);
 assert.match(taskWorkflows[route].copy,/not the rendered images/);
 for(const [path,label] of taskWorkflows[route].links){
  assert.ok(fs.existsSync('dist'+path+'.html'),path);
  assert.ok(html.includes('href="'+path+'"'),label);
 }
});

test('spreadsheet analysis workflow distinguishes duplicate records from missing amounts',()=>{
 const route='/agents/spreadsheet-insight-analyst';
 const html=fs.readFileSync('dist'+route+'.html','utf8');
 assert.ok(html.includes('Check a spreadsheet total before trusting an AI summary'));
 assert.match(taskWorkflows[route].copy,/raw sum of known amounts is 330/);
 assert.match(taskWorkflows[route].copy,/deduplicated known total is 250 \(East 120, West 130\)/);
 assert.match(taskWorkflows[route].copy,/A103 is unknown, not zero/);
 assert.match(taskWorkflows[route].copy,/verify the duplicate against the source before removing it/);
 assert.match(taskWorkflows[route].copy,/not a connection to your spreadsheet or an automatic edit/);
 for(const [path] of taskWorkflows[route].links){
  assert.ok(fs.existsSync('dist'+path+'.html'),path);
  assert.ok(html.includes('href="'+path+'"'),path);
 }
});

test('coupon workflow compares checkout totals and distinguishes unverified codes',()=>{
 const route='/agents/coupon-deal-research';
 const html=fs.readFileSync('dist'+route+'.html','utf8');
 assert.ok(html.includes('Compare a coupon against the actual checkout total'));
 assert.ok(html.includes('data-task-workflow'));
 assert.equal(80*(1-0.2)+12+5,75+6);
 assert.equal(80+12+5,97);
 assert.ok(taskWorkflows[route].copy.includes('the total is $81'));
 assert.ok(taskWorkflows[route].copy.includes('its total is $97'));
 assert.match(taskWorkflows[route].copy,/advertised, accepted at checkout, or unverified/);
 assert.match(taskWorkflows[route].copy,/not automatic coupon testing or purchasing/);
 for(const [path] of taskWorkflows[route].links){
  assert.ok(fs.existsSync('dist'+path+'.html'),path);
  assert.ok(html.includes('href="'+path+'"'),path);
 }
});

test('meeting action workflow preserves evidence, corrections and unresolved ownership',()=>{
 const route='/agents/meeting-action-extractor';
 const html=fs.readFileSync('dist'+route+'.html','utf8');
 assert.ok(html.includes('Turn meeting notes into a verified action register'));
 assert.ok(html.includes('data-task-workflow'));
 const copy=taskWorkflows[route].copy;
 assert.match(copy,/Thursday \(09:11 supersedes 09:04\)/);
 assert.match(copy,/Friday launch is a proposal, not a decision/);
 assert.match(copy,/owner and due date not specified/);
 assert.match(copy,/does not record meetings, access your calendar or assign tasks automatically/);
 for(const [path] of taskWorkflows[route].links){
  assert.ok(fs.existsSync('dist'+path+'.html'),path);
  assert.ok(html.includes('href="'+path+'"'),path);
 }
});

test('grocery deal workflow distinguishes unit price, basket cost and unverified offers',()=>{
 const route='/agents/grocery-deal-advisor';
 const html=fs.readFileSync('dist'+route+'.html','utf8');
 assert.ok(html.includes('Compare grocery deals by unit price and what you will actually use'));
 assert.ok(html.includes('data-task-workflow'));
 const copy=taskWorkflows[route].copy;
 assert.equal(Math.round(3.60/18*100),20);
 assert.equal(Math.round(5.76/32*100),18);
 assert.equal(Math.round((5.76-1)/32*1000)/10,14.9);
 assert.equal(Math.round(2*3.60*100),720);
 assert.ok(copy.includes('two small bags cost $7.20'));
 assert.ok(copy.includes('about 14.9 cents per ounce'));
 assert.match(copy,/Mark missing or unconfirmed offers/);
 assert.match(copy,/not a live grocery price feed or checkout service/);
 for(const [path] of taskWorkflows[route].links){
  assert.ok(fs.existsSync('dist'+path+'.html'),path);
  assert.ok(html.includes('href="'+path+'"'),path);
 }
});

test('privacy guide demonstrates data minimization and distinguishes local copy from shared links',()=>{
 const route='/blog/ai-agent-privacy-checklist';
 const html=fs.readFileSync('dist'+route+'.html','utf8');
 assert.ok(html.includes('Before sending a prompt: replace identifying details with fictional inputs'));
 assert.ok(html.includes('data-task-workflow'));
 const copy=taskWorkflows[route].copy;
 assert.match(copy,/Removing names alone does not guarantee anonymity/);
 assert.match(copy,/turning off model training is not the same as deleting a chat/);
 assert.match(copy,/shared draft link can contain the full instructions/);
 assert.match(copy,/organization-approved workspace/);
 for(const [path] of taskWorkflows[route].links){
  assert.ok(fs.existsSync('dist'+path+'.html'),path);
  assert.ok(html.includes('href="'+path+'"'),path);
 }
});

test('single versus team guide includes a checkable benchmark and distinguishes actual calls',()=>{
 const route='/blog/single-agent-vs-multi-agent';
 const html=fs.readFileSync('dist'+route+'.html','utf8');
 const workflow=taskWorkflows[route];
 assert.ok(html.includes(workflow.heading));
 assert.ok(html.includes('data-task-workflow'));
 assert.equal(120-95,25);
 assert.ok(workflow.copy.includes('below $25 (equal at $25)'));
 assert.match(workflow.copy,/missing fee as an unresolved question/);
 assert.match(workflow.copy,/not a measured performance comparison/);
 assert.match(workflow.copy,/roles within one conversation/);
 assert.match(workflow.copy,/four separate sequential model calls/);
 for(const [path] of workflow.links){
  assert.ok(fs.existsSync('dist'+path+'.html'),path);
  assert.ok(html.includes('href="'+path+'"'),path);
 }
});


test('beginner guide connects a checkable first task to browser tools and chat handoffs',()=>{
 const route='/start';
 const html=fs.readFileSync('dist'+route+'.html','utf8');
 const workflow=taskWorkflows[route];
 assert.ok(html.includes(workflow.heading));
 assert.ok(html.includes('data-task-workflow'));
 assert.equal(80*(1-25/100),60);
 assert.match(workflow.copy,/expected result is \$60 before tax/);
 assert.match(workflow.copy,/copy its instructions if the AI chat opens empty/);
 assert.match(workflow.copy,/rather than promising it/);
 assert.match(workflow.copy,/does not itself schedule background runs or send email/);
 for(const [path] of workflow.links){
  assert.ok(fs.existsSync('dist'+path+'.html'),path);
  assert.ok(html.includes('href="'+path+'"'),path);
 }
});

test('scam message workflow requires independent verification and redaction',()=>{
 const route='/agents/scam-message-check';
 const html=fs.readFileSync('dist'+route+'.html','utf8');
 const workflow=taskWorkflows[route];
 assert.ok(html.includes(workflow.heading));
 assert.ok(html.includes('data-task-workflow'));
 assert.match(workflow.copy,/do not open its link, reply or pay/);
 assert.match(workflow.copy,/not a definitive safe-or-unsafe verdict/);
 assert.match(workflow.copy,/tracking number from your original order, never the suspicious text/);
 assert.match(workflow.copy,/does not scan links, authenticate senders or certify a message as safe/);
 for(const [path] of workflow.links){
  assert.ok(fs.existsSync('dist'+path+'.html'),path);
  assert.ok(html.includes('href="'+path+'"'),path);
 }
});


test('delayed baggage workflow separates fee refunds from documented expenses',()=>{
 const route='/agents/delayed-baggage-claim-checklist';
 const html=fs.readFileSync('dist'+route+'.html','utf8');
 const section=html.match(/<section class="related-section" data-task-workflow>[\s\S]*?<\/section>/);
 assert.ok(section);
 assert.ok(section[0].includes('What can I claim when my checked bag is delayed?'));
 const copy=taskWorkflows[route].copy;
 assert.equal((24-14)+6,16);
 assert.equal(45-10,35);
 for(const marker of ['more than 12 hours','more than 15 hours','more than 30 hours','16 hours','$35 paid bag fee','$35 in documented expenses','not a guaranteed $70 payout','https://www.transportation.gov/lost-delayed-or-damaged-baggage','cannot track luggage, file a claim or guarantee reimbursement']){
  assert.ok(copy.includes(marker),marker);
  assert.ok(section[0].includes(marker),marker);
 }
 assert.ok(html.includes('Download agent'));
 assert.ok(html.includes('Use in ChatGPT'));
 const sitemap=fs.readFileSync('dist/sitemap.xml','utf8');
 if(sitemap.includes('<loc>'))assert.ok(sitemap.includes(route+'</loc>'));
});
