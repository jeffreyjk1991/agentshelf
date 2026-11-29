import {readFileSync,copyFileSync,mkdirSync,writeFileSync} from 'node:fs';
export const reelPath='/tools/product-demo-reel-maker';
export const reelTool={name:'Free Product Demo Reel Maker',category:'Video',summary:'Turn real website screenshots into a 30-second vertical product demo with captions and English voiceover.'};
export function reelCard(){
return `<a class="agent mini-card everyday-card" data-agent data-title="Free Product Demo Reel Maker" data-name="Free product demo reel maker TikTok video Instagram reels YouTube Shorts screenshot voiceover" data-category="Video" data-mode="tool" href="${reelPath}"><span class="agenticon" aria-hidden="true">▶</span><div class="mini-copy"><span class="agent-title">Product Demo Reel Maker</span><span class="mini-description">Real screenshots → 30-second vertical demo with captions and voiceover.</span><span class="mode-label">Free · Use here</span></div><span class="chevron" aria-hidden="true">›</span></a>`;
}
export function addReelPage(page){
const stages=[
 ['Hook','Start with the problem your product solves.'],
 ['Show the product','Show one clear action in the real interface.'],
 ['Next step','Tell viewers what to do next.']
];
page(reelPath,'Free Reel & TikTok Maker for Product Demos | AIBin',
'Make a free 30-second product demo for Instagram Reels, TikTok or YouTube Shorts from real website screenshots. Add captions and AI voiceover. No signup.',
`<article class="simple-page tool-page reel-maker"><a class="back-link" href="/categories/video">← Video</a>
<section class="toolhead"><span class="agenticon large" aria-hidden="true">▶</span><div><p class="eyebrow">FREE VIDEO TOOL</p><h1>Free Reel &amp; TikTok Product Demo Maker</h1><p class="lead">Turn real screenshots into a 30-second vertical demo with captions and AI voiceover.</p></div></section>
<div class="reel-layout"><form id="reel-form" class="form clean-form" method="post">
<div class="reel-actions"><h2>Make your reel</h2><button id="reel-example" class="btn secondary small" type="button">Try AIBin’s example</button></div>
<label for="reel-name">Product name<input id="reel-name" name="name" required maxlength="38" placeholder="e.g. My shop"></label>
<label for="reel-url">Website URL <small>(optional, used in the final frame)</small><input id="reel-url" name="url" type="url" maxlength="300" placeholder="https://example.com"></label>
<p class="muted reel-note">Add at least one screenshot. Reuse it across scenes or add up to three. Your URL is not fetched or screen-scraped.</p>
${stages.map(([title,hint],i)=>`<fieldset><legend>${i+1}. ${title}</legend><label for="reel-image-${i}">Screenshot ${i===0?'':'(optional)'}<input type="file" accept="image/png,image/jpeg,image/webp" id="reel-image-${i}"></label><span id="reel-image-label-${i}" class="muted reel-file"></span><label for="reel-line-${i}">Caption and voiceover<textarea id="reel-line-${i}" rows="3" maxlength="100" required placeholder="${hint}"></textarea></label></fieldset>`).join('')}
<label class="reel-voice"><input type="checkbox" id="reel-voice" checked> Add English AI voiceover</label>
<div class="reel-actions"><button class="btn primary" id="reel-render" type="submit" disabled>Make my free reel</button><button class="btn secondary" type="button" id="reel-cancel" hidden>Cancel render</button></div><progress id="reel-progress" max="30" value="0" hidden aria-label="Export progress"></progress><p id="reel-status" role="status" class="muted">No sign-up. Screenshots and text stay in this browser.</p>
<noscript><p>Enable JavaScript to render a video on your device.</p></noscript></form>
<section class="reel-output" aria-label="Reel preview"><div class="reel-actions"><h2>Vertical preview</h2><span class="mode-label">9:16 · 30s</span></div><canvas id="reel-canvas" width="720" height="1280" aria-label="Preview of the product demo"></canvas>
<a class="btn primary" id="reel-download" hidden>Download video</a>
<video id="reel-result" controls playsinline preload="metadata" hidden aria-label="Generated product demo video"></video>
<p class="muted reel-note">Keep this tab open while rendering. Exports as MP4 on supported browsers. Some devices may need a little extra time to encode.</p></section></div>
<section class="detailsection"><h2>Make a 30-second product demo for Reels, TikTok or Shorts</h2><p>Show what your app really looks like. Capture the starting screen, the key action and its result. Give each scene one short line. The maker animates your screenshots, adds on-screen captions, and reads those lines in an English synthetic voice.</p><h2>Is the reel maker free?</h2><p>Yes. There is no account, usage fee or added watermark. You can download the video, then upload it to the platform you use.</p><h2>Can I turn a website into a TikTok?</h2><p>Take screenshots of your actual website, then add them here. The optional URL adds your site to the closing frame. Only the browser works on your screenshots, narration and video.</p><p><a href="/categories/video">Explore more free video tools and prompts</a> · <a href="/agents/long-video-to-shorts-editor">Turn an existing long video into short clips</a></p><p class="fine-print"><a href="/assets/reel-speech-license.txt">Offline audio and video engine licenses</a></p></section></article>
<link rel="stylesheet" href="/assets/reel-maker.css"><script type="module" src="/assets/reel-maker.mjs"></script>`,{tool:reelTool});
}
// Keep the independently licensed synthesizer isolated in a web worker.
export function writeReelVoice(out){
  const p='node_modules/mespeak/';
  const engine=readFileSync(p+'src/ESpeak.js','utf8');
  const synth=readFileSync(p+'src/index.js','utf8');
  mkdirSync(out+'/assets',{recursive:true});
  const wrap=(body,args)=>`(function(${args}){\n${body}\n})`;
  writeFileSync(out+'/assets/reel-voice-worker.js',`'use strict';
const engineModule={exports:{}};
${wrap(engine,'module')}(engineModule);
const voiceModule={exports:{}};
${wrap(synth,'module,require')}(voiceModule,(id)=>{if(id==='./ESpeak.js')return engineModule.exports;throw Error('Unknown voice dependency');});
const speech=voiceModule.exports;
const ready=Promise.all(['/assets/reel-voice-config.json','/assets/reel-voice-en.json'].map(async url=>{const r=await fetch(url);if(!r.ok)throw Error('Voice asset missing');return r.json();})).then(([config,voice])=>{speech.loadConfig(config);speech.loadVoice(voice);});
self.onmessage=async({data})=>{try{await ready;if(!Array.isArray(data)||data.length!==3||data.some(x=>typeof x!=='string'||x.length>100))throw Error('Invalid narration');const wav=data.map(text=>speech.speak(text,{rawdata:true,speed:168}));if(wav.some(x=>!(x instanceof ArrayBuffer)||x.byteLength<46))throw Error('Voice could not be generated');self.postMessage({wav},wav);}catch{self.postMessage({error:true});}};
`);
 copyFileSync(p+'src/mespeak_config.json',out+'/assets/reel-voice-config.json');
 copyFileSync(p+'voices/en/en-us.json',out+'/assets/reel-voice-en.json');
 const ff='node_modules/@ffmpeg/core/dist/esm/ffmpeg-core';
 copyFileSync(ff+'.js',out+'/assets/reel-ffmpeg-core.js');
 copyFileSync(ff+'.wasm',out+'/assets/reel-ffmpeg-core.wasm');
}
