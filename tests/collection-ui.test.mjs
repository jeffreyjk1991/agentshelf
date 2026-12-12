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
 assert.ok(!home.includes('class="motion-toggle"'));assert.ok(!css.includes('body.motion-paused'));assert.ok(css.includes('pointer-events:none'));assert.ok(css.includes('animation:spatial-float 4.6s ease-in-out 1 both'));assert.ok(!css.match(/animation:spatial-[^;{}]*infinite/));assert.ok(read('assets/emerald-theme.css').includes('font-family:Georgia'));assert.ok(css.includes('animation:spatial-dashes'));
 for(const page of ['open-source.html','agent-teams.html','agent-packs.html','tools.html','developers.html','blog.html','make-agent.html'])assert.ok(read(page).includes('/assets/experience.css'),page);
 assert.equal((agents.match(/ data-agent /g)||[]).length,166);assert.equal((tools.match(/ data-agent /g)||[]).length,47);
 assert.ok(agents.includes('class="agent-section-links"'));assert.ok(agents.includes('aria-label="Search AI assistants"'));assert.ok(tools.includes('aria-label="Search online tools"'));
 assert.ok(agents.includes('Ready for your AI chat'));assert.ok(tools.includes('Result in your browser'));
 assert.equal((home.match(/ data-agent /g)||[]).length,237);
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

test('Modern Emerald theme is shared and homepage showcases real workflows',()=>{
 const css=read('assets/emerald-theme.css');for(const [k,v] of [['canvas','#f0f1ef'],['charcoal','#202220'],['emerald','#08795a']])assert.ok(css.includes('--'+k+':'+v));
 for(const p of ['index.html','open-source.html','agent-teams.html','agent-packs.html','tools.html','agents/resume-builder.html','blog.html']){const html=read(p);assert.ok(html.includes('name="theme-color" content="#f0f1ef"'),p);assert.ok(html.indexOf('/assets/emerald-theme.css')>html.indexOf('/assets/design-system.css'),p);assert.ok(html.includes('class="site-preloader"'),p);}
 const manifest=JSON.parse(read('manifest.webmanifest'));assert.equal(manifest.theme_color,'#f0f1ef');assert.equal(manifest.background_color,'#f0f1ef');
 assert.ok(css.includes('body .btn.primary{color:var(--on-accent)!important;background:var(--emerald)'));
 assert.ok(css.includes('.top .market-nav>a[aria-current] .nav-morph-marker{background:var(--emerald)}'));
 const home=read('index.html');assert.ok(home.includes('✦ 100% FREE'));assert.equal((home.match(/class="daily-card"/g)||[]).length,20);assert.ok(!home.includes('class="home-showcase"'));
 assert.ok(home.includes('id="deck-stage"'));assert.ok(home.includes('/assets/daily-carousel.mjs'));
 assert.equal((home.match(/class="vibe-form"/g)||[]).length,0);const agentTab=read("open-source.html");assert.equal((agentTab.match(/class="vibe-form"/g)||[]).length,1);assert.ok(agentTab.includes('id="create-agent"'));assert.ok(home.includes('href="/open-source#create-agent"'));assert.ok(agentTab.includes('href="#create-agent">Create an agent'));
 const paths=[...home.matchAll(/class="deck-use" href="(\/(?:agents|automations)\/[a-z0-9-]+)#assistant"/g)].map(m=>m[1]);assert.equal(new Set(paths).size,20);for(const path of paths)assert.ok(fs.existsSync('dist'+path+'.html'),path);
 assert.ok(!home.includes('1,284'));assert.ok(!home.includes('Tasks run'));assert.ok(!home.includes('Log in'));
});

test('daily carousel selects 20 valid agents, changes with the date and distinguishes measured popularity from discovery',async()=>{
 const {dailyDateKey,selectDailyAgents}=await import('../assets/daily-carousel-core.mjs');const {items}=JSON.parse(read('daily-agents.json'));
 assert.equal(dailyDateKey(new Date('2026-12-03T04:59:00Z')),'2026-12-02');assert.equal(dailyDateKey(new Date('2026-12-03T05:00:00Z')),'2026-12-03');
 const rows=[{slug:'flight-price-watcher',actions:7,yesterdayActions:2},{slug:'resume-builder',actions:100,yesterdayActions:0},{slug:'bad',actions:999,yesterdayActions:99}];
 const a=selectDailyAgents(items,rows,'2026-12-02'),b=selectDailyAgents(items,rows,'2026-12-03');assert.equal(a.length,20);assert.equal(new Set(a.map(x=>x.slug)).size,20);assert.equal(a[0].slug,'flight-price-watcher');assert.equal(a[1].slug,'resume-builder');assert.equal(a.filter(x=>x.feature==='popular').length,2);assert.notDeepEqual(a.map(x=>x.slug),b.map(x=>x.slug));assert.deepEqual(a,selectDailyAgents(items,rows,'2026-12-02'));assert.equal(selectDailyAgents(items,[],'2026-12-02').filter(x=>x.feature==='popular').length,0);
 const many=items.slice(0,30).map(a=>({slug:a.slug,actions:1,yesterdayActions:1}));assert.equal(selectDailyAgents(items,many,'2026-12-02').filter(x=>x.feature==='popular').length,12);
 const css=read('assets/daily-carousel.css'),js=read('assets/daily-carousel.mjs');assert.match(css,/prefers-reduced-motion:reduce/);assert.ok(js.includes('touchend'));assert.ok(js.includes('}},2800)'));assert.ok(!js.includes('setPlaying'));assert.ok(js.includes('setInterval(refresh,60000)'));
});

test('compact homepage has no visible daily ranking labels or redundant card actions',()=>{
 const home=read('index.html'),css=read('assets/daily-carousel.css'),js=read('assets/daily-carousel.mjs');
 for(const text of ['Daily 20','Popular picks + daily discoveries','New discoveries every day','AI WORKFLOWS FOR EVERYONE','class="deck-details"','class="deck-preview"','id="deck-position"','class="home-create-link"'])assert.ok(!home.includes(text),text);
 assert.equal((home.match(/class="deck-use"/g)||[]).length,20);assert.equal((home.match(/class="deck-select"/g)||[]).length,20);assert.equal((home.match(/class="daily-card"[^>]*\bhidden\b/g)||[]).length,17);
 assert.ok(css.includes('width:64%;height:218px'));assert.ok(css.includes('width:16%;height:146px'));assert.ok(js.includes('card.hidden=Math.abs(off)>1'));assert.ok(js.includes('suppressClickUntil'));assert.ok(js.includes('root.dataset.selection'));
});

test('Modern Emerald primary foreground and action colors meet WCAG AA text contrast',()=>{
 const lum=hex=>{const [r,g,b]=hex.match(/../g).map(x=>{const v=parseInt(x,16)/255;return v<=.04045?v/12.92:((v+.055)/1.055)**2.4;});return .2126*r+.7152*g+.0722*b;};
 const ratio=(a,b)=>(Math.max(lum(a),lum(b))+.05)/(Math.min(lum(a),lum(b))+.05);
 for(const [a,b] of [['202220','f0f1ef'],['08795a','f0f1ef'],['ffffff','08795a'],['606560','f0f1ef']])assert.ok(ratio(a,b)>=4.5,a+' '+b);
 assert.ok(read('assets/emerald-theme.css').includes('color-scheme:light'));assert.ok(read('assets/daily-carousel.css').includes('color:var(--on-accent)!important'));assert.ok(!read('assets/daily-carousel.css').includes('#c6f432'));
});

test('emerald homepage adds lightweight decorative motion and floating card hierarchy without changing the daily carousel',()=>{
 const css=read('assets/daily-carousel.css');for(const name of ['emerald-orbit','emerald-ambient','emerald-art-drift','emerald-accent-reveal','emerald-dash-pulse'])assert.ok(css.includes('@keyframes '+name),name);
 assert.ok(css.includes('border-radius:28px'));assert.ok(css.includes('border-radius:24px'));assert.match(css,/\.daily-card\[hidden\],\.daily-card \[hidden\][^{}]+\{display:none!important\}/);
 assert.match(css,/prefers-reduced-motion:reduce[\s\S]*?animation:none!important/);assert.ok(!css.includes('infinite'));assert.ok(css.includes('font-size:.86rem!important'));assert.ok(css.includes('.home-agent-grid .agent-title'));assert.ok(css.includes('min-height:44px'));
});

test('compact carousel controls have no playback toggle and motion stays finite',()=>{
 const home=read('index.html'),css=read('assets/daily-carousel.css'),js=read('assets/daily-carousel.mjs');
 assert.ok(!home.includes('class="deck-play"'));assert.ok(!js.includes('setInterval(()=>'));assert.ok(js.includes('setTimeout(()=>{if(!reduce.matches&&!interacted'));assert.ok(js.includes('}},2800)'));assert.ok(css.includes('width:26px;height:26px'));assert.ok(css.includes('width:24px;height:34px;min-width:24px;min-height:34px'));assert.ok(css.includes('animation:emerald-dash-pulse 4.4s ease-in-out 1 both'));assert.ok(css.includes('pointer-events:none'));assert.ok(css.includes('prefers-reduced-motion:reduce'));assert.ok(js.includes('setInterval(refresh,60000)'));
});

test('carousel cards reuse the correct recommended AI logo on initial render and every refreshed selection',async()=>{
 const {deckCard,selectDailyAgents}=await import('../assets/daily-carousel-core.mjs');const {CHATS,recommendedChat}=await import('../assets/chat-fit.mjs');
 const {items}=JSON.parse(read('daily-agents.json'));const home=read('index.html');
 assert.equal((home.match(/class="deck-provider-logo"/g)||[]).length,20);
 for(const [slug,key] of [['professional-headshot-maker','chatgpt'],['resume-builder','claude'],['research-brief-builder','gemini'],['flight-price-watcher','chatgpt']]){
  const a=items.find(item=>item.slug===slug);assert.ok(a,slug);assert.equal(a.provider,key,slug);if(a.kind==='assistant')assert.equal(a.provider,recommendedChat(slug));
  const html=deckCard(a,0);assert.ok(html.includes('class="deck-provider-logo" src="'+CHATS[key].logo+'"'));assert.ok(html.includes('alt="Recommended AI: '+CHATS[key].name+'"'));assert.ok(fs.existsSync('dist'+CHATS[key].logo));
  assert.ok(!deckCard({...a,provider:'unknown'},0).includes('class="deck-provider-logo"'));assert.ok(!deckCard({...a,provider:'__proto__'},0).includes('class="deck-provider-logo"'));
 }
 for(const day of ['2026-12-02','2026-12-03'])for(const a of selectDailyAgents(items,[],day))assert.ok(deckCard(a,0).includes(CHATS[a.provider].logo));
 assert.ok(read('assets/daily-carousel.css').includes('.daily-card:not([data-deck-offset="0"]) .deck-provider-logo{display:none}'));
});
