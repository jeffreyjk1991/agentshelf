import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {primaryNav,primaryNavigation} from '../scripts/navigation.mjs';
import {landingKind} from '../assets/referral-source.mjs';
const read=p=>fs.readFileSync('dist/'+p,'utf8'),home=read('index.html');
test('five primary sections use real static links, with a single current section',()=>{
 const nav=home.match(/<nav class="market-nav" aria-label="Main navigation">[\s\S]*?<\/nav>/)[0];
 assert.deepEqual(primaryNav.map(x=>x.label),['Explore','Agents','Teams','Prompts','Tools']);
 for(const n of primaryNav){
  const target=n.href.split('#')[0],file=target==='/'?'index.html':target.slice(1)+'.html';
  const html=read(file);assert.ok(nav.includes('href="'+n.href+'"'));assert.ok(html.includes('<nav class="market-nav"'));
  const current=html.match(/<nav class="market-nav"[\s\S]*?<\/nav>/)[0];assert.equal((current.match(/aria-current=/g)||[]).length,1,file);
  assert.match(current,new RegExp('href="'+n.href.replace(/[.*+?^$\{\}()|[\]\\]/g,'\\$&')+'" aria-current='));
 }
 for(const [path,href] of [['/agents/resume-builder','/open-source'],['/agent-teams/research-team','/agent-teams'],['/tools/product-finder','/tools'],['/live-agents','/tools'],['/automations/flight-price-watcher','/open-source'],['/make-agent','/open-source'],['/my-agents','/open-source'],['/shared-agent','/open-source']]){
  const n=primaryNavigation(path,s=>s);assert.ok(n.includes('href="'+href+'" aria-current='));
 }
 const links=read('open-source.html').match(/<div class="agent-section-links"[^>]*>[\s\S]*?<\/div>/)[0];
 assert.ok(links.includes('href="#create-agent"'));assert.ok(read('open-source.html').includes('id="create-agent"'));assert.ok(home.includes('href="/open-source#create-agent"'));assert.ok(read('open-source.html').includes('href="/make-agent"'));
 for(const href of ['/automations','/my-agents']){assert.ok(links.includes('href="'+href+'"'));assert.ok(home.includes('href="'+href+'"'));assert.ok(fs.existsSync('dist'+href+'.html'));assert.ok(!nav.includes('href="'+href+'"'));}
 assert.ok(home.includes('href="/community">+ Submit agent'));
 assert.equal((home.match(/ data-agent /g)||[]).length,234);
});
test('tools landing page covers every existing browser tool and live workflow without duplicating detail pages',()=>{
 const html=read('tools.html');
 const catalog=JSON.parse(fs.readFileSync('everyday/catalog.json','utf8')),live=JSON.parse(fs.readFileSync('live-agents/catalog.json','utf8'));
 assert.equal(catalog.length,41);assert.equal(live.length,5);assert.equal((html.match(/ data-agent /g)||[]).length,catalog.length+live.length+1);assert.ok(html.includes('href="/tools/product-demo-reel-maker"'));
 for(const [prefix,items] of [['/tools/',catalog],['/live-agents/',live]])for(const a of items){assert.ok(html.includes('href="'+prefix+a.slug+'"'));assert.ok(fs.existsSync('dist'+prefix+a.slug+'.html'));}
 assert.ok(html.includes('Browser tools, including the Reel Maker, operate on your device'));assert.ok(html.includes('aria-label="Search online tools"'));assert.ok(read('llms.txt').includes('/tools)'));
 assert.equal(landingKind('/tools'),'directory');assert.equal(landingKind('/agent-packs'),'directory');
 if(home.includes('content="index,follow"')){assert.ok(read('sitemap.xml').includes('/tools</loc>'));assert.ok(html.includes('content="index,follow"'));assert.ok(html.includes('"@type":"ItemList"'));}
});

test('morphing navigation has one decorative marker, real links and a reduced-motion fallback',()=>{
 const css=fs.readFileSync('assets/experience.css','utf8');
 for(const path of ['/','/open-source','/agent-teams','/agent-packs','/tools','/agents/resume-builder']){
  const nav=primaryNavigation(path,s=>s);
  assert.equal((nav.match(/class="nav-morph-marker"/g)||[]).length,1,path);
  assert.match(nav,/<a href="[^"]+" aria-current="[^"]+">[^<]+<span class="nav-morph-marker" aria-hidden="true"><\/span><\/a>/);
  assert.equal((nav.match(/<a href=/g)||[]).length,5);
 }
 assert.ok(!primaryNavigation('/privacy',s=>s).includes('nav-morph-marker'));
 assert.doesNotMatch(css,/@view-transition\s*\{\s*navigation:\s*auto/);
 assert.match(css,/nav-morph-marker\{transform-origin:left center\}/);
 const motion=fs.readFileSync('assets/entry-motion.js','utf8');
 assert.match(motion,/marker\.animate\(/);
 assert.match(motion,/prefers-reduced-motion: no-preference/);
 assert.match(motion,/from\.origin===location\.origin/);
 assert.match(motion,/sessionStorage\.removeItem\(key\)/);
 assert.doesNotMatch(home,/<link rel="expect"[^>]*blocking="render"/);
 assert.doesNotMatch(motion,/event\.preventDefault\(/);
 assert.match(css,/prefers-reduced-motion:reduce/);
});

test('beginner start actions lead directly to the tool catalog and searchable assistant library',()=>{
 const html=read('start.html');
 const rows=[...html.matchAll(/<a class="starter-row" href="([^"]+)">/g)].map(m=>m[1]);
 assert.deepEqual(rows,['/tools','/open-source#agents','/make-agent']);
 assert.ok(html.includes('Use an online tool'));
 assert.ok(html.includes('Browse ready-made AI assistants'));
 assert.ok(read('tools.html').includes('aria-label="Search online tools"'));
 const library=read('open-source.html');
 assert.ok(library.includes('id="agents"'));
 assert.ok(library.includes('aria-label="Search AI assistants"'));
 assert.ok(read('make-agent.html').includes('vibe-goal'));
});
