import {editorialCredit,editorialHandle} from '../lib/editorial-profiles.mjs';
import {compatibleChats} from '../scripts/compatibility.mjs';
import {CHATS,recommendedChat} from '../assets/chat-fit.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {runTool} from '../assets/tool-engine.mjs';
import {makeAssistantPrompt} from '../assets/prompt-engine.mjs';
import {readySchedulePrompt,toolGoal} from '../scripts/ready-agents.mjs';
import {normalizeRun,requestFor} from '../lib/live-engine.mjs';
const json=p=>JSON.parse(fs.readFileSync(p,'utf8'));
const read=p=>fs.readFileSync(p,'utf8');
const groups=[['agents',json('catalog.json'),'Python starter'],['agents',json('prompt-agents/catalog.json'),'Chat instructions'],['automations',json('automations/catalog.json'),'Scheduled instructions'],['tools',json('everyday/catalog.json'),'Browser tool'],['live-agents',json('live-agents/catalog.json'),'Live public data']];
const home=read('dist/index.html'),sitemap=read('dist/sitemap.xml'),examples=json('everyday/examples.json');
const all=groups.flatMap(([route,items,kind])=>items.map(a=>({route,kind,a})));
test('complete catalog: each listing and each browser example occurs exactly once',()=>{
 assert.equal(all.length,256);assert.equal(new Set(all.map(x=>x.a.slug)).size,256);
 assert.equal(new Set(all.map(x=>editorialHandle(x.a.category))).size,22);assert.equal(examples.length,41);assert.equal(new Set(examples.map(x=>x.slug)).size,41);
});
for(const {route,kind,a} of all)test(kind+': '+a.slug,()=>{
 const url='/'+route+'/'+a.slug,html=read('dist'+url+'.html');
 assert.ok(a.name&&a.summary&&a.category);assert.ok(home.includes('href="'+url+'"'));
 assert.ok(home.includes('data-filter="'+a.category+'"'));assert.ok(html.includes('<h1>'));
 assert.ok(html.includes('<title>')&&html.includes('name="description"'));
 if(sitemap.includes('<loc>')){assert.ok(sitemap.includes(url+'</loc>'));assert.ok(html.includes('href="https://www.aibin.me'+url+'"')||process.env.SITE_URL);}
 const homeCard=[...home.matchAll(/<a class="agent mini-card[^>]*href="([^"]+)"[^>]*>[\s\S]*?<\/a>/g)].find(m=>m[1]===url)?.[0];assert.ok(homeCard,'Home card missing');assert.ok(homeCard.includes(editorialCredit(a.category,String)));assert.ok(html.includes(editorialCredit(a.category,String,true)));assert.ok(html.includes('"creator":{"@type":"Organization","name":"AIBin"'));
 if(route==='live-agents'){
  assert.ok(homeCard.includes('class="live-indicator"'));assert.ok(!homeCard.includes('class="compatibility-icon"'));
  const req=requestFor(normalizeRun({slug:a.slug,input:a.example}));assert.equal(new URL(req.url).protocol,'https:');
  assert.ok(html.includes('id="live-form"'));assert.ok(html.includes('class="text-button live-example"'));
 }else{
  const ids=compatibleChats(a.slug,route==='automations',route==='automations'?a.provider:recommendedChat(a.slug));assert.ok(homeCard.includes('class="compatibility-icon" data-chat="'+ids[0]+'"'));assert.ok(homeCard.includes('src="'+CHATS[ids[0]].logo+'"'));const detailGroup=html.match(/<span class="compatibility-icons"[^>]*>[\s\S]*?<\/span>/)?.[0];assert.ok(detailGroup);for(const id of ids){assert.ok(detailGroup.includes('data-chat="'+id+'"'));assert.ok(fs.existsSync('dist'+CHATS[id].logo));}assert.equal((detailGroup.match(/class="compatibility-icon"/g)||[]).length,ids.length);
  const file='/downloads/'+a.slug+'-agent.txt',expected=route==='automations'?readySchedulePrompt(a):makeAssistantPrompt(route==='tools'?toolGoal(a):a.task,'Simple and concise',a.name);
  assert.equal(read('dist'+file),expected+'\n');assert.ok(html.includes('href="'+file+'" download'));
  assert.ok(html.includes('class="btn primary ready-use"'));assert.ok(html.includes('Customize (optional)'));
  if(kind==='Python starter')assert.ok(fs.statSync('dist/downloads/'+a.slug+'.zip').size>0);
  if(route==='tools'){
   const ex=examples.find(x=>x.slug===a.slug);assert.ok(ex);
   for(const field of a.fields.filter(x=>!x.optional))assert.ok(Object.hasOwn(ex.values,field.id),'Missing example field '+field.id);
   const result=runTool(a.slug,ex.values,new Date('2026-11-26T12:00:00Z'));
   assert.ok(typeof result.title==='string'&&result.title.length>0);assert.ok(Array.isArray(result.lines));
   assert.ok(!JSON.stringify(result).includes('undefined'));
   for(const link of result.links||[]){assert.ok(link.label);assert.equal(new URL(link.url).protocol,'https:');}
  }
 }
});

test('dedicated media category landing pages and passport photo limitations',()=>{for(const [category,slug] of [['Social media','social-media'],['Photography','photography'],['Video','video']]){assert.ok(home.includes('data-filter="'+category+'"'));assert.ok(read('dist/categories/'+slug+'.html').includes(category==='Video'?'Free AI video tools &amp; prompts':category+' AI agents'));}const p=read('dist/agents/passport-photo-maker.html');assert.ok(p.includes('digitally altered photos'));});

test('scam message checker covers holiday phishing and post-payment recovery safely',()=>{
 const a=json('prompt-agents/catalog.json').find(x=>x.slug==='scam-message-check');
 const html=read('dist/agents/scam-message-check.html'),download=read('dist/downloads/scam-message-check-agent.txt');
 assert.ok(a.use_cases.includes('gift card scam response'));
 for(const marker of ['independently verified official channel immediately','Never request passwords, codes, card numbers, PINs','never promise recovery','https://reportfraud.ftc.gov/'])assert.ok(download.includes(marker),marker);
 assert.ok(html.includes('suspicious delivery texts'));assert.ok(html.includes('Use in ChatGPT'));
 if(process.env.VERCEL_ENV==='production'){assert.ok(html.includes('rel="canonical" href="https://www.aibin.me/agents/scam-message-check"'));assert.ok(html.includes('content="index,follow"'));}else if(process.env.VERCEL_ENV==='preview'){assert.ok(html.includes('content="noindex,follow"'));assert.ok(!sitemap.includes('/agents/scam-message-check</loc>'));}
 if(sitemap.includes('<loc>'))assert.ok(sitemap.includes('/agents/scam-message-check</loc>'));
});

test('holiday tipping planner respects budget and recipient gift policies',()=>{
 const a=json('prompt-agents/catalog.json').find(x=>x.slug==='holiday-tipping-budget-planner');
 const html=read('dist/agents/holiday-tipping-budget-planner.html'),download=read('dist/downloads/holiday-tipping-budget-planner-agent.txt');
 assert.ok(a.use_cases.includes('year-end tip calculator'));
 for(const marker of ['Holiday tips are optional','USD 20 per occasion','USD 50 from the same customer','leaving USD 10','mark CHECK','https://news.usps.com/2026/11/24/'])assert.ok(download.includes(marker),marker);
 assert.ok(html.includes('Holiday Tipping Budget Planner'));assert.ok(html.includes('Use in ChatGPT'));
 if(process.env.VERCEL_ENV==='production'){assert.ok(html.includes('rel="canonical" href="https://www.aibin.me/agents/holiday-tipping-budget-planner"'));assert.ok(html.includes('content="index,follow"'));}else if(process.env.VERCEL_ENV==='preview'){assert.ok(html.includes('content="noindex,follow"'));assert.ok(!sitemap.includes('/agents/holiday-tipping-budget-planner</loc>'));}
 if(sitemap.includes('<loc>'))assert.ok(sitemap.includes('/agents/holiday-tipping-budget-planner</loc>'));
});


test('year-end bookkeeping assistant organizes records without changing books or claiming tax treatment',()=>{
 const a=json('prompt-agents/catalog.json').find(x=>x.slug==='year-end-bookkeeping-checklist');
 const html=read('dist/agents/year-end-bookkeeping-checklist.html'),download=read('dist/downloads/year-end-bookkeeping-checklist-agent.txt');
 assert.ok(a.use_cases.includes('small business year-end close checklist'));
 for(const marker of ['USD 25 difference','Do not force a balance','Do not request tax IDs','https://www.irs.gov/publications/p583','CHECK','never post journal entries'])assert.ok(download.includes(marker),marker);
 assert.ok(html.includes('Year-End Bookkeeping Checklist'));assert.ok(html.includes('Use in ChatGPT'));
 assert.ok(read('dist/categories/business.html').includes('/agents/year-end-bookkeeping-checklist'));
 if(process.env.VERCEL_ENV==='production'){assert.ok(html.includes('rel="canonical" href="https://www.aibin.me/agents/year-end-bookkeeping-checklist"'));assert.ok(html.includes('content="index,follow"'));}else if(process.env.VERCEL_ENV==='preview'){assert.ok(html.includes('content="noindex,follow"'));assert.ok(!sitemap.includes('/agents/year-end-bookkeeping-checklist</loc>'));}
 if(sitemap.includes('<loc>'))assert.ok(sitemap.includes('/agents/year-end-bookkeeping-checklist</loc>'));
});


test('delayed baggage checklist separates paid bag fees from documented expenses',()=>{
 const slug='delayed-baggage-claim-checklist', a=json('prompt-agents/catalog.json').find(x=>x.slug===slug), html=read('dist/agents/'+slug+'.html'), d=read('dist/downloads/'+slug+'-agent.txt');
 assert.ok(a.use_cases.includes('checked baggage fee refund help'));
 for(const m of ['16 hours','USD 35 net documented expenses','not a guaranteed payout','Never request baggage tag numbers','mishandled baggage report','https://www.transportation.gov/lost-delayed-or-damaged-baggage','never apply US rules worldwide'])assert.ok(d.includes(m),m);
 assert.ok(html.includes('Use in ChatGPT'));assert.ok(html.includes('Delayed Baggage Claim Checklist'));assert.ok(read('dist/categories/travel.html').includes('/agents/'+slug));assert.ok(read('dist/how-to/track-cheap-flights.html').includes('/agents/'+slug));assert.ok(read('dist/agents/flight-disruption-help.html').includes('/agents/'+slug));
 if(process.env.VERCEL_ENV==='production'){assert.ok(html.includes('rel="canonical" href="https://www.aibin.me/agents/'+slug+'"'));assert.ok(html.includes('content="index,follow"'));}else if(process.env.VERCEL_ENV==='preview'){assert.ok(html.includes('content="noindex,follow"'));assert.ok(!sitemap.includes('/agents/'+slug+'</loc>'));}
 if(sitemap.includes('<loc>'))assert.ok(sitemap.includes('/agents/'+slug+'</loc>'));
});


test('winter road trip checklist uses official sources and avoids unsafe route claims',()=>{
 const slug='winter-road-trip-checklist',a=json('prompt-agents/catalog.json').find(x=>x.slug===slug),html=read('dist/agents/'+slug+'.html'),d=read('dist/downloads/'+slug+'-agent.txt');
 assert.ok(a.use_cases.includes('winter car emergency kit checklist'));
 for(const m of ['https://www.nhtsa.gov/winter-driving-tips','https://www.weather.gov/','POSTPONE','never invent conditions','missing phone charger','Never guarantee a route is safe'])assert.ok(d.includes(m),m);
 assert.ok(html.includes('Use in ChatGPT'));assert.ok(html.includes('Winter Road Trip Checklist'));assert.ok(read('dist/categories/travel.html').includes('/agents/'+slug));assert.ok(read('dist/tools/road-trip-cost.html').includes('/agents/'+slug));
 if(process.env.VERCEL_ENV==='production'){assert.ok(html.includes('rel="canonical" href="https://www.aibin.me/agents/'+slug+'"'));assert.ok(html.includes('content="index,follow"'));}else if(process.env.VERCEL_ENV==='preview'){assert.ok(html.includes('content="noindex,follow"'));assert.ok(!sitemap.includes('/agents/'+slug+'</loc>'));}
 if(sitemap.includes('<loc>'))assert.ok(sitemap.includes('/agents/'+slug+'</loc>'));
});


test('missing package checklist distinguishes delivery states and protects sensitive details',()=>{
 const slug='missing-package-claim-checklist',a=json('prompt-agents/catalog.json').find(x=>x.slug===slug),html=read('dist/agents/'+slug+'.html'),d=read('dist/downloads/'+slug+'-agent.txt');
 assert.ok(a.use_cases.includes('package marked delivered but not received'));
 for(const m of ['https://www.usps.com/help/missing-mail.htm','https://consumer.ftc.gov/articles/what-do-if-youre-billed-things-you-never-got-or-you-get-unordered-products','marked delivered but not received','do not request tracking numbers','mark deadlines CHECK','fictional $45 order','do not promise either'])assert.ok(d.includes(m),m);
 assert.ok(html.includes('Use in ChatGPT'));assert.ok(html.includes('Missing Package Claim Checklist'));assert.ok(html.includes('/tools/package-tracker'));assert.ok(read('dist/categories/shopping.html').includes('/agents/'+slug));assert.ok(read('dist/tools/package-tracker.html').includes('/agents/'+slug));
 if(process.env.VERCEL_ENV==='production'){assert.ok(html.includes('rel="canonical" href="https://www.aibin.me/agents/'+slug+'"'));assert.ok(html.includes('content="index,follow"'));}else if(process.env.VERCEL_ENV==='preview'){assert.ok(html.includes('content="noindex,follow"'));assert.ok(!sitemap.includes('/agents/'+slug+'</loc>'));}
 if(sitemap.includes('<loc>'))assert.ok(sitemap.includes('/agents/'+slug+'</loc>'));
});


test('holiday return workflow links the calculator and existing planner without guessing deadlines',()=>{
 const planner=read('dist/agents/holiday-return-planner.html'),calc=read('dist/tools/return-deadline.html');
 for(const marker of ['January 17, 2027','January 16','Organize multiple gift returns','href="/agents/holiday-return-planner"'])assert.ok(calc.includes(marker),marker);
 for(const marker of ['Store B CHECK','January 12, 2027','href="/tools/return-deadline"','href="/agents/missing-package-claim-checklist"','Use in ChatGPT'])assert.ok(planner.includes(marker),marker);
 for(const route of ['/agents/holiday-return-planner','/tools/return-deadline']){const html=read('dist'+route+'.html');if(process.env.VERCEL_ENV==='production'){assert.ok(html.includes('rel="canonical" href="https://www.aibin.me'+route+'"'));assert.ok(html.includes('content="index,follow"'));assert.ok(sitemap.includes(route+'</loc>'));}else if(process.env.VERCEL_ENV==='preview'){assert.ok(html.includes('content="noindex,follow"'));assert.ok(!sitemap.includes(route+'</loc>'));}}
});


test('flight weather waiver workflow distinguishes voluntary changes from airline cancellation',()=>{
 const agent=read('dist/agents/flight-disruption-help.html'),tracker=read('dist/tools/flight-tracker.html');
 for(const marker of ['fictional December 23 flight','permitted new travel dates','fare-difference rules','voluntary cancellation is refundable','transportation.gov/individuals/aviation-consumer-protection/refunds','href="/agents/travel-delay-claim-checklist"','Use in Gemini','Copy agent','href="/downloads/flight-disruption-help-agent.txt"','mark unknown terms CHECK'])assert.ok(agent.includes(marker),marker);
 for(const marker of ['official travel advisory','A weather waiver is not the same as a cancellation notice','href="/agents/flight-disruption-help"'])assert.ok(tracker.includes(marker),marker);
 for(const route of ['/agents/flight-disruption-help','/tools/flight-tracker']){const html=read('dist'+route+'.html');if(process.env.VERCEL_ENV==='production'){assert.ok(html.includes('rel="canonical" href="https://www.aibin.me'+route+'"'));assert.ok(html.includes('content="index,follow"'));assert.ok(sitemap.includes(route+'</loc>'));}else if(process.env.VERCEL_ENV==='preview'){assert.ok(html.includes('content="noindex,follow"'));assert.ok(!sitemap.includes(route+'</loc>'));}}
});

test('holiday shipping deadline handoff distinguishes recommendations and service commitments',()=>{
 const route='/agents/holiday-shipping-deadline-planner',html=read('dist'+route+'.html'),tracker=read('dist/tools/package-tracker.html');
 for(const marker of ['December 18 or 19','December 19 for Priority Mail Express','recommended dates are not a guarantee','postcalc.usps.com/ServiceCommitments','href="/tools/package-tracker"','href="/tools/gift-finder"','href="/agents/missing-package-claim-checklist"','Use in ChatGPT','Copy agent','href="/downloads/holiday-shipping-deadline-planner-agent.txt"'])assert.ok(html.includes(marker),marker);
 assert.ok(tracker.includes('href="'+route+'"'));assert.ok(tracker.includes('Check current holiday mailing deadlines'));
 if(process.env.VERCEL_ENV==='production'){assert.ok(html.includes('rel="canonical" href="https://www.aibin.me'+route+'"'));assert.ok(html.includes('content="index,follow"'));assert.ok(sitemap.includes(route+'</loc>'));}else if(process.env.VERCEL_ENV==='preview'){assert.ok(html.includes('content="noindex,follow"'));assert.ok(!sitemap.includes(route+'</loc>'));}
});

 test('holiday work handover flags unconfirmed coverage and protects private details',()=>{
 const slug='holiday-work-handover-checklist',route='/agents/'+slug,a=json('prompt-agents/catalog.json').find(x=>x.slug===slug),html=read('dist'+route+'.html'),d=read('dist/downloads/'+slug+'-agent.txt');
 assert.ok(a.use_cases.includes('holiday work handover checklist'));
 for(const marker of ['hard deadline from a preference','backup role and acknowledgment status','mark unknown dates','first-day-back checklist','Do not send messages'])assert.ok(d.toLowerCase().includes(marker.toLowerCase()),marker);
 for(const marker of ['Holiday Work Handover Checklist','Monday backup CHECK','Use in ChatGPT','Copy agent','href="/agents/process-documenter"','href="/agents/email-draft-assistant"','href="/automations/work-priority-planner"','href="/downloads/'+slug+'-agent.txt"'])assert.ok(html.includes(marker),marker);
 assert.ok(read('dist/categories/business.html').includes(route));
 if(process.env.VERCEL_ENV==='production'){assert.ok(html.includes('rel="canonical" href="https://www.aibin.me'+route+'"'));assert.ok(html.includes('content="index,follow"'));assert.ok(sitemap.includes(route+'</loc>'));}else if(process.env.VERCEL_ENV==='preview'){assert.ok(html.includes('content="noindex,follow"'));assert.ok(!sitemap.includes(route+'</loc>'));}
 });

test('gift card scam response prioritizes immediate issuer contact and private evidence',()=>{
 const route='/agents/scam-message-check',html=read('dist'+route+'.html'),d=read('dist/downloads/scam-message-check-agent.txt');
 for(const marker of ['do not wait for an AI assessment','Contact the gift card issuer immediately','balance can be frozen or refunded','keep the card and purchase receipt privately','Do not send additional codes or pay a recovery service','consumer.ftc.gov/avoiding-reporting-gift-card-scams','Recovery is not guaranteed','Use in ChatGPT','Copy agent','href="/downloads/scam-message-check-agent.txt"','href="/tools/package-tracker"'])assert.ok(html.includes(marker),marker);
 assert.ok(d.includes('never promise recovery'));
 if(process.env.VERCEL_ENV==='production'){assert.ok(html.includes('rel="canonical" href="https://www.aibin.me'+route+'"'));assert.ok(html.includes('content="index,follow"'));assert.ok(sitemap.includes(route+'</loc>'));}else if(process.env.VERCEL_ENV==='preview'){assert.ok(html.includes('content="noindex,follow"'));assert.ok(!sitemap.includes(route+'</loc>'));}
});

 test('carry-on battery checklist uses labeled watt-hours and airline confirmation',()=>{
 const slug='carry-on-battery-checklist',route='/agents/'+slug,a=json('prompt-agents/catalog.json').find(x=>x.slug===slug),html=read('dist'+route+'.html'),d=read('dist/downloads/'+slug+'-agent.txt');
 assert.ok(a.use_cases.includes('can you take a power bank on a plane'));
 for(const marker of ['74 Wh','gate-checked','Do not certify','airline approval','nominal battery voltage'])assert.ok(d.toLowerCase().includes(marker.toLowerCase()),marker);
 for(const marker of ['Carry-on Battery Checklist','74 Wh','Use in ChatGPT','Copy agent','href="/tools/packing-list"','href="/tools/baggage-weight"','href="/downloads/'+slug+'-agent.txt"'])assert.ok(html.includes(marker),marker);
 assert.ok(read('dist/categories/travel.html').includes(route));
 if(process.env.VERCEL_ENV==='production'){assert.ok(html.includes('rel="canonical" href="https://www.aibin.me'+route+'"'));assert.ok(html.includes('content="index,follow"'));assert.ok(sitemap.includes(route+'</loc>'));}else if(process.env.VERCEL_ENV==='preview'){assert.ok(html.includes('content="noindex,follow"'));assert.ok(!sitemap.includes(route+'</loc>'));}
 });


test('subscription renewal workflow distinguishes prospective savings from refunds',()=>{
 const routes=['/agents/subscription-cancellation','/tools/subscription-audit'],agent=read('dist'+routes[0]+'.html'),tool=read('dist'+routes[1]+'.html');
 for(const marker of ['$204 per year','potential $60 future charge','mark CHECK','save the confirmation privately','consumer.ftc.gov/articles/getting-and-out-free-trials-auto-renewals-and-negative-option-subscriptions','href="/tools/subscription-audit"','href="/automations/subscription-review"','Use in ChatGPT','Copy agent'])assert.ok(agent.includes(marker),marker);
 for(const marker of ['$17 per month or $204 per year','not actual monthly charges','href="/agents/subscription-cancellation"'])assert.ok(tool.includes(marker),marker);
 for(const route of routes){const html=read('dist'+route+'.html');if(process.env.VERCEL_ENV==='production'){assert.ok(html.includes('rel="canonical" href="https://www.aibin.me'+route+'"'));assert.ok(html.includes('content="index,follow"'));assert.ok(sitemap.includes(route+'</loc>'));}else if(process.env.VERCEL_ENV==='preview'){assert.ok(html.includes('content="noindex,follow"'));assert.ok(!sitemap.includes(route+'</loc>'));}}
});


test('TSA ID checklist distinguishes acceptable ID and optional verification',()=>{
 const slug='tsa-airport-id-checklist',route='/agents/'+slug,a=json('prompt-agents/catalog.json').find(x=>x.slug===slug),html=read('dist'+route+'.html'),d=read('dist/downloads/'+slug+'-agent.txt');
 assert.ok(a.use_cases.includes('lost ID before flight'));
 for(const marker of ['acceptable passport','non-refundable','10 days','not $90','Never ask for document numbers','never collect payment','not permission to cross borders'])assert.ok(d.toLowerCase().includes(marker.toLowerCase()),marker);
 for(const marker of ['TSA Airport ID Checklist','not guaranteed clearance','Use in ChatGPT','Copy agent','href="/tools/packing-list"','href="/agents/visa-document-checklist"','href="/downloads/'+slug+'-agent.txt"'])assert.ok(html.includes(marker),marker);
 assert.ok(read('dist/categories/travel.html').includes(route));
 if(process.env.VERCEL_ENV==='production'){assert.ok(html.includes('rel="canonical" href="https://www.aibin.me'+route+'"'));assert.ok(html.includes('content="index,follow"'));assert.ok(sitemap.includes(route+'</loc>'));}else if(process.env.VERCEL_ENV==='preview'){assert.ok(html.includes('content="noindex,follow"'));assert.ok(!sitemap.includes(route+'</loc>'));}
});


test('holiday dinner timeline resolves oven conflicts without guessing cooking safety',()=>{
 const slug='holiday-dinner-timeline',route='/agents/'+slug,a=json('prompt-agents/catalog.json').find(x=>x.slug===slug),html=read('dist'+route+'.html'),d=read('dist/downloads/'+slug+'-agent.txt');
 assert.ok(a.use_cases.includes('one oven dinner schedule'));
 assert.equal(30+40+10,80);
 for(const marker of ['80 minutes','4:30 to 5:50 PM','CHECK','food thermometer','not a timer','Do not shorten required cooking'])assert.ok(d.includes(marker),marker);
 for(const marker of ['Holiday Dinner Cooking Timeline','10-minute buffer','Use in ChatGPT','Copy agent','href="/tools/recipe-scaler"','href="/tools/party-food"','href="/downloads/'+slug+'-agent.txt"'])assert.ok(html.includes(marker),marker);
 assert.ok(read('dist/categories/home.html').includes(route));
 assert.ok(read('dist/tools/meal-planner.html').includes('href="'+route+'"'));
 if(process.env.VERCEL_ENV==='production'){assert.ok(html.includes('rel="canonical" href="https://www.aibin.me'+route+'"'));assert.ok(html.includes('content="index,follow"'));assert.ok(sitemap.includes(route+'</loc>'));}else if(process.env.VERCEL_ENV==='preview'){assert.ok(html.includes('content="noindex,follow"'));assert.ok(!sitemap.includes(route+'</loc>'));}
});


test('winter storm travel decision example stays crawlable and never treats missing road data as safe',()=>{
 const route='/agents/winter-road-trip-checklist',html=read('dist'+route+'.html');
 for(const marker of ['Should I postpone a winter road trip','each state DOT or 511 road report','240-mile trip passes through two states','Mark the plan CHECK, not READY','mark POSTPONE','do not route around a closure','https://www.weather.gov/','https://www.nhtsa.gov/winter-driving-tips','href="/tools/road-trip-cost"','Use in ChatGPT','Copy agent'])assert.ok(html.includes(marker),marker);
 if(process.env.VERCEL_ENV==='production'){assert.ok(html.includes('rel="canonical" href="https://www.aibin.me'+route+'"'));assert.ok(html.includes('content="index,follow"'));assert.ok(sitemap.includes(route+'</loc>'));}else if(process.env.VERCEL_ENV==='preview'){assert.ok(html.includes('content="noindex,follow"'));assert.ok(!sitemap.includes(route+'</loc>'));}
});


test('holiday 2026 return snapshot includes category exceptions and official source dates',()=>{
 const route='/agents/holiday-return-planner',html=read('dist'+route+'.html');
 for(const marker of ['checked December 21, 2026','January 31, 2027','January 15, 2027','January 8, 2027','January 24','https://www.aboutamazon.com/news/retail/amazon-holiday-return-policy','https://www.bestbuy.com/site/help-topics/return-exchange-policy/','https://corporate.target.com/press/fact-sheet/2026/11/holiday-shopping-information','handle the Target Apple gift first','keep order numbers and payment details out of the chat','href="/tools/return-deadline"','Use in ChatGPT','Copy agent','href="/downloads/holiday-return-planner-agent.txt"'])assert.ok(html.includes(marker),marker);
 if(process.env.VERCEL_ENV==='production'){assert.ok(html.includes('rel="canonical" href="https://www.aibin.me'+route+'"'));assert.ok(html.includes('content="index,follow"'));assert.ok(sitemap.includes(route+'</loc>'));}else if(process.env.VERCEL_ENV==='preview'){assert.ok(html.includes('content="noindex,follow"'));assert.ok(!sitemap.includes(route+'</loc>'));}
});


test('gift card spending planner separates cash, remaining credit and private codes',()=>{
 const slug='gift-card-spending-planner',route='/agents/'+slug,a=json('prompt-agents/catalog.json').find(x=>x.slug===slug),html=read('dist'+route+'.html'),d=read('dist/downloads/'+slug+'-agent.txt');
 assert.ok(a.use_cases.includes('gift card spending planner'));assert.equal(55-40,15);assert.equal(30-24,6);
 for(const marker of ['Never request or accept card numbers','CHECK','Do not check balances, transact','split payment','no-purchase option'])assert.ok(d.includes(marker),marker);
 for(const marker of ['$15 cash and retain $6','Never share card numbers','Use in ChatGPT','Copy agent','href="/tools/price-compare"','href="/agents/scam-message-check"','href="/downloads/'+slug+'-agent.txt"'])assert.ok(html.includes(marker),marker);
 assert.ok(read('dist/categories/shopping.html').includes(route));assert.ok(read('dist/tools/discount-calculator.html').includes('href="'+route+'"'));
 if(process.env.VERCEL_ENV==='production'){assert.ok(html.includes('rel="canonical" href="https://www.aibin.me'+route+'"'));assert.ok(html.includes('content="index,follow"'));assert.ok(sitemap.includes(route+'</loc>'));}else if(process.env.VERCEL_ENV==='preview'){assert.ok(html.includes('content="noindex,follow"'));assert.ok(!sitemap.includes(route+'</loc>'));}
});

test('year-end reflection planner preserves facts, realistic weekly capacity and private notes',()=>{
 const slug='year-end-reflection-planner',route='/agents/'+slug,a=json('prompt-agents/catalog.json').find(x=>x.slug===slug),html=read('dist'+route+'.html'),d=read('dist/downloads/'+slug+'-agent.txt');
 assert.ok(a.use_cases.includes('year end reflection AI prompt'));assert.equal(90-45,45);
 for(const marker of ['Separate user-stated facts from interpretations','at most three priorities','time budget','fallback for missed weeks','Do not fabricate metrics','not a connected personal data service'])assert.ok(d.includes(marker),marker);
 for(const marker of ['45 minutes for review or catch-up','Use in ChatGPT','Copy agent','href="/automations/monthly-goal-review"','href="/tools/habit-tracker"','href="/downloads/'+slug+'-agent.txt"'])assert.ok(html.includes(marker),marker);
 assert.ok(read('dist/categories/productivity.html').includes(route));assert.ok(read('dist/agents/personal-ai-assistant.html').includes('href="'+route+'"'));
 if(process.env.VERCEL_ENV==='production'){assert.ok(html.includes('rel="canonical" href="https://www.aibin.me'+route+'"'));assert.ok(html.includes('content="index,follow"'));assert.ok(sitemap.includes(route+'</loc>'));}else if(process.env.VERCEL_ENV==='preview'){assert.ok(html.includes('content="noindex,follow"'));assert.ok(!sitemap.includes(route+'</loc>'));}
});


test('lost passport abroad checklist protects private data and verifies consular and transit requirements',()=>{
 const slug='lost-passport-abroad-checklist',route='/agents/'+slug,a=json('prompt-agents/catalog.json').find(x=>x.slug===slug),html=read('dist'+route+'.html'),d=read('dist/downloads/'+slug+'-agent.txt');
 assert.ok(a.use_cases.includes('lost passport abroad what to do'));for(const marker of ['Do not request passport numbers','a reported passport is invalid','weekends or holidays','transit and destination country','CHECK','Do not report loss'])assert.ok(d.includes(marker),marker);
 for(const marker of ['What should I do if I lose my passport abroad before a flight?','Use in ChatGPT','Copy agent','href="/agents/visa-document-checklist"','href="/agents/flight-disruption-help"','href="/downloads/'+slug+'-agent.txt"'])assert.ok(html.includes(marker),marker);
 assert.ok(read('dist/categories/travel.html').includes(route));if(process.env.VERCEL_ENV==='production'){assert.ok(html.includes('rel="canonical" href="https://www.aibin.me'+route+'"'));assert.ok(html.includes('content="index,follow"'));assert.ok(sitemap.includes(route+'</loc>'));}else if(process.env.VERCEL_ENV==='preview'){assert.ok(html.includes('content="noindex,follow"'));assert.ok(!sitemap.includes(route+'</loc>'));}
});

test('FSA year-end workflow distinguishes filing deadlines, plan carryover and unverified claims',()=>{
 const route='/agents/fsa-claim-deadline-checklist',html=read('dist'+route+'.html'),d=read('dist/downloads/fsa-claim-deadline-checklist-agent.txt');
 assert.equal(300-80,220);assert.equal(220-100,120);
 for(const marker of ['What should I do with unused FSA funds before year-end?','run-out','not extra time to incur expenses','2026 maximum carryover is $680','only if the employer plan permits it','$120 would be at risk','https://www.irs.gov/irb/2025-45_IRB','https://www.irs.gov/publications/p969','href="/agents/receipt-to-spreadsheet"','Use in ChatGPT','Copy agent','href="/downloads/fsa-claim-deadline-checklist-agent.txt"'])assert.ok(html.includes(marker),marker);
 assert.ok(d.includes('Never ask for diagnoses'));assert.ok(read('dist/categories/money.html').includes(route));
 if(process.env.VERCEL_ENV==='production'){assert.ok(html.includes('rel="canonical" href="https://www.aibin.me'+route+'"'));assert.ok(html.includes('content="index,follow"'));assert.ok(sitemap.includes(route+'</loc>'));}else if(process.env.VERCEL_ENV==='preview'){assert.ok(html.includes('content="noindex,follow"'));assert.ok(!sitemap.includes(route+'</loc>'));}
});

test('meal prep leftovers workflow provides sourced storage guardrails, example and dinner handoff',()=>{
 const route='/agents/meal-prep-coach',html=read('dist'+route+'.html'),d=read('dist/downloads/meal-prep-coach-agent.txt');
 for(const marker of ['How do I turn holiday leftovers into a safe meal prep plan?','40 F or below','one hour above 90 F','three to four days','Reheat to 165 F','December 26','December 27','freeze the remaining two promptly','do not restart the refrigerator clock','https://ask.fsis.usda.gov/article/How-do-I-handle-leftovers-safely','https://ask.fsis.usda.gov/article/How-do-I-reheat-leftovers-safely','href="/agents/holiday-dinner-timeline"','href="/tools/recipe-scaler"','Use in ChatGPT','Copy agent','href="/downloads/meal-prep-coach-agent.txt"'])assert.ok(html.includes(marker),marker);
 assert.ok(d.includes('safe food-handling practices'));assert.ok(read('dist/agents/holiday-dinner-timeline.html').includes('href="'+route+'"'));assert.ok(read('dist/categories/home.html').includes(route));
 if(process.env.VERCEL_ENV==='production'){assert.ok(html.includes('rel="canonical" href="https://www.aibin.me'+route+'"'));assert.ok(html.includes('content="index,follow"'));assert.ok(sitemap.includes(route+'</loc>'));}else if(process.env.VERCEL_ENV==='preview'){assert.ok(html.includes('content="noindex,follow"'));assert.ok(!sitemap.includes(route+'</loc>'));}
});

test('airport connection guide distinguishes departure from usable gate-ready time and self-transfers',()=>{
 const slug='airport-connection-guide',route='/agents/'+slug,a=json('prompt-agents/catalog.json').find(x=>x.slug===slug),html=read('dist'+route+'.html'),d=read('dist/downloads/'+slug+'-agent.txt');
 assert.ok(a.use_cases.includes('is a 90 minute layover enough'));
 for(const marker of ['Never request booking codes','earliest applicable deadline','self-transfer','10 minutes of buffer','10-minute shortfall','Never rebook or promise boarding'])assert.ok(d.includes(marker),marker);
 for(const marker of ['Is a 90-minute layover enough for my connecting flight?','usable window is 70 minutes','10-minute shortfall','https://www.heathrow.com/connecting-flights','href="/tools/flight-tracker"','href="/agents/flight-disruption-help"','Use in Gemini','Copy agent','href="/downloads/'+slug+'-agent.txt"'])assert.ok(html.includes(marker),marker);
 assert.ok(read('dist/agents/flight-disruption-help.html').includes('href="'+route+'"'));assert.ok(read('dist/categories/travel.html').includes(route));
 if(process.env.VERCEL_ENV==='production'){assert.ok(html.includes('rel="canonical" href="https://www.aibin.me'+route+'"'));assert.ok(html.includes('content="index,follow"'));assert.ok(sitemap.includes(route+'</loc>'));}else if(process.env.VERCEL_ENV==='preview'){assert.ok(html.includes('content="noindex,follow"'));assert.ok(!sitemap.includes(route+'</loc>'));}
});


test('power outage checklist provides sourced safety boundaries, useful timeline and discovery',()=>{
 const slug='power-outage-household-checklist',route='/agents/'+slug,a=json('prompt-agents/catalog.json').find(x=>x.slug===slug),html=read('dist'+route+'.html'),d=read('dist/downloads/'+slug+'-agent.txt');
 assert.ok(a.use_cases.includes('power outage household checklist'));
 for(const marker of ['Never ask for exact addresses','local emergency services','at least 20 feet','never in a garage','Five hours elapsed','never taste food','CHECK','Do not guarantee safety'])assert.ok(d.includes(marker),marker);
 for(const marker of ['What should I check when the power goes out at home?','Five hours have elapsed','https://www.foodsafety.gov/food-safety-charts/food-safety-during-power-outage','href="/agents/winter-freeze-home-checklist"','Use in ChatGPT','Copy agent','href="/downloads/'+slug+'-agent.txt"'])assert.ok(html.includes(marker),marker);
 assert.ok(read('dist/agents/meal-prep-coach.html').includes('href="'+route+'"'));assert.ok(read('dist/categories/home.html').includes(route));
 if(process.env.VERCEL_ENV==='production'){assert.ok(html.includes('rel="canonical" href="https://www.aibin.me'+route+'"'));assert.ok(html.includes('content="index,follow"'));assert.ok(sitemap.includes(route+'</loc>'));}else if(process.env.VERCEL_ENV==='preview'){assert.ok(html.includes('content="noindex,follow"'));assert.ok(!sitemap.includes(route+'</loc>'));}
});


test('airport pickup planner estimates a transparent departure window and preserves safe waiting rules',()=>{
 const slug='airport-pickup-planner',route='/agents/'+slug,a=json('prompt-agents/catalog.json').find(x=>x.slug===slug),html=read('dist'+route+'.html'),d=read('dist/downloads/'+slug+'-agent.txt');
 assert.ok(a.use_cases.includes('when to leave for airport pickup'));
 for(const marker of ['Distinguish landing from gate arrival','5:45-6:05 PM','Do not wait on a roadway','Never promise live monitoring','Never request private booking codes'])assert.ok(d.includes(marker),marker);
 for(const marker of ['When should I leave home to pick someone up at the airport?','5:45–6:05 PM','https://www.jfkairport.com/transportation/pick-up-drop-off','href="/tools/flight-tracker"','Use in ChatGPT','Copy agent','href="/downloads/'+slug+'-agent.txt"'])assert.ok(html.includes(marker),marker);
 assert.ok(read('dist/agents/airport-connection-guide.html').includes('href="'+route+'"'));assert.ok(read('dist/categories/travel.html').includes(route));
 if(process.env.VERCEL_ENV==='production'){assert.ok(html.includes('rel="canonical" href="https://www.aibin.me'+route+'"'));assert.ok(html.includes('content="index,follow"'));assert.ok(sitemap.includes(route+'</loc>'));}else if(process.env.VERCEL_ENV==='preview'){assert.ok(html.includes('content="noindex,follow"'));assert.ok(!sitemap.includes(route+'</loc>'));}
});


test('travel eSIM troubleshooting preserves installed profiles and verifies provider-specific settings',()=>{
 const slug='travel-esim-troubleshooter',route='/agents/'+slug,a=json('prompt-agents/catalog.json').find(x=>x.slug===slug),html=read('dist'+route+'.html'),d=read('dist/downloads/'+slug+'-agent.txt');
 assert.ok(a.use_cases.includes('travel eSIM not working'));
 for(const marker of ['Never request QR activation codes','never invent APN values','Do not delete an eSIM','provider outage','Do not promise connectivity'])assert.ok(d.includes(marker),marker);
 for(const marker of ['Why is my travel eSIM installed but not working?','https://support.apple.com/en-us/118227','https://support.google.com/pixelphone/answer/16115741','Use in ChatGPT','Copy agent','href="/downloads/'+slug+'-agent.txt"'])assert.ok(html.includes(marker),marker);
 assert.ok(read('dist/agents/airport-connection-guide.html').includes('href="'+route+'"'));assert.ok(read('dist/categories/travel.html').includes(route));
 if(process.env.VERCEL_ENV==='production'){assert.ok(html.includes('rel="canonical" href="https://www.aibin.me'+route+'"'));assert.ok(html.includes('content="index,follow"'));assert.ok(sitemap.includes(route+'</loc>'));}else if(process.env.VERCEL_ENV==='preview'){assert.ok(html.includes('content="noindex,follow"'));assert.ok(!sitemap.includes(route+'</loc>'));}
});


test('hotel cancellation assistant separates verified fees from unconfirmed options and preserves privacy',()=>{
 const slug='hotel-cancellation-assistant',route='/agents/'+slug,a=json('prompt-agents/catalog.json').find(x=>x.slug===slug),html=read('dist'+route+'.html'),d=read('dist/downloads/'+slug+'-agent.txt');
 assert.ok(a.use_cases.includes('hotel cancellation after flight cancellation'));
 for(const marker of ['Never request booking references','do not assume a flight cancellation makes a hotel refundable','$200 expected refund','Do not cancel, book'])assert.ok(d.includes(marker),marker);
 for(const marker of ['Can I get a hotel refund if my flight is canceled?','https://secure.booking.com/faq.html?aid=330843','Use in ChatGPT','Copy agent','href="/downloads/'+slug+'-agent.txt"'])assert.ok(html.includes(marker),marker);
 assert.ok(read('dist/agents/flight-disruption-help.html').includes('href="'+route+'"'));assert.ok(read('dist/categories/travel.html').includes(route));
 if(process.env.VERCEL_ENV==='production'){assert.ok(html.includes('rel="canonical" href="https://www.aibin.me'+route+'"'));assert.ok(html.includes('content="index,follow"'));assert.ok(sitemap.includes(route+'</loc>'));}else if(process.env.VERCEL_ENV==='preview'){assert.ok(html.includes('content="noindex,follow"'));assert.ok(!sitemap.includes(route+'</loc>'));}
});


test('holiday gift recipient instructions distinguish store credit and protect order identifiers',()=>{
 const route='/agents/holiday-return-planner',html=read('dist'+route+'.html'),download=read('dist/downloads/holiday-return-planner-agent.txt');
 for(const marker of ['https://www.aboutamazon.com/news/retail/amazon-gift-return','Amazon.com gift card credit','request a digital gift receipt','rather than $40 back to your card','mark the outcome CHECK'])assert.ok(html.includes(marker),marker);
 for(const marker of ['Distinguish purchaser and gift recipient','mark refund method CHECK','never in the AI chat'])assert.ok(download.includes(marker),marker);
});
