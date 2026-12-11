import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {makeAssistantPrompt} from '../assets/prompt-engine.mjs';
import {CHATS,recommendedChat} from '../assets/chat-fit.mjs';
import {searchDemandTitle} from '../scripts/competitor-demand.mjs';
const p=JSON.parse(fs.readFileSync('prompt-agents/catalog.json','utf8')),old=JSON.parse(fs.readFileSync('catalog.json','utf8')),tools=JSON.parse(fs.readFileSync('everyday/catalog.json','utf8'));
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
test('152 unique prompts plus all previous helpers',()=>{assert.equal(p.length,152);assert.equal(new Set([...p,...old,...tools].map(x=>x.slug)).size,205);assert.equal(new Set(p.map(x=>x.task)).size,152);for(const x of p){assert.ok(x.task.length>60);assert.ok(x.input);assert.ok(x.use_cases.length);assert.equal(recommendedChat(x.slug),x.chat);const text=makeAssistantPrompt(x.task,'Simple and concise',x.name);assert.ok(text.includes(x.task));assert.ok(text.includes('background'));}});
test('every prompt page has distinct instructions, a suggested chat, official reuse setup, and crawlable metadata',()=>{const sitemap=fs.readFileSync('dist/sitemap.xml','utf8');for(const x of p){const h=fs.readFileSync('dist/agents/'+x.slug+'.html','utf8'),c=CHATS[x.chat];assert.ok(h.includes('<title>'+esc(searchDemandTitle(x.slug,x.name+' — Free AI Agent Prompt | AIBin'))+'</title>'));assert.ok(h.includes(esc(x.task)));assert.ok(h.includes('Download agent'));assert.ok(h.includes('Use in '+c.name));assert.ok(h.includes('Setup &amp; details'));assert.ok(h.includes(c.url));assert.ok(h.includes(c.help));assert.ok(h.includes('ready-prompt'));assert.ok(h.includes('CreativeWork'));assert.ok(!h.includes('/downloads/'+x.slug+'.zip'));if(sitemap.includes('<loc>'))assert.ok(sitemap.includes('/agents/'+x.slug+'</loc>'));}});
test('homepage keeps all 205 links and compact preview; Agents keeps platform marks and disclaimer',()=>{const h=fs.readFileSync('dist/index.html','utf8');assert.match(h,/data-limit="6"/);assert.match(h,/Show all 235 helpers/);assert.match(h,/ChatGPT, Claude and Gemini/);const agents=fs.readFileSync('dist/open-source.html','utf8');assert.match(agents,/Your chosen AI chat runs the task. Use your own chat account/);for(const c of Object.values(CHATS)){assert.ok(agents.includes('<image href="'+c.logo+'"'));assert.ok(fs.existsSync('dist'+c.logo));}for(const a of [...p,...old])assert.ok(h.includes('href="/agents/'+a.slug+'"'));for(const a of tools)assert.ok(h.includes('href="/tools/'+a.slug+'"'));});
test('public prompt catalog, research and AI-readable files',()=>{const pub=JSON.parse(fs.readFileSync('dist/prompt-agents.json','utf8')),catalog=JSON.parse(fs.readFileSync('dist/catalog.json','utf8')),research=JSON.parse(fs.readFileSync('dist/agent-research.json','utf8')),llms=fs.readFileSync('dist/llms.txt','utf8');assert.equal(pub.count,152);assert.equal(catalog.agents.length,12);assert.equal(catalog.promptAgents.length,152);assert.ok(research.method.includes('not a verified'));for(const x of pub.agents){assert.ok(x.prompt.includes(x.task));assert.ok(llms.includes(x.url));}assert.ok(fs.existsSync('dist/agent-research.html'));assert.ok(fs.existsSync('dist/assets/provider-logos-LICENSE.txt'));});

test('floor plan agent includes a downloadable original example and actual interactive-model instructions',()=>{
 const slug='floor-plan-to-3d-model', a=p.find(x=>x.slug===slug);assert.ok(a);
 const h=fs.readFileSync('dist/agents/'+slug+'.html','utf8');
 const plan=fs.readFileSync('dist/assets/sample-3-bedroom-floor-plan.svg','utf8');
 assert.ok(h.includes('href="/assets/sample-3-bedroom-floor-plan.svg" download='));
 assert.ok(h.includes('How to turn a 2D floor plan into a 3D walkthrough'));
 assert.ok(h.includes('not a construction drawing'));
 assert.ok(plan.includes('12 m')&&plan.includes('10 m')&&plan.includes('Bedroom 3'));
 const prompt=fs.readFileSync('dist/downloads/'+slug+'-agent.txt','utf8');
 for(const text of ['WASD','mobile touch controls','collision detection','roof-off','complete runnable source'])assert.ok(prompt.includes(text));
 assert.ok(fs.readFileSync('dist/llms.txt','utf8').includes('/agents/'+slug));
});

test('X posting agent provides honest Buffer setup, approval and recurring-task instructions',()=>{
 const slug='x-auto-posting-agent',a=p.find(x=>x.slug===slug);assert.ok(a);
 const h=fs.readFileSync('dist/agents/'+slug+'.html','utf8');
 for(const text of ['https://buffer.com/integrations/chatgpt','https://help.x.com/en/rules-and-policies/x-automation','Recurring AI posting','every two hours','not a hosted posting bot'])assert.ok(h.includes(text));
 const prompt=fs.readFileSync('dist/downloads/'+slug+'-agent.txt','utf8');
 for(const text of ['test draft','explicit approval','queue','unsolicited automated mentions','recurring AI task'])assert.ok(prompt.includes(text));
 assert.ok(fs.readFileSync('dist/llms.txt','utf8').includes('/agents/'+slug));
});

test('social auto posting collection covers all 12 current Buffer networks and multi-channel scheduling',()=>{
 const slugs=["x-auto-posting-agent","instagram-auto-posting-agent","facebook-auto-posting-agent","linkedin-auto-posting-agent","tiktok-auto-posting-agent","youtube-shorts-auto-posting-agent","pinterest-auto-posting-agent","threads-auto-posting-agent","bluesky-auto-posting-agent","mastodon-auto-posting-agent","google-business-profile-auto-posting-agent","substack-notes-auto-posting-agent","social-media-auto-posting-agent"];
 const hub=fs.readFileSync('dist/social-media-auto-posting.html','utf8'), category=fs.readFileSync('dist/categories/social-media.html','utf8');
 const sitemap=fs.readFileSync('dist/sitemap.xml','utf8'), llms=fs.readFileSync('dist/llms.txt','utf8');
 assert.ok(category.includes('href="/social-media-auto-posting"'));
 assert.ok(llms.includes('/social-media-auto-posting'));
 if(sitemap.includes('<loc>'))assert.ok(sitemap.includes('/social-media-auto-posting</loc>'));
 for(const slug of slugs){const a=p.find(x=>x.slug===slug);assert.ok(a);assert.ok(hub.includes('href="/agents/'+slug+'"'));const h=fs.readFileSync('dist/agents/'+slug+'.html','utf8');assert.ok(h.includes('href="/social-media-auto-posting"'));assert.ok(h.includes('Buffer'));const prompt=fs.readFileSync('dist/downloads/'+slug+'-agent.txt','utf8');assert.ok(prompt.includes('explicit approval'));if(sitemap.includes('<loc>'))assert.ok(sitemap.includes('/agents/'+slug+'</loc>'));}
 assert.ok(hub.includes('Start Page is being retired'));assert.ok(hub.includes('Facebook Groups need a manual reminder'));assert.ok(hub.includes('Substack support covers Notes'));
});

test('Gaming category offers five distinct source-aware GTA VI workflows',()=>{const gaming=p.filter(a=>a.category==='Gaming');assert.equal(gaming.length,5);const home=fs.readFileSync('dist/index.html','utf8'),category=fs.readFileSync('dist/categories/gaming.html','utf8'),llms=fs.readFileSync('dist/llms.txt','utf8'),sitemap=fs.readFileSync('dist/sitemap.xml','utf8');assert.ok(home.includes('data-filter="Gaming"'));assert.ok(category.includes('seodata.dev'));assert.ok(category.includes('not a verified ranking'));assert.ok(llms.includes('/categories/gaming'));if(sitemap.includes('<loc>'))assert.ok(sitemap.includes('/categories/gaming</loc>'));for(const a of gaming){assert.ok(category.includes('/agents/'+a.slug));const html=fs.readFileSync('dist/agents/'+a.slug+'.html','utf8');assert.ok(html.includes('/categories/gaming'));assert.ok(html.includes('Useful GTA VI references'));assert.ok(html.includes('not an official Rockstar product'));assert.ok(fs.readFileSync('dist/downloads/'+a.slug+'-agent.txt','utf8').includes(a.task));}});

test('receipt-to-spreadsheet offers a distinct checked receipt workflow',()=>{const x=p.find(a=>a.slug==='receipt-to-spreadsheet');assert.ok(x);const h=fs.readFileSync('dist/agents/'+x.slug+'.html','utf8');const instructions=fs.readFileSync('dist/downloads/'+x.slug+'-agent.txt','utf8');for(const marker of ['confirmed total','CHECK','possible duplicates','different currencies','12.96','formula-leading'])assert.ok(instructions.toLowerCase().includes(marker.toLowerCase()));assert.ok(h.includes('Use in ChatGPT'));assert.ok(h.includes('Receipt to Spreadsheet'));assert.ok(h.includes('receipt-to-spreadsheet-agent.txt'));});

test('health plan comparison calculates premium scenarios without selecting coverage',()=>{const x=p.find(a=>a.slug==='health-plan-cost-comparison');assert.ok(x);const h=fs.readFileSync('dist/agents/'+x.slug+'.html','utf8'),d=fs.readFileSync('dist/downloads/'+x.slug+'-agent.txt','utf8');for(const m of ['2400','5400','1500','7000','not predicted bills','Never request diagnoses','Do not select a plan','https://www.healthcare.gov/'])assert.ok(d.includes(m),m);assert.ok(h.includes('Use in ChatGPT'));assert.ok(h.includes('Health Insurance Plan Cost Comparison'));if(process.env.VERCEL_ENV==='production'){assert.ok(h.includes('rel="canonical" href="https://www.aibin.me/agents/'+x.slug+'"'));assert.ok(h.includes('content="index,follow"'));}else if(process.env.VERCEL_ENV==='preview'){assert.ok(h.includes('content="noindex,follow"'));}const map=fs.readFileSync('dist/sitemap.xml','utf8');if(map.includes('<loc>'))assert.ok(map.includes('/agents/'+x.slug+'</loc>'));});

test('holiday return planner checks policy evidence and distinguishes fixed deadlines from ordinary windows',()=>{const x=p.find(a=>a.slug==='holiday-return-planner');assert.ok(x);const h=fs.readFileSync('dist/agents/'+x.slug+'.html','utf8'),d=fs.readFileSync('dist/downloads/'+x.slug+'-agent.txt','utf8');for(const m of ['seller of record','fixed deadline','ship-by','CHECK','store credit','January 12, 2027','Never ask for order numbers'])assert.ok(d.includes(m),m);assert.ok(h.includes('Use in ChatGPT'));assert.ok(h.includes('Holiday Gift Return Planner'));if(process.env.VERCEL_ENV==='production'){assert.ok(h.includes('rel="canonical" href="https://www.aibin.me/agents/'+x.slug+'"'));assert.ok(h.includes('content="index,follow"'));}else if(process.env.VERCEL_ENV==='preview'){assert.ok(h.includes('content="noindex,follow"'));}const map=fs.readFileSync('dist/sitemap.xml','utf8');if(map.includes('<loc>'))assert.ok(map.includes('/agents/'+x.slug+'</loc>'));assert.ok(fs.readFileSync('dist/how-to/find-gifts.html','utf8').includes('href="/agents/'+x.slug+'"'));});
