import {readFileSync,copyFileSync,mkdirSync,writeFileSync} from 'node:fs';
import {CHATS} from '../assets/chat-fit.mjs';
export const reelPath='/tools/product-demo-reel-maker';
export const reelTool={name:'Free Product Demo Reel Maker',category:'Video',summary:'Create a free prompt for a 30-second product demo in your own AI chat, or make an MP4 from screenshots in your browser.'};
export function reelCard(){
return `<a class="agent mini-card everyday-card" data-agent data-title="Free Product Demo Reel Maker" data-name="Free product demo reel maker TikTok video Instagram reels YouTube Shorts screenshot voiceover prompt" data-category="Video" data-mode="tool" href="${reelPath}"><span class="agenticon" aria-hidden="true">▶</span><div class="mini-copy"><span class="agent-title">Product Demo Reel Maker</span><span class="mini-description">Create a tailored Reel or TikTok prompt for your AI chat, or export a screenshot-based MP4.</span><span class="mode-label">Free · Use here</span></div><span class="chevron" aria-hidden="true">›</span></a>`;
}
export function addReelPage(page){
const stages=[
 ['Hook','Start with the problem your product solves.'],
 ['Show the product','Show one clear action in the real interface.'],
 ['Next step','Tell viewers what to do next.']
];
page(reelPath,'Free Reel & TikTok Maker for Product Demos | AIBin',
'Generate a free 30-second product demo prompt for Instagram Reels, TikTok or YouTube Shorts. Copy it into your own AI chat or export a screenshot-based MP4.',
`<article class="simple-page tool-page reel-maker"><a class="back-link" href="/categories/video">← Video</a>
<section class="toolhead"><span class="agenticon large" aria-hidden="true">▶</span><div><p class="eyebrow">FREE VIDEO TOOL</p><h1>Free Reel &amp; TikTok Product Demo Maker</h1><p class="lead">Tell us what you’re showing. Copy a tailored 30-second video prompt into the AI chat you already use.</p></div></section>
<section class="reel-prompt-builder" aria-label="Create a free video prompt">
<form id="reel-prompt-form" class="form clean-form" method="post">
<h2>Create your video prompt</h2>
<div class="reel-prompt-fields">
<label>Product name<input name="product" maxlength="80" required placeholder="e.g. AIBin"></label>
<label>Platform<select name="platform"><option>Instagram Reels</option><option>TikTok</option><option>YouTube Shorts</option></select></label>
<label class="reel-span">What does it do?<textarea name="benefit" rows="2" maxlength="360" required placeholder="e.g. Helps job seekers shortlist relevant openings."></textarea></label>
<label>Who is it for? <small>(optional)</small><input name="audience" maxlength="120" placeholder="e.g. New grads"></label>
<label>Tone<select name="style"><option>Clear and practical</option><option>Fast and punchy</option><option>Warm and conversational</option></select></label>
<label>Public website <small>(optional)</small><input name="url" type="url" maxlength="300" placeholder="https://example.com"></label>
<label>What should viewers do? <small>(optional)</small><input name="cta" maxlength="100" placeholder="e.g. Try it free"></label>
</div>
<div><button class="btn primary" type="submit" disabled>Generate free prompt</button></div>
<p class="muted reel-note">No signup. AIBin assembles the prompt in your browser; it doesn’t send your details to a chat.</p>
<noscript><p>Enable JavaScript to build a prompt locally.</p></noscript></form>
<p class="muted reel-note" id="reel-prompt-status" role="status"></p>
<section class="form clean-form" id="reel-prompt-result" hidden aria-label="Your video prompt">
<label for="reel-prompt-text">Your video prompt<textarea id="reel-prompt-text" rows="8" readonly></textarea></label>
<div class="reel-prompt-links"><button class="btn primary" type="button" id="reel-copy-prompt">Copy prompt</button>${Object.values(CHATS).map(c=>`<a class="btn secondary small" target="_blank" rel="noopener noreferrer" href="${c.url}">Open ${c.name} ↗</a>`).join('')}</div>
<p class="muted reel-note">Paste the prompt into your chat and attach real screenshots or a screen recording there. If your chat can’t make video, the prompt asks for a timecoded editing plan instead. Generation depends on the provider and plan.</p>
</section></section>
<details class="quiet-details reel-mp4"><summary>Or make a free MP4 here from screenshots</summary>
<div class="reel-layout"><form id="reel-form" class="form clean-form" method="post">
<div class="reel-actions"><h2>Make your reel</h2><button id="reel-example" class="btn secondary small" type="button">Try AIBin’s example</button></div>
<label for="reel-name">Product name<input id="reel-name" name="name" required maxlength="38" placeholder="e.g. My shop"></label>
<label for="reel-url">Website URL <small>(optional, used in the final frame)</small><input id="reel-url" name="url" type="url" maxlength="300" placeholder="https://example.com"></label>
<p class="muted reel-note">Add at least one screenshot. Reuse it across scenes or add up to three. Your URL is not fetched or screen-scraped.</p>
${stages.map(([title,hint],i)=>`<fieldset><legend>${i+1}. ${title}</legend><label for="reel-image-${i}">Screenshot ${i===0?'':'(optional)'}<input type="file" accept="image/png,image/jpeg,image/webp" id="reel-image-${i}"></label><span id="reel-image-label-${i}" class="muted reel-file"></span><label for="reel-line-${i}">Caption and voiceover<textarea id="reel-line-${i}" rows="3" maxlength="100" required placeholder="${hint}"></textarea></label></fieldset>`).join('')}
<label class="reel-voice"><input type="checkbox" id="reel-voice" checked> Add English synthetic voiceover</label>
<div class="reel-actions"><button class="btn primary" id="reel-render" type="submit" disabled>Make my free reel</button><button class="btn secondary" type="button" id="reel-cancel" hidden>Cancel render</button></div><progress id="reel-progress" max="30" value="0" hidden aria-label="Export progress"></progress><p id="reel-status" role="status" class="muted">No sign-up. Screenshots and text stay in this browser.</p>
<noscript><p>Enable JavaScript to render a video on your device.</p></noscript></form>
<section class="reel-output" aria-label="Reel preview"><div class="reel-actions"><h2>Vertical preview</h2><span class="mode-label">9:16 · 30s</span></div><canvas id="reel-canvas" width="720" height="1280" aria-label="Preview of the product demo"></canvas>
<a class="btn primary" id="reel-download" hidden>Download video</a>
<video id="reel-result" controls playsinline preload="metadata" hidden aria-label="Generated product demo video"></video>
<p class="muted reel-note">Keep this tab open while rendering. Exports as MP4 on supported browsers. Some devices may need a little extra time to encode.</p></section></div></details>
<section class="detailsection"><h2>Make a 30-second product demo for Reels, TikTok or Shorts</h2><p>Build a tailored prompt for a hook, real product walkthrough, captions, voiceover and call to action. Paste it into your own chat. For a simple video without a chat, open the optional MP4 maker and add screenshots and one short line per scene.</p><h2>Is the reel maker free?</h2><p>AIBin’s prompt builder and browser export are free without an account. The browser export adds no watermark. Your own AI chat or video app may have paid plans or limits.</p><h2>Can I turn a website into a TikTok?</h2><p>Use screenshots or a recording of your actual product in your AI chat. The optional browser MP4 uses screenshots you select here; the website field adds the domain to the closing frame, not an automatic recording.</p><p><a href="/categories/video">Explore more free video tools and prompts</a> · <a href="/agents/long-video-to-shorts-editor">Turn an existing long video into short clips</a></p><p class="fine-print"><a href="/assets/reel-speech-license.txt">Offline audio and video engine licenses</a></p></section></article>
<link rel="stylesheet" href="/assets/reel-maker.css"><script type="module" src="/assets/reel-prompt.mjs"></script><script type="module" src="/assets/reel-maker.mjs"></script>`,{tool:reelTool});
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
