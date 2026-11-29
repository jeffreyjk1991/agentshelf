import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {reelPath} from '../scripts/reel-maker.mjs';
const read=f=>readFileSync('dist/'+f,'utf8');
const config=JSON.parse(readFileSync('vercel.json','utf8'));
test('the free reel maker is directly discoverable from Video, Tools and the production sitemap',()=>{
 const reel=read(reelPath.slice(1)+'.html');
 for(const from of ['categories/video.html','tools.html'])assert.ok(read(from).includes('href="'+reelPath+'"'));
 assert.match(reel,/Free Reel &amp; TikTok Product Demo Maker/);
 assert.match(reel,/"@type":"WebApplication"/);
 assert.match(reel,/"price":"0"/);
 assert.match(reel,/id="reel-result" controls playsinline/);
 if(reel.includes('content="index,follow"')){
  assert.ok(reel.includes('rel="canonical" href="https://www.aibin.me'+reelPath+'"'));
  assert.ok(read('sitemap.xml').includes('https://www.aibin.me'+reelPath+'</loc>'));
 }
 for(const file of ['reel-voice-worker.js','reel-convert-worker.mjs','reel-ffmpeg-core.wasm','reel-voice-en.json','reel-demo-01-scout.webp'])assert.ok(existsSync('dist/assets/'+file),file);
});
test('WASM compilation is allowed only for the fixed encoder worker route',()=>{
 const worker='/assets/reel-convert-worker.mjs';
 const cspOf=route=>config.headers.filter(rule=>new RegExp('^'+rule.source+'$').test(route)).flatMap(rule=>rule.headers).filter(h=>h.key==='Content-Security-Policy').map(h=>h.value);
 for(const route of ['/',reelPath,reelPath+'.html','/privacy','/assets/reel-voice-worker.js','/assets/reel-ffmpeg-core.wasm']){
  const result=cspOf(route);assert.equal(result.length,1,route);assert.doesNotMatch(result[0],/wasm-unsafe-eval|unsafe-inline/);
 }
 assert.equal(cspOf(worker).length,1);
 assert.match(cspOf(worker)[0],/script-src 'self' 'wasm-unsafe-eval'/);
 assert.match(cspOf(worker)[0],/worker-src 'none'/);
 assert.match(cspOf(reelPath)[0],/media-src 'self' blob:/);
});
