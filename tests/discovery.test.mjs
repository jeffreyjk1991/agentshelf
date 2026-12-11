import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {classifyReferral,landingKind} from '../assets/referral-source.mjs';
import {normalizeEngagement} from '../lib/growth.mjs';
import {searchRobots} from '../scripts/discovery.mjs';
const read=p=>fs.readFileSync('dist/'+p,'utf8'),home=read('index.html'),map=read('sitemap.xml'),indexed=home.includes('content="index,follow"');
const directory=JSON.parse(read('agent-directory.json'));
test('complete public reference covers 235 canonical existing agent pages',()=>{
 assert.equal(directory.count,235);assert.equal(new Set(directory.entries.map(a=>a.path)).size,235);
 const full=read('llms-full.txt'),hub=read('ai-agent-directory.html');
 for(const e of directory.entries){
  const h=read(e.path.slice(1)+'.html');assert.ok(h.includes('class="quiet-details discovery-answer"'),e.path);
  assert.ok(h.includes('Example input:')&&h.includes('Limitations:'));
  assert.ok(hub.includes('href="'+e.path+'"'));assert.ok(full.includes(e.url));assert.ok(e.workflow&&e.limit);
  if(indexed){assert.ok(map.includes(e.url+'</loc>'));assert.ok(h.includes('rel="canonical" href="'+e.url+'"'));}
 }
});
test('provider and builder discovery pages contain real links and useful instructions',()=>{
 const paths=['ai-agent-directory','ai-agents-for-chatgpt','ai-agents-for-claude','ai-agents-for-gemini'];
 for(const p of paths){const html=read(p+'.html');assert.ok(read('llms.txt').includes('/'+p));if(indexed){assert.ok(html.includes('"@type":"ItemList"'));assert.ok(map.includes('/'+p+'</loc>'));}if(p!=='ai-agent-directory'){assert.ok(html.includes('Official '));assert.ok(html.includes('href="/make-agent"'));assert.ok(html.includes('external chat may have account restrictions'));}}
 assert.ok(read('make-agent.html').includes('Free AI Agent Builder'));
 assert.ok(read('make-agent.html').includes('not an autonomous hosted agent builder'));
 assert.ok(home.includes('href="/ai-agent-directory"'));
 assert.equal((home.match(/ data-agent /g)||[]).length,235);
 assert.ok(!home.includes('class="recurring-strip"'));assert.ok(!home.includes('class="intent-shortcuts"'));
});
test('explicit crawler access on production only',()=>{
 const robots=read('robots.txt');if(indexed){for(const bot of ['OAI-SearchBot','ChatGPT-User','Googlebot','bingbot'])assert.ok(robots.includes('User-agent: '+bot+'\nAllow: /\nDisallow: /api/'));}else assert.equal(robots,'User-agent: *\nDisallow: /\n');
 assert.equal(searchRobots('https://www.aibin.me',false),'User-agent: *\nDisallow: /\n');
 assert.equal(new Set([...map.matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>m[1])).size,[...map.matchAll(/<loc>(.*?)<\/loc>/g)].length);
});
test('fixed AI referral categories, never arbitrary URL or personal inputs',()=>{
 const origin='https://www.aibin.me';
 assert.equal(classifyReferral('?utm_source=chatgpt.com','',origin),'chatgpt');
 assert.equal(classifyReferral('','https://chatgpt.com/c/secret',origin),'chatgpt');
 assert.equal(classifyReferral('','https://gemini.google.com/app',origin),'gemini');
 assert.equal(classifyReferral('?utm_source=private-token','',origin),'direct_or_unknown');
 assert.equal(classifyReferral('','https://chatgpt.com.evil.example',origin),'other_referral');
 assert.equal(classifyReferral('','https://www.aibin.me/make-agent',origin),'direct_or_unknown');
 assert.equal(landingKind('/make-agent'),'builder');assert.equal(landingKind('/agents/resume-builder'),'listing');assert.equal(landingKind('/ai-agents-for-chatgpt'),'directory');
 const e=normalizeEngagement({type:'first_visit',slug:'site',source:'chatgpt',landingKind:'builder',referrer:'discarded'});
 assert.deepEqual(e,{type:'first_visit',slug:'site',source:'chatgpt',landingKind:'builder'});
 assert.throws(()=>normalizeEngagement({...e,source:'private text'}));
 assert.deepEqual(normalizeEngagement({type:'copy',slug:'resume-builder',source:'chatgpt',landingKind:'listing'}),{type:'copy',slug:'resume-builder'});
});

test('IndexNow public ownership key exists only on the canonical production build',()=>{const key='ad27013b45c6445a9b43c9b3e2706ef1';if(indexed&&home.includes('rel="canonical" href="https://www.aibin.me/"'))assert.equal(read(key+'.txt').trim(),key);});

test('blog publishes fifty distinct referenced guides, linked resources and canonical article metadata',()=>{
 const catalog=JSON.parse(read('blog.json'));const index=read('blog.html');const titles=new Set();
 assert.equal(catalog.count,50);assert.equal(catalog.articles.length,50);
 assert.equal(new Set(catalog.articles.map(a=>a.url)).size,50);
 assert.equal(new Set(catalog.articles.map(a=>a.category)).size,5);
 assert.ok(home.includes('href="/blog">Blog</a>'));
 assert.equal((index.match(/data-blog-card href=/g)||[]).length,50);
 assert.ok(read('llms.txt').includes('/blog.json'));
 for(const a of catalog.articles){
  const route=new URL(a.url,'https://www.aibin.me').pathname;
  const html=read(route.slice(1)+'.html');
  assert.ok(!titles.has(a.title));titles.add(a.title);
  assert.ok(index.includes('href="'+route+'"'),route);
  assert.ok(html.includes('class="blog-article-header"')&&html.includes('class="blog-example"'),route);
  assert.ok(html.includes('References & further reading'),route);
  assert.ok(a.sources.length>=2&&a.sources.every(s=>s.startsWith('https://')));
  for(const source of a.sources)assert.ok(html.includes(source),route+' reference');
  const resource=new URL(a.relatedResource,'https://www.aibin.me').pathname;
  assert.ok(html.includes('href="'+resource+'"'),route+' resource');
  const resourceFile=resource==='/'?'index.html':resource.slice(1)+'.html';
  assert.ok(fs.existsSync('dist/'+resourceFile),route+' target exists: '+resource);
  assert.ok(read(resourceFile).includes('href="/blog'),resource);
  assert.ok(read('llms.txt').includes(route),route);
  if(indexed){
   assert.ok(html.includes('"@type":"BlogPosting"'),route);
   assert.ok(html.includes('rel="canonical" href="https://www.aibin.me'+route+'"'),route);
   assert.ok(html.includes('content="index,follow"'),route);
   assert.ok(map.includes('https://www.aibin.me'+route+'</loc>'),route);
  }
 }
 if(indexed)assert.ok(map.includes('/blog</loc>'));
 const cfg=JSON.parse(fs.readFileSync('vercel.json','utf8'));
 assert.ok(cfg.rewrites.some(r=>r.source==='/blog'&&r.destination==='/blog.html'));
 assert.ok(cfg.rewrites.some(r=>r.source==='/blog/:slug([a-z0-9-]+)'&&r.destination==='/blog/:slug.html'));
});

test('marketplace search intent has useful distinct canonical destinations',()=>{
 const guide=read('ai-marketplace-platforms.html');
 for(const phrase of ['What is an AI marketplace?','Is there a free AI marketplace?','AWS Marketplace','Facebook Marketplace','Optum AI Marketplace','Hugging Face Hub','GPT Store','AgentMarket','No tool or marketplace can guarantee that income'])assert.ok(guide.includes(phrase),phrase);
 for(const [file,phrase] of [['index.html','Free AI Workflows'],['agent-packs.html','Free AI Prompt Marketplace'],['creators.html','AI Creator Marketplace'],['developers.html','Open-Source AI Agent Marketplace']]){const html=read(file);assert.ok(html.includes(phrase),file);assert.ok(html.includes('href="/ai-marketplace-platforms"'),file);}
 assert.ok(guide.includes('href="/make-agent"'));assert.ok(guide.includes('href="/community"'));assert.ok(read('llms.txt').includes('/ai-marketplace-platforms'));
 if(indexed){assert.ok(map.includes('/ai-marketplace-platforms</loc>'));assert.ok(guide.includes('rel="canonical" href="https://www.aibin.me/ai-marketplace-platforms"'));}
 const cfg=JSON.parse(fs.readFileSync('vercel.json','utf8'));assert.ok(cfg.rewrites.some(r=>r.source==='/ai-marketplace-platforms'&&r.destination==='/ai-marketplace-platforms.html'));
});

test('job search guide shows a dated employer-verified example, rejected listing and one Scout CTA',()=>{
 const html=read('blog/ai-agent-for-job-search.html');
 assert.match(html,/Example: A verified daily shortlist/);
 assert.match(html,/datetime="2026-11-28"/);
 assert.match(html,/vialogic\/jobs\/5466980008/);
 assert.match(html,/aspenviewtech\/jobs\/4422437009/);
 assert.match(html,/employer’s current job board/);
 assert.equal((html.match(/class="btn primary" href="\/automations\/job-opening-scout"/g)||[]).length,1);
});

test('search intent guides add useful prompts and real tool links without duplicating routes',()=>{
 const cases=[
 ['ai-agent-for-job-search','How to use a free AI job search agent',['/agents/job-search-scout','/agents/job-application-tailor']],
 ['ai-agent-for-flight-deals','Travel Tuesday AI flight finder checklist',['/tools/cheap-flight-finder','/tools/trip-budget']],
 ['ai-agent-for-online-shopping','Cyber Monday AI deal checker and price comparison',['/automations/product-deal-watcher','/tools/discount-calculator','/tools/product-finder']]
 ];
 for(const [slug,heading,links] of cases){
  const route='/blog/'+slug,html=read(route.slice(1)+'.html');
  assert.ok(html.includes(heading),slug);
  assert.ok(html.includes('Instructions to use in your AI chat'),slug);
  assert.ok(html.includes('compatible AI chat or alert service'),slug);
  for(const link of links){assert.ok(html.includes('href="'+link+'"'),link);assert.ok(fs.existsSync('dist'+link+'.html'),link);}
  if(indexed){assert.ok(html.includes('"dateModified":"2026-11-28"'),slug);assert.ok(map.includes('https://www.aibin.me'+route+'</loc>'),slug);}
  else assert.ok(html.includes('content="noindex,follow"'),slug);
 }
});

test('AI discovery directory provides task-first recommendations and real guide links',()=>{
 const h=read('ai-agent-directory.html');
 assert.ok(h.includes('Choose an AI helper by the result you need'));
 for(const [label,path,guide] of [
  ['Find real job openings','/automations/job-opening-scout','/blog/ai-agent-for-job-search'],
  ['Compare shopping prices','/tools/price-compare','/blog/ai-agent-for-online-shopping'],
  ['Find and monitor cheap flights','/automations/flight-price-watcher','/blog/ai-agent-for-flight-deals'],
  ['Summarize a PDF','/agents/pdf-question-helper','/blog/ai-agent-for-document-summaries'],
  ['Plan meals on a budget','/tools/meal-planner','/blog/ai-agent-for-meal-planning'],
  ['Review customer support replies','/agents/support-response-helper','/blog/ai-customer-support-agent']
 ]){
  assert.ok(h.includes(label),label);
  for(const p of [path,guide]){assert.ok(h.includes('href="'+p+'"'),p);assert.ok(fs.existsSync('dist'+p+'.html'),p);}
 }
});
test('six verified tool examples are rendered with actual results and evidence links',()=>{
 const evidence=JSON.parse(read('browser-tool-evidence.json'));
 const checked=evidence.cases.filter(c=>c.expectedTitle);assert.equal(checked.length,6);
 for(const c of checked){
  const h=read(c.path.slice(1)+'.html');
  assert.ok(h.includes('Reproducible worked example'),c.slug);
  assert.ok(h.includes(c.expectedTitle),c.slug);
  assert.ok(h.includes('Synthetic inputs executed'),c.slug);
  assert.ok(h.includes('href="/browser-tool-evidence.json"'),c.slug);
  assert.ok(h.includes('href="/agent-checks"'),c.slug);
 }
});

test('growth pages retain all catalog entries and record only known referral channels',()=>{
 const origin='https://www.aibin.me';
 for(const name of ['instagram','tiktok','youtube','reddit','linkedin','newsletter','agent_share']){assert.equal(classifyReferral('?utm_source='+name,'',origin),name);assert.equal(normalizeEngagement({type:'first_visit',slug:'site',source:name,landingKind:'home'}).source,name);}
 assert.equal(classifyReferral('','https://www.reddit.com/r/example/',origin),'reddit');assert.equal(classifyReferral('','https://instagram.com.evil.test/',origin),'other_referral');
 const picks=JSON.parse(read('growth-picks.json'));assert.equal(picks.rotation.length,14);assert.ok(picks.rotation.every(id=>picks.agents.some(a=>a.slug===id)));assert.equal(picks.agents.length,235);
 assert.ok(home.includes('id="daily-agent"')&&home.includes('class="weekly-form"')&&home.includes('href="/newsletter">Newsletter'));
 assert.ok(read('blog.html').includes('class="weekly-form"'));assert.ok(read('newsletter.html').includes('id="weekly-manage"'));assert.ok(read('privacy.html').includes('AIBin Weekly newsletter'));
});

test('newsletter is a single-step subscription with visible consent notice',()=>{for(const file of ['index.html','blog.html','newsletter.html']){const html=read(file);const form=html.match(/<form class="weekly-form"[\s\S]*?<\/form>/)?.[0];assert.ok(form,file);assert.ok(form.includes('By subscribing, you agree'));assert.ok(!form.includes('type="checkbox"'));assert.ok(!form.includes('Confirm by email'));}});

test('developer hub contains technical workflows and ten distinct public repositories',()=>{const h=read('developers.html');assert.ok(h.includes('5 technical AI automation patterns'));assert.ok(h.includes('10 public GitHub repositories'));assert.ok(h.includes('github.com/langchain-ai/langgraph'));assert.ok(h.includes('github.com/modelcontextprotocol/servers'));assert.ok(h.includes('href="/blog/what-is-mcp-for-ai-agents"'));assert.ok(home.includes('href="/developers">Developers'));});

test('homepage excludes category disclosure and trending, which belongs in Agents',()=>{assert.ok(!home.includes('class="quiet-details home-categories"'));assert.ok(!home.includes('id="trending-panel"'));const agents=read('open-source.html');assert.ok(agents.includes('id="trending-panel"'));assert.ok(agents.includes('Browse assistant categories'));assert.ok(!agents.includes('id="daily-agent"'));});

test('task-first AI selection and marketing examples link to real canonical workflows',()=>{
 const cases=[
 ['/agents/ai-tool-selector','How to choose an AI assistant for your actual work',['/ai-agents-for-chatgpt','/ai-agents-for-claude','/ai-agents-for-gemini'],'fictional meeting notes'],
 ['/categories/marketing','A simple AI marketing workflow for a small business',['/agents/content-brief-creator','/agents/content-calendar','/agents/social-caption-writer','/blog/ai-agent-for-social-media-content'],'confirmed opening hours'],
 ['/blog/ai-agent-for-social-media-content','Turn one approved idea into a scheduled content workflow',['/agents/content-calendar','/agents/social-caption-writer','/social-media-auto-posting'],'does not publish or schedule posts'],
 ['/agents/content-calendar','Example: a one-week content calendar with a review step',['/agents/content-brief-creator','/agents/social-caption-writer','/blog/ai-agent-for-social-media-content'],'approval status']
 ];
 for(const [route,heading,targets,marker] of cases){
  const html=read(route.slice(1)+'.html');
  const workflow=html.match(/<section class="related-section" data-task-workflow>[\s\S]*?<\/section>/)?.[0];
  assert.ok(workflow?.includes(heading),route);assert.ok(workflow.includes(marker),route);
  for(const target of targets){assert.ok(workflow.includes('href="'+target+'"'),target);assert.ok(fs.existsSync('dist'+target+'.html'),target);}
  if(indexed){assert.ok(html.includes('rel="canonical" href="https://www.aibin.me'+route+'"'));assert.ok(map.includes('https://www.aibin.me'+route+'</loc>'));}
  else assert.ok(html.includes('content="noindex,follow"'),route);
 }
 assert.ok(read('my-agents.html').includes('content="noindex,follow"'));
 assert.ok(!map.includes('/my-agents</loc>'));
});


test('reader creator and everyday practice examples use existing public routes',()=>{
 const cases=[
  [
    "/agents/fictional-character-builder",
    "Create an original character sheet and test the voice",
    [
      "/agents/story-outline-writer"
    ],
    "Example: a retired lighthouse keeper who wants to solve a missing-logbook mystery but dislikes asking for help"
  ],
  [
    "/agents/bug-explainer",
    "How to ask AI to explain a Python error",
    [
      "/categories/coding"
    ],
    "Example: a list contains two items, but your code asks for the item at index 2 and raises IndexError"
  ],
  [
    "/agents/book-recommendation",
    "Get a spoiler-free reading list based on books you liked",
    [
      "/agents/research-brief-builder"
    ],
    "Example: I enjoy locked-room mysteries with fair clues, little violence and a short reading commitment; I have already read three titles that I will list"
  ],
  [
    "/agents/language-practice",
    "Practice a ten-minute conversation with AI",
    [
      "/automations/language-practice-routine"
    ],
    "Example: practice beginner Italian at a train ticket counter"
  ],
  [
    "/agents/personal-ai-assistant",
    "Plan your day and decide what needs a reminder",
    [
      "/automations/work-priority-planner",
      "/automations/calendar-day-ahead",
      "/make-agent"
    ],
    "Example: you have three hours of flexible time, a report due at 4 PM, a grocery stop and a call with a friend"
  ]
];
 for(const [route,heading,targets,marker] of cases){
  const html=read(route.slice(1)+'.html');
  const workflow=html.match(/<section class="related-section" data-task-workflow>[\s\S]*?<\/section>/)?.[0];
  assert.ok(workflow?.includes(heading),route);assert.ok(workflow.includes(marker),route);
  for(const target of targets){assert.ok(workflow.includes('href="'+target+'"'),target);assert.ok(fs.existsSync('dist'+target+'.html'),target);}
  if(indexed){assert.ok(html.includes('rel="canonical" href="https://www.aibin.me'+route+'"'));assert.ok(map.includes('https://www.aibin.me'+route+'</loc>'));}
  else assert.ok(html.includes('content="noindex,follow"'),route);
 }
 assert.ok(read('my-agents.html').includes('content="noindex,follow"'));
 assert.ok(!map.includes('/my-agents</loc>'));
});


test('builder, coding and competitor gap workflows give concrete evidence-first examples',()=>{
 const cases=[
  [
    "/make-agent",
    "Test your first AI agent with a real example",
    [
      "/blog/write-ai-agent-instructions",
      "/blog/test-ai-agent-workflows",
      "/automations/weekly-meal-planner"
    ],
    "Example: create an assistant that turns your weekly grocery budget and pantry list into five dinners and a shopping list"
  ],
  [
    "/agents/seo-content-gap",
    "Example: turn a competitor content gap into a useful page update",
    [
      "/agents/seo-auditor",
      "/agents/content-brief-creator",
      "/blog/ai-agents-for-seo"
    ],
    "Suppose your bicycle repair page explains prices, while two fictional comparison pages cover appointment preparation but neither answers how long a basic tune-up takes"
  ],
  [
    "/categories/coding",
    "Choose an AI coding assistant for debugging, review or tests",
    [
      "/agents/bug-explainer",
      "/agents/coding-assistant",
      "/agents/code-review-helper",
      "/agents/test-plan-generator",
      "/blog/ai-agents-for-coding"
    ],
    "If a small Python function returns the wrong total, start with the exact error or wrong output, a minimal snippet and the expected result"
  ]
];
 for(const [route,heading,targets,marker] of cases){
  const html=read(route.slice(1)+'.html');
  const workflow=html.match(/<section class="related-section" data-task-workflow>[\s\S]*?<\/section>/)?.[0];
  assert.ok(workflow?.includes(heading),route);assert.ok(workflow.includes(marker),route);
  for(const target of targets){assert.ok(workflow.includes('href="'+target+'"'),target);assert.ok(fs.existsSync('dist'+target+'.html'),target);}
  if(indexed){assert.ok(html.includes('rel="canonical" href="https://www.aibin.me'+route+'"'));assert.ok(map.includes('https://www.aibin.me'+route+'</loc>'));}
  else assert.ok(html.includes('content="noindex,follow"'),route);
 }
 assert.ok(read('my-agents.html').includes('content="noindex,follow"'));
 assert.ok(!map.includes('/my-agents</loc>'));
});


test('image, article refresh and family planning workflows preserve existing public routes',()=>{
 const cases=[
  [
    "/agents/image-prompt-builder",
    "Turn a visual idea into a reusable image prompt",
    [
      "/agents/social-post-image-prompt",
      "/agents/illustration-prompt",
      "/agents/poster-brief"
    ],
    "Example: create a 4:5 product announcement for a fictional ceramic mug: matte blue glaze on a pale oak table, soft side lighting, eye-level composition, empty space above the mug for a headline, no logos or lettering"
  ],
  [
    "/agents/seo-article-rewriter",
    "Refresh an existing article without losing its evidence",
    [
      "/agents/seo-auditor",
      "/agents/content-brief-creator",
      "/agents/seo-content-gap"
    ],
    "Example: your own guide to cleaning a reusable water bottle has a long introduction and an outdated product-care claim"
  ],
  [
    "/agents/family-vacation-planner",
    "Plan a family itinerary around energy, budget and downtime",
    [
      "/tools/trip-budget",
      "/tools/travel-itinerary",
      "/tools/packing-list"
    ],
    "Example: plan three days in a city for two adults, one preschooler and one school-age child, with $600 for local transport, meals and activities excluding lodging"
  ]
];
 for(const [route,heading,targets,marker] of cases){
  const html=read(route.slice(1)+'.html');
  const workflow=html.match(/<section class="related-section" data-task-workflow>[\s\S]*?<\/section>/)?.[0];
  assert.ok(workflow?.includes(heading),route);assert.ok(workflow.includes(marker),route);
  for(const target of targets){assert.ok(workflow.includes('href="'+target+'"'),target);assert.ok(fs.existsSync('dist'+target+'.html'),target);}
  assert.ok(html.includes('data-ready-agent'),route);
  if(indexed){assert.ok(html.includes('rel="canonical" href="https://www.aibin.me'+route+'"'));assert.ok(map.includes('https://www.aibin.me'+route+'</loc>'));}
  else assert.ok(html.includes('content="noindex,follow"'),route);
 }
 assert.ok(read('my-agents.html').includes('content="noindex,follow"'));
 assert.ok(!map.includes('/my-agents</loc>'));
});


test('negotiation and consumer tool workflows explain real capabilities and preserve routes',()=>{
 const cases=[
  ['/agents/salary-negotiation-coach','Rehearse a salary counteroffer with an AI coach','one turn at a time',['/agents/job-offer-compare','/agents/interview-practice']],
  ['/tools/meal-planner','Build a weekly dinner plan and grocery list on a budget','not exact grocery weights or live prices',['/tools/grocery-list','/tools/grocery-budget','/tools/recipe-scaler','/automations/weekly-meal-planner']],
  ['/tools/grocery-list','Turn a meal plan into an aisle-by-aisle grocery checklist','remove the exact duplicate',['/tools/meal-planner','/tools/grocery-budget']],
  ['/tools/road-trip-cost','Calculate round-trip gas cost and the share per traveler','$60 total, or $20 per traveler',['/tools/trip-budget','/tools/travel-itinerary','/tools/bill-split']]
 ];
 for(const [route,heading,marker,targets] of cases){
  const html=read(route.slice(1)+'.html');
  const workflow=html.match(/<section class="related-section" data-task-workflow>[\s\S]*?<\/section>/)?.[0];
  assert.ok(workflow?.includes(heading),route);assert.ok(workflow.includes(marker),route);
  for(const target of targets){assert.ok(workflow.includes('href="'+target+'"'),target);assert.ok(fs.existsSync('dist'+target+'.html'),target);}
  assert.ok(html.includes('data-ready-agent'),route);
  if(route.startsWith('/tools/'))assert.ok(html.includes('data-tool'),route);
  if(indexed){assert.ok(html.includes('rel="canonical" href="https://www.aibin.me'+route+'"'));assert.ok(map.includes('https://www.aibin.me'+route+'</loc>'));}
  else assert.ok(html.includes('content="noindex,follow"'),route);
 }
 assert.ok(read('my-agents.html').includes('content="noindex,follow"'));
 assert.ok(!map.includes('/my-agents</loc>'));
});


test('research, ecommerce, study and document workflows add source-aware practical examples',()=>{
 const cases=[
 ['/agents/research-brief-builder','Turn research notes into a source-backed decision brief','Keep the missing fee unresolved',['/agents/citation-helper','/agents/fact-check-guide','/agents/long-document-reader']],
 ['/agents/product-description-writer','Write an ecommerce product description from verified specifications','hand wash only',['/agents/content-brief-creator','/agents/fact-check-guide','/agents/research-brief-builder']],
 ['/agents/flashcard-maker','Turn study notes into flashcards and active recall questions','single answer on each card',['/agents/practice-quiz','/agents/study-schedule','/agents/long-document-reader']],
 ['/agents/long-document-reader','Read a long document with a traceable evidence table','deadline on page 3 and an exception on page 8',['/agents/pdf-question-helper','/agents/research-brief-builder','/agents/citation-helper']]
 ];
 for(const [route,heading,marker,targets] of cases){
  const html=read(route.slice(1)+'.html');
  const workflow=html.match(/<section class="related-section" data-task-workflow>[\s\S]*?<\/section>/)?.[0];
  assert.ok(workflow?.includes(heading),route);assert.ok(workflow.includes(marker),route);
  for(const target of targets){assert.ok(workflow.includes('href="'+target+'"'),target);assert.ok(fs.existsSync('dist'+target+'.html'),target);}
  assert.ok(html.includes('data-ready-agent'),route);
  if(indexed){assert.ok(html.includes('rel="canonical" href="https://www.aibin.me'+route+'"'));assert.ok(map.includes('https://www.aibin.me'+route+'</loc>'));}
  else assert.ok(html.includes('content="noindex,follow"'),route);
 }
 assert.ok(read('my-agents.html').includes('content="noindex,follow"'));
 assert.ok(!map.includes('/my-agents</loc>'));
});

test('travel, shared expense and business naming workflows use accurate examples',()=>{
 const cases=[
 ["/agents/weekend-getaway","Compare three weekend trips before committing","three two-night destinations",["/tools/trip-budget","/tools/travel-itinerary","/tools/road-trip-cost"]],
 ["/tools/travel-itinerary","Make a flexible two-day itinerary from your own stops","does not research new attractions or optimize a route",["/agents/weekend-getaway","/tools/trip-budget","/tools/packing-list"]],
 ["/tools/trip-budget","Calculate a two-night trip budget per person","$860 total, or $430 each",["/tools/road-trip-cost","/tools/travel-itinerary","/tools/bill-split"]],
 ["/tools/bill-split","Split a shared restaurant bill including tax and tip","$25.25 each",["/tools/trip-budget","/tools/road-trip-cost"]],
 ["/agents/business-name-ideas","Shortlist business names and check them before launch","does not verify availability or provide legal clearance",["/agents/small-business-plan","/agents/research-brief-builder"]]
 ];
 for(const [route,heading,marker,targets] of cases){
  const html=read(route.slice(1)+'.html');
  const workflow=html.match(/<section class="related-section" data-task-workflow>[\s\S]*?<\/section>/)?.[0];
  assert.ok(workflow?.includes(heading),route);assert.ok(workflow.includes(marker),route);
  for(const target of targets){assert.ok(workflow.includes('href="'+target+'"'),target);assert.ok(fs.existsSync('dist'+target+'.html'),target);}
  assert.ok(html.includes('data-ready-agent'),route);
  if(route.startsWith('/tools/'))assert.ok(html.includes('data-tool'),route);
  if(indexed){assert.ok(html.includes('rel="canonical" href="https://www.aibin.me'+route+'"'));assert.ok(map.includes('https://www.aibin.me'+route+'</loc>'));}
  else assert.ok(html.includes('content="noindex,follow"'),route);
 }
 assert.ok(read('my-agents.html').includes('content="noindex,follow"'));
 assert.ok(!map.includes('/my-agents</loc>'));
});
