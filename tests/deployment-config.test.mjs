import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {selectDatabaseUrl,databaseErrorCode} from '../lib/api.mjs';
test('Vercel build command is under its schema length limit and all QA remains enabled',()=>{
 const v=JSON.parse(fs.readFileSync('vercel.json','utf8')),p=JSON.parse(fs.readFileSync('package.json','utf8'));
 assert.ok(v.buildCommand.length<=256);assert.equal(v.buildCommand,'npm run verify:deploy');assert.equal(p.scripts['verify:deploy'],'npm run test');
 for(const path of fs.readdirSync('tests').filter(x=>x.endsWith('.test.mjs')))assert.ok(p.scripts.test.includes('tests/'+path),'Missing release test: '+path);
 assert.ok(p.scripts.test.includes('python3 tests/smoke.py'));
});
test('production connection is restricted to the dedicated AIBin Neon database and accepts integration aliases',()=>{
 const url='postgresql://test:example@ep-tiny-shadow-bb3qfk0l-pooler.c-15.us-east-1.aws.neon.tech/neondb?sslmode=require';
 const direct=url.replace('-pooler',''),other='postgresql://test:example@unrelated.example/neondb';
 const env={VERCEL_ENV:'production'};
 assert.equal(selectDatabaseUrl({...env,DATABASE_URL:url}),url);
 assert.equal(selectDatabaseUrl({...env,POSTGRES_URL:direct}),direct);
 assert.equal(selectDatabaseUrl({...env,DATABASE_URL:other,POSTGRES_URL:url}),url);
 assert.equal(selectDatabaseUrl({...env,AIBIN_DATABASE_URL:direct,DATABASE_URL:url}),direct);
 assert.equal(selectDatabaseUrl({...env,AIBIN_DATABASE_URL:"'"+url+"'"}),url);
 assert.equal(selectDatabaseUrl({...env,AIBIN_DATABASE_URL:"psql '"+url+"'"}),url);
 assert.equal(selectDatabaseUrl({...env,AIBIN_DATABASE_URL:'AIBIN_DATABASE_URL="'+url+'"'}),url);
 assert.equal(selectDatabaseUrl({...env,NEON_DATABASE_URL:url}),url);
 const compute=url.replace('bb3qfk0l-pooler','bb3qfk0l-h3c-pooler');
 assert.equal(selectDatabaseUrl({...env,AIBIN_DATABASE_URL:compute}),compute);
 assert.throws(()=>selectDatabaseUrl({...env,AIBIN_DATABASE_URL:url.replace('bb3qfk0l-pooler','other-project-pooler')}));
 assert.throws(()=>selectDatabaseUrl({...env,AIBIN_DATABASE_URL:"psql '"+other+"'"}));
 assert.throws(()=>selectDatabaseUrl({...env,DATABASE_URL:other}));
 assert.equal(selectDatabaseUrl({...env,AIBIN_DATABASE_URL:other,POSTGRES_URL:url}),url);
 assert.equal(selectDatabaseUrl({...env,DATABASE_URL:'invalid',POSTGRES_PRISMA_URL:direct}),direct);
 assert.throws(()=>selectDatabaseUrl({...env,DATABASE_URL:url.replace('/neondb?','/different?')}));
 assert.throws(()=>selectDatabaseUrl(env));
 assert.equal(selectDatabaseUrl({DATABASE_URL:'postgres://test:example@localhost:5432/local'}),'postgres://test:example@localhost:5432/local');
});

test('database diagnostics expose only a bounded category, never connection strings or error text',()=>{
 const prod={VERCEL_ENV:'production'};
 assert.throws(()=>selectDatabaseUrl(prod),e=>databaseErrorCode(e)==='DB_CONFIG_MISSING');
 assert.throws(()=>selectDatabaseUrl({...prod,DATABASE_URL:'postgresql://example:secret@wrong.example/neondb'}),e=>databaseErrorCode(e)==='DB_CONFIG_MISMATCH');
 for(const [code,expected] of [['28P01','DB_AUTH_FAILED'],['42501','DB_PERMISSION_DENIED'],['42P01','DB_SCHEMA_UNAVAILABLE'],['DB_DRIVER_UNAVAILABLE','DB_DRIVER_UNAVAILABLE'],['ECONNREFUSED','DB_CONNECTION_FAILED']]){
  assert.equal(databaseErrorCode({code,message:'secret value'}),expected);
 }
 assert.equal(databaseErrorCode(Error('password authentication failed')), 'DB_AUTH_FAILED');
 assert.equal(databaseErrorCode(Error('postgresql://example:secret@wrong.example/neondb')), 'DB_CONNECTION_FAILED');
});

import {analyticsTag,startAnalytics} from '../assets/analytics.mjs';

const prod = {VERCEL_ENV:'production'};
const configured = {...prod, VERCEL_OBSERVABILITY_CLIENT_CONFIG:JSON.stringify({analytics:{scriptSrc:'/random-path/script.js',viewEndpoint:'/random-path/view'}})};
const fixture = (options={}) => {
  const pagePath = options.pagePath || '/agents/flight-disruption-help';
  const url = new URL(options.href || 'https://www.aibin.me'+pagePath);
  const scripts = [], added = [];
  const win = {location:url,navigator:{userAgent:'Mozilla/5.0',...options.navigator},localStorage:{getItem:()=>options.optOut??null},...options.window};
  const doc = {referrer:options.referrer||'',scripts,querySelector:()=>({dataset:{scriptSrc:'/_vercel/insights/script.js',viewEndpoint:'/_vercel/insights/view',pagePath,...options.dataset}}),createElement:()=>({dataset:{}}),head:{appendChild:s=>{scripts.push(s);added.push(s);}}};
  return {win,doc,added,hook:()=>win.vaq[0][1]};
};

test('analytics markup is production-only, public-only, same-origin and dependency-free',()=>{
  assert.equal(analyticsTag({},'/'), '');
  assert.equal(analyticsTag({VERCEL_ENV:'preview'},'/'), '');
  assert.equal(analyticsTag(prod,'/agents/example',false), '');
  for(const path of ['/privacy','/my-agents','/shared-agent','/make-agent','/newsletter','/offline','/agents/x?private=1','/bad%20path']) assert.equal(analyticsTag(prod,path),'',path);
  const markup=analyticsTag(prod,'/');
  assert.equal((markup.match(/<script\b/g)||[]).length,1);
  assert.match(markup,/data-script-src="\/_vercel\/insights\/script\.js"/);
  assert.match(analyticsTag(configured,'/'),/data-view-endpoint="\/random-path\/view"/);
  for(const value of ['not-json',JSON.stringify({analytics:{scriptSrc:'https://evil.example/script.js'}}),JSON.stringify({analytics:{scriptSrc:'//evil.example/script.js'}}),JSON.stringify({analytics:{viewEndpoint:'/../private/view'}})]) assert.equal(analyticsTag({...prod,VERCEL_OBSERVABILITY_CLIENT_CONFIG:value},'/'),'');
});

test('one official script, one automatic public view, no custom events or extra sends',()=>{
  const f=fixture({referrer:'https://www.aibin.me/agents/example'});
  assert.equal(startAnalytics(f.win,f.doc),true);
  assert.equal(f.added.length,1);
  assert.equal(f.added[0].src,'/_vercel/insights/script.js');
  assert.equal(f.added[0].dataset.viewEndpoint,'/_vercel/insights/view');
  assert.equal(f.added[0].referrerPolicy,'no-referrer');
  assert.equal(startAnalytics(f.win,f.doc),false);
  const hook=f.hook();
  const url=f.win.location.href;
  assert.equal(hook({type:'event',url}),null);
  assert.equal(hook({type:'pageview',url:url+'?secret=private'}),null);
  assert.equal(hook({type:'pageview',url:url+'#private'}),null);
  assert.deepEqual(hook({type:'pageview',url}),{type:'pageview',url});
  assert.equal(hook({type:'pageview',url}),null);
  assert.equal(f.added.length,1);
});

test('no script for opt-out, DNT, GPC, previews, sensitive URL/referrer or bots',()=>{
  for(const o of [
    {optOut:'1'}, {navigator:{doNotTrack:'1'}}, {navigator:{doNotTrack:'yes'}}, {navigator:{globalPrivacyControl:true}}, {navigator:{webdriver:true}}, {navigator:{userAgent:'HeadlessChrome'}}, {href:'https://agentshelf-preview.vercel.app/'}, {href:'http://localhost:4173/'}, {href:'https://www.aibin.me/agents/flight-disruption-help?idea=private'}, {href:'https://www.aibin.me/agents/flight-disruption-help#private'}, {pagePath:'/shared-agent'}, {pagePath:'/privacy'}, {referrer:'https://www.aibin.me/make-agent'}, {referrer:'https://www.aibin.me/?secret=private'}, {referrer:'https://example.com/private'}, {referrer:'https://example.com/?token=x'}, {dataset:{scriptSrc:'https://evil.example/script.js'}}, {dataset:{viewEndpoint:'//evil.example/view'}}, {window:{localStorage:{getItem(){throw Error('blocked');}}}}
  ]) {const f=fixture(o);assert.equal(startAnalytics(f.win,f.doc),false,JSON.stringify(o));assert.equal(f.added.length,0);assert.equal(f.win.va,undefined);}
});

test('existing collectors and privacy changes are respected',()=>{
  const a=fixture();a.doc.scripts.push({src:'https://cdn.vercel-insights.com/v1/script.js'});assert.equal(startAnalytics(a.win,a.doc),false);
  const b=fixture();b.doc.scripts.push({src:'https://www.aibin.me/_vercel/insights/script.js'});assert.equal(startAnalytics(b.win,b.doc),false);
  const c=fixture({window:{va:()=>{}}});assert.equal(startAnalytics(c.win,c.doc),false);
  const d=fixture({dataset:{scriptSrc:'/random-path/script.js',viewEndpoint:'/random-path/view'},referrer:'https://google.com/'});assert.equal(startAnalytics(d.win,d.doc),true);assert.equal(d.added[0].src,'/random-path/script.js');assert.equal(d.added[0].dataset.viewEndpoint,'/random-path/view');d.win.navigator.globalPrivacyControl=true;assert.equal(d.hook()({type:'pageview',url:d.win.location.href}),null);
  const e=fixture();assert.equal(startAnalytics(e.win,e.doc),true);e.win.localStorage.getItem=()=> '1';assert.equal(e.hook()({type:'pageview',url:e.win.location.href}),null);
});

test('built public pages have one optional loader and private pages have none',()=>{
 const paths=[['/','dist/index.html'],['/agents/flight-disruption-help','dist/agents/flight-disruption-help.html'],['/tools/product-demo-reel-maker','dist/tools/product-demo-reel-maker.html']];
 for(const [path,file] of paths){
  const html=fs.readFileSync(file,'utf8');
  const expected=analyticsTag(process.env,path);
  assert.equal((html.match(/src="\/assets\/analytics\.mjs"/g)||[]).length,expected?1:0,path);
  if(expected)assert.ok(html.includes(expected),path);
  assert.ok(!html.includes('cdn.vercel-insights.com'),path);
 }
 for(const route of ['privacy','my-agents','shared-agent','make-agent','newsletter','offline'])assert.ok(!fs.readFileSync('dist/'+route+'.html','utf8').includes('src="/assets/analytics.mjs"'),route);
 assert.ok(fs.readFileSync('dist/privacy.html','utf8').includes('Separately, optional Vercel Web Analytics'));
 assert.ok(fs.existsSync('dist/assets/analytics.mjs'));
});
