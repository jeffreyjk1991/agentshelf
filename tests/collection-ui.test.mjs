import test from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';
import {teams} from '../scripts/agent-teams.mjs';import {workflowVisual,workflowExamples} from '../scripts/collection-ui.mjs';
const read=p=>fs.readFileSync('dist/'+p,'utf8');
test('team and prompt pages share one accessible local workflow illustration and collection design',()=>{
 for(const [path,steps] of [['agent-teams.html',4],['agent-packs.html',3],['open-source.html',3],['tools.html',3],...teams.map(t=>['agent-teams/'+t.slug+'.html',4])]){
  const html=read(path);assert.ok(html.includes('collection-page'));assert.equal((html.match(/<figure class="collection-flow/g)||[]).length,1,path);assert.equal((html.match(/class="flow-step flow-step-/g)||[]).length,steps,path);
  assert.ok(html.includes('Example only:'));assert.ok(html.includes('aria-label="Replay workflow illustration"'));assert.ok(html.includes('class="flow-input"'));assert.equal((html.match(/class="flow-example"/g)||[]).length,steps,path);assert.ok(html.includes('<figcaption class="flow-output">'));assert.ok(html.includes('aria-label="Your'));
 }
 const hub=read('agent-teams.html'),packs=read('agent-packs.html');
 assert.equal((hub.match(/class="intent-row collection-card team-collection-card"/g)||[]).length,3);assert.equal((packs.match(/class="collection-card pack-collection-card"/g)||[]).length,4);assert.equal((packs.match(/<details class="quiet-details pack-contents">/g)||[]).length,4);
 assert.ok(!read('index.html').includes('<figure class="collection-flow'));
 const css=read('assets/experience.css');assert.ok(css.includes('@media(prefers-reduced-motion:reduce)'));assert.ok(css.includes('animation:collection-stage .85s ease-in-out 1 both'));assert.ok(css.includes('animation:collection-result .55s ease-out 3.65s 1 both'));assert.ok(css.includes('animation:collection-sweep 4.15s linear 1 both'));assert.ok(!css.match(/animation:collection-[^;]*infinite/));
});

test('homepage is discovery-only and the decorative robot and working builder move to Agents',()=>{
 const home=read('index.html'),agents=read('open-source.html'),tools=read('tools.html'),css=read('assets/experience.css');
 assert.ok(home.includes('<h1>Don’t just chat with AI.<br><span>Make it <span class="hero-accent">work</span> for you.</span></h1>'));
 assert.equal((home.match(/class="home-robot"/g)||[]).length,0);assert.equal((agents.match(/class="home-robot"/g)||[]).length,1);
 assert.match(home,/<div class="home-headline"><div class="home-copy">[\s\S]*?<\/h1>[\s\S]*?class="home-benefits"/);assert.match(agents,/<section id="create-agent" class="agent-builder-panel"[\s\S]*?<span class="home-robot" aria-hidden="true">[\s\S]*?<\/svg><\/span>/);
 assert.ok(home.includes('✦ 100% FREE'));assert.ok(home.includes('No AIBin signup'));assert.ok(home.includes('✓ No coding'));
 assert.equal((home.match(/100% FREE/g)||[]).length,1);assert.ok(!home.includes('<p>Free, ready-to-use AI workflows. No coding required.</p>'));
 for(const id of ['chatgpt','claude','gemini'])assert.ok(agents.includes('<image href="/assets/provider-'+id+'.svg"'));
 assert.equal((agents.match(/class="spatial-tile"/g)||[]).length,3);
 assert.ok(!home.includes('class="motion-toggle"'));assert.ok(!css.includes('body.motion-paused'));assert.ok(css.includes('pointer-events:none'));assert.ok(css.includes('animation:spatial-float 4.6s ease-in-out 1 both'));assert.ok(!css.match(/animation:spatial-[^;{}]*infinite/));assert.ok(read('assets/midnight-theme.css').includes('font-family:Georgia'));assert.ok(css.includes('animation:spatial-dashes'));
 for(const page of ['open-source.html','agent-teams.html','agent-packs.html','tools.html','developers.html','blog.html','make-agent.html'])assert.ok(read(page).includes('/assets/experience.css'),page);
 assert.equal((agents.match(/ data-agent /g)||[]).length,161);assert.equal((tools.match(/ data-agent /g)||[]).length,47);
 assert.ok(agents.includes('class="agent-section-links"'));assert.ok(agents.includes('aria-label="Search AI assistants"'));assert.ok(tools.includes('aria-label="Search online tools"'));
 assert.ok(agents.includes('Ready for your AI chat'));assert.ok(tools.includes('Result in your browser'));
 assert.equal((home.match(/ data-agent /g)||[]).length,232);
});

test('each collection illustrates a different relevant task and preserves the real execution boundary',()=>{
 const examples=[['open-source.html','agent'],['agent-packs.html','prompt'],['tools.html','tool'],['agent-teams.html','team'],...teams.map(t=>['agent-teams/'+t.slug+'.html',t.slug])];
 for(const [path,key] of examples){const html=read(path),example=workflowExamples[key];for(const value of [example.task,example.result,...example.steps])assert.ok(html.includes(value.replaceAll('&','&amp;')),path+' missing '+value);}
 assert.equal(new Set(['agent','prompt','tool','team'].map(key=>workflowExamples[key].task)).size,4);
 const values={subtotal:80,tax:5,tip:20,people:4};assert.equal(workflowExamples.tool.result,'$'+((values.subtotal+values.tax+values.subtotal*values.tip/100)/values.people).toFixed(2)+' per person');
 assert.ok(read('agent-teams/software-team.html').includes('Example only'));
 assert.ok(read('assets/experience.mjs').includes("flow.classList.remove('is-playing')"));
});

test('first-entry preloader is decorative, nonblocking and motion-aware on all shared pages',()=>{
 const css=read('assets/experience.css'),js=read('assets/entry-motion.js');
 for(const p of ['index.html','open-source.html','agent-teams.html','tools.html','agents/resume-builder.html']){
  const html=read(p);assert.equal((html.match(/class="site-preloader"/g)||[]).length,1,p);assert.ok(html.includes('class="site-preloader" aria-hidden="true" hidden'));assert.ok(html.includes('src="/assets/entry-motion.js" defer'));assert.ok(html.includes('<main class="wrap">'));
 }
 assert.match(css,/\.site-preloader\{[^}]*pointer-events:none[^}]*720ms/);
 assert.match(css,/prefers-reduced-motion:reduce\)\{\.site-preloader\{display:none!important/);
 assert.ok(js.includes("sessionStorage.getItem('aibin-entry-seen')"));assert.ok(js.includes("navigation?.type==='back_forward'"));assert.ok(js.includes('performance.now()>500'));assert.ok(js.includes('setTimeout(dismiss,800)'));
 assert.ok(!read('assets/experience.mjs').includes('motionToggle'));
});

test('editorial design tokens load last on all page families without removing free copy or navigation',()=>{
 const css=read('assets/design-system.css');
 for(const p of ['index.html','open-source.html','agent-teams.html','agent-packs.html','tools.html','blog.html','agents/resume-builder.html']){
  const html=read(p);assert.ok(html.indexOf('/assets/design-system.css')>html.indexOf('/assets/weekly-growth.css'),p);assert.ok(html.includes('class="market-nav"'),p);assert.ok(html.includes('class="site-preloader"'),p);
 }
 assert.match(css,/--type-compact:\s*\.8125rem/);assert.match(css,/--type-text:\s*1rem/);assert.match(css,/--type-display:\s*clamp\(/);assert.match(css,/--weight-regular:\s*400/);assert.match(css,/--weight-semibold:\s*600/);
 assert.match(css,/\.home-free,\.tag,\.meta span[^{}]+\{background:transparent;border:0/);assert.match(css,/text-wrap:balance/);assert.match(css,/@media\(pointer:coarse\)/);assert.ok(read('index.html').includes('✦ 100% FREE'));
});

test('midnight white lime theme is shared and homepage showcases real workflows',()=>{
 const css=read('assets/midnight-theme.css');for(const [k,v] of [['midnight','#0b0b0c'],['white','#ffffff'],['lime','#c6f432']])assert.ok(css.includes('--'+k+':'+v));
 for(const p of ['index.html','open-source.html','agent-teams.html','agent-packs.html','tools.html','agents/resume-builder.html','blog.html']){const html=read(p);assert.ok(html.includes('name="theme-color" content="#0b0b0c"'),p);assert.ok(html.indexOf('/assets/midnight-theme.css')>html.indexOf('/assets/design-system.css'),p);assert.ok(html.includes('class="site-preloader"'),p);}
 const manifest=JSON.parse(read('manifest.webmanifest'));assert.equal(manifest.theme_color,'#0b0b0c');assert.equal(manifest.background_color,'#0b0b0c');
 assert.ok(css.includes('body .btn.primary{color:var(--midnight)!important;background:var(--lime)'));
 assert.ok(css.includes('.top .market-nav>a[aria-current] .nav-morph-marker{background:var(--lime)}'));
 const home=read('index.html');assert.ok(home.includes('✦ 100% FREE'));assert.equal((home.match(/class="showcase-panel /g)||[]).length,2);
 assert.equal((home.match(/class="showcase-row" href=/g)||[]).length,6);
 assert.equal((home.match(/class="vibe-form"/g)||[]).length,0);const agentTab=read("open-source.html");assert.equal((agentTab.match(/class="vibe-form"/g)||[]).length,1);assert.ok(agentTab.includes('id="create-agent"'));assert.ok(home.includes('href="/open-source#create-agent"'));assert.ok(agentTab.includes('href="#create-agent">Create an agent'));
 for(const slug of ['resume-builder','meeting-agenda-builder','email-organization','content-calendar','customer-faq-builder','seo-content-gap']){assert.ok(home.includes('class="showcase-row" href="/agents/'+slug+'"'));assert.ok(fs.existsSync('dist/agents/'+slug+'.html'));}
 assert.ok(!home.includes('1,284'));assert.ok(!home.includes('Tasks run'));assert.ok(!home.includes('Log in'));
});
