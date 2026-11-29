import {event} from './my-agents.mjs';

const $=id=>document.getElementById('reel-'+id);
const W=720,H=1280,SECONDS=30,SCENE=10,MAX_IMAGE=8*1024*1024;
const SLUG='product-demo-reel-maker';
const imgTypes=new Set(['image/png','image/jpeg','image/webp']);
const sampleFiles=['01-scout','02-custom','03-copy'];
const sampleText=[
 'Finding verified job openings takes time. Here is a faster way to start.',
 'Choose Job Opening Scout and add your role, location, and preferences.',
 'Copy your setup into your favorite AI chat. Try it free at AIBin.'
];
const steps=['THE PROBLEM','HOW IT WORKS','TRY IT NEXT'];
const formats=[
 ['video/mp4;codecs=avc1.42001f,mp4a.40.2','mp4',true],
 ['video/mp4;codecs=avc1,mp4a.40.2','mp4',true],
 ['video/webm;codecs=vp8,opus','webm',false],
 ['video/webm','webm',false],
 ['video/mp4','mp4',false]
];
const form=$('form'), canvas=$('canvas'), ctx=canvas.getContext('2d',{alpha:false});
const fileInputs=sampleFiles.map((_,i)=>$('image-'+i));
const captionInputs=sampleFiles.map((_,i)=>$('line-'+i));
const status=$('status'),progress=$('progress'),download=$('download'),video=$('result'),cancel=$('cancel');
let example=false,busy=false,aborter,exportUrl,pendingFrame=0;
const mediaFormat=()=>globalThis.MediaRecorder&&typeof canvas.captureStream==='function'&&formats.find(([mime])=>MediaRecorder.isTypeSupported(mime));
const clean=s=>s.trim().replace(/\s+/gu,' ');
function siteLabel(input){
 if(!input)return '';
 let u;
 try{u=new URL(input);}catch{throw Error('Enter a complete website URL, starting with https://.');}
 if(!['http:','https:'].includes(u.protocol)||u.username||u.password||!u.hostname)throw Error('Enter a public HTTP or HTTPS URL without a username or password.');
 // No query, fragment, password, tokenized path, or network request.
 return u.hostname.replace(/^www\./i,'').slice(0,54);
}
function words(text,max){
 const parts=[];
 for(const token of clean(text).split(' ')){
  for(let i=0;i<token.length;i+=max)parts.push(token.slice(i,i+max));
 }
 return parts;
}
function wrap(text,width){
 const lines=[];
 let line='';
 for(const token of words(text,22)){
  if(line&&ctx.measureText(line+' '+token).width>width){lines.push(line);line=token;}else line+=(line?' ':'')+token;
 }
 if(line)lines.push(line);
 return lines;
}
function round(x,y,w,h,r){
 ctx.beginPath();
 ctx.roundRect(x,y,w,h,r);
}
function copy(text,x,y,size,color,weight=700,maxWidth){
 ctx.font=weight+' '+size+'px system-ui, sans-serif';
 ctx.fillStyle=color;
 if(maxWidth)ctx.fillText(text,x,y,maxWidth);else ctx.fillText(text,x,y);
}
function paint(model={},t=0){
 const i=Math.min(2,Math.floor(t/SCENE)),phase=(t-i*SCENE)/SCENE;
 const bg=ctx.createLinearGradient(0,0,W,H);
 bg.addColorStop(0,'#eaf5fe');bg.addColorStop(.53,'#f4f6ff');bg.addColorStop(1,'#e9e7fa');
 ctx.fillStyle=bg;ctx.fillRect(0,0,W,H);
 ctx.strokeStyle='#7384ae20';ctx.lineWidth=1;
 for(let x=24;x<W;x+=36)for(let y=24;y<H;y+=36){ctx.beginPath();ctx.arc(x,y,1.1,0,2*Math.PI);ctx.stroke();}
 ctx.fillStyle='#ffffffc9';round(46,89,208,42,21);ctx.fill();
 copy(steps[i],62,116,18,'#334b8f');
 copy(model.name||'Your product',46,191,46,'#132448',800,628);
 const img=model.images?.[i];
 if(img){
  const box={x:54,y:225,w:612,h:686};
  const scale=Math.min((box.w-24)/img.width,(box.h-24)/img.height)*(.96+.032*phase);
  const w=img.width*scale,h=img.height*scale;
  const x=(W-w)/2,y=box.y+(box.h-h)/2;
  ctx.save();ctx.shadowColor='#182e6245';ctx.shadowBlur=22;ctx.shadowOffsetY=10;
  ctx.fillStyle='#fff';round(x-6,y-6,w+12,h+12,19);ctx.fill();ctx.restore();
  ctx.save();round(x,y,w,h,13);ctx.clip();ctx.drawImage(img,x,y,w,h);ctx.restore();
 }else{
  ctx.fillStyle='#fff9';round(54,250,612,632,30);ctx.fill();
  ctx.textAlign='center';copy('Add your screenshots',360,560,33,'#3e517e');ctx.textAlign='left';
 }
 ctx.fillStyle='#111b35';round(46,933,628,190,30);ctx.fill();
 const line=model.lines?.[i]||'Your captions and voiceover go here.';
 let size=33,wrapped;
 do{ctx.font='740 '+size+'px system-ui, sans-serif';wrapped=wrap(line,562);if(wrapped.length<=4)break;size-=2;}while(size>=23);
 const leading=size+8, first=1028-(wrapped.length-1)*leading/2+size*.32;
 ctx.textAlign='center';
 wrapped.forEach((part,j)=>copy(part,360,first+j*leading,size,'#fff',740));
 if(i===2&&model.site)copy(model.site,360,1178,24,'#354b83',650,604);
 ctx.textAlign='left';
 for(let j=0;j<3;j++){const x=46+j*215;ctx.fillStyle='#c9d1ed';round(x,1202,198,5,3);ctx.fill();const filled=j<i?198:j===i?198*phase:0;if(filled>0){ctx.fillStyle='#4a5fbd';round(x,1202,filled,5,3);ctx.fill();}}
}
function loadImage(src){
 return new Promise((resolve,reject)=>{
  const im=new Image();im.onload=()=>resolve(im);im.onerror=()=>reject(Error('This screenshot could not be opened. Use PNG, JPG or WebP.'));im.src=src;
 });
}
async function loadFile(file){
 if(!imgTypes.has(file.type)||file.size>MAX_IMAGE)throw Error('Use PNG, JPG, or WebP screenshots of 8 MB or less each.');
 const data=await new Promise((ok,no)=>{const reader=new FileReader();reader.onload=()=>ok(reader.result);reader.onerror=()=>no(Error('Could not read a screenshot.'));reader.readAsDataURL(file);});
 const image=await loadImage(data);
 if(image.naturalWidth*image.naturalHeight>25000000)throw Error('Use a screenshot with fewer than 25 million pixels.');
 return image;
}
async function collect(){
 const name=clean($('name').value),lines=captionInputs.map(input=>clean(input.value));
 if(!name||lines.some(x=>!x))throw Error('Enter a product name and a caption for each scene.');
 const site=siteLabel($('url').value);
 const files=fileInputs.map(input=>input.files[0]);
 const loaded=await Promise.all(files.map((f,i)=>f?loadFile(f):example?loadImage('/assets/reel-demo-'+sampleFiles[i]+'.webp'):null));
 const first=loaded.find(Boolean);
 if(!first)throw Error('Add at least one screenshot, or try the example.');
 return {name,site,lines,images:loaded.map(x=>x||first)};
}
function narrate(lines,signal){
 return new Promise((resolve,reject)=>{
  const worker=new Worker('/assets/reel-voice-worker.js');
  const end=(fn,arg)=>{clearTimeout(timer);worker.terminate();signal.removeEventListener('abort',stopped);fn(arg);};
  const stopped=()=>end(reject,Error('Render canceled.'));
  const failed=()=>end(reject,Error('The voice engine did not load. Reload or uncheck voiceover to export captions only.'));
  const timer=setTimeout(failed,18000);
  worker.onmessage=({data})=>Array.isArray(data.wav)?end(resolve,data.wav):failed();
  worker.onerror=failed;
  signal.addEventListener('abort',stopped,{once:true});
  if(signal.aborted)stopped();else worker.postMessage(lines);
 });
}
async function encodeMp4(blob,extension,withAudio,signal){
 const bytes=await blob.arrayBuffer();
 return new Promise((resolve,reject)=>{
  if(signal.aborted){reject(Error('Render canceled.'));return;}
  const worker=new Worker('/assets/reel-convert-worker.mjs',{type:'module'});
  const end=(fn,arg)=>{clearTimeout(timer);worker.terminate();signal.removeEventListener('abort',stopped);fn(arg);};
  const stopped=()=>end(reject,Error('Render canceled.'));
  const failed=()=>end(reject,Error('This device could not finish the compatible MP4.'));
  const timer=setTimeout(failed,120000);
  worker.onmessage=({data})=>{
   if(data.output){end(resolve,new Blob([data.output],{type:'video/mp4'}));return;}
   if(data.error){failed();return;}
   if(Number.isFinite(data.progress))progress.value=30*Math.max(0,Math.min(1,data.progress));
  };
  worker.onerror=failed;
  signal.addEventListener('abort',stopped,{once:true});
  worker.postMessage({bytes,extension,withAudio},[bytes]);
 });
}
async function render(model,format,audio,signal){
 const [mime,extension]=format;
 let stream, audioStream, recorder, frame;
 try{
  const voice=audio?await Promise.all((await narrate(model.lines,signal)).map(wav=>audio.decodeAudioData(wav))):[];
  if(signal.aborted)throw Error('Render canceled.');
  if(document.hidden)throw Error('Keep this tab visible while exporting.');
  paint(model);
  stream=canvas.captureStream(30);
  const combined=new MediaStream(stream.getVideoTracks());
  if(audio){
   const destination=audio.createMediaStreamDestination();
   audioStream=destination.stream;
   for(const track of audioStream.getAudioTracks())combined.addTrack(track);
   const start=audio.currentTime+.08;
   voice.forEach((buffer,i)=>{
    const source=audio.createBufferSource();
    source.buffer=buffer;
    source.playbackRate.value=Math.max(1,buffer.duration/9);
    source.connect(destination);
    source.start(start+i*SCENE+.35);
   });
  }
  recorder=new MediaRecorder(combined,{mimeType:mime,videoBitsPerSecond:2800000,audioBitsPerSecond:96000});
  const parts=[];
  const finished=new Promise((resolve,reject)=>{
   recorder.ondataavailable=({data})=>{if(data.size)parts.push(data);};
   recorder.onerror=()=>reject(Error('This browser could not encode the video. Try an up-to-date Chrome, Edge, or Safari.'));
   recorder.onstop=()=>resolve(new Blob(parts,{type:extension==='mp4'?'video/mp4':'video/webm'}));
  });
  const stop=()=>{if(recorder.state!=='inactive')recorder.stop();};
  const visible=()=>{if(document.hidden)aborter?.abort('Keep this tab visible while exporting.');};
  signal.addEventListener('abort',stop,{once:true});
  document.addEventListener('visibilitychange',visible);
  try{
   recorder.start(500);
   const start=performance.now();
   const end=setTimeout(stop,SECONDS*1000);
   const tick=now=>{const t=Math.min(SECONDS-.001,(now-start)/1000);paint(model,Math.max(0,t));progress.value=t;if(recorder.state!=='inactive')frame=requestAnimationFrame(tick);};
   frame=requestAnimationFrame(tick);
   let result;
   try{result=await finished;}finally{clearTimeout(end);}
   if(signal.aborted)throw Error(signal.reason||'Render canceled.');
   if(!result.size)throw Error('No video was recorded. Try an up-to-date browser.');
   return {result,extension};
  }finally{
   signal.removeEventListener('abort',stop);
   document.removeEventListener('visibilitychange',visible);
  }
 }finally{
  if(frame)cancelAnimationFrame(frame);
  if(recorder?.state==='recording')recorder.stop();
  stream?.getTracks().forEach(t=>t.stop());
  audioStream?.getTracks().forEach(t=>t.stop());
 }
}
function clearResult(){
 if(exportUrl)URL.revokeObjectURL(exportUrl);
 exportUrl=null;
 video.removeAttribute('src');video.hidden=true;video.load();
 download.removeAttribute('href');download.hidden=true;
 canvas.hidden=false;
}
function showPreview(){
 const request=++pendingFrame;
 if(busy)return;
 collect().then(model=>{if(request===pendingFrame&&!busy&&!exportUrl)paint(model);}).catch(()=>{if(request===pendingFrame&&!busy&&!exportUrl)paint();});
}
$('example').addEventListener('click',()=>{
 if(busy)return;
 clearResult();
 example=true;
 $('name').value='AIBin Job Opening Scout';
 $('url').value='https://www.aibin.me/';
 fileInputs.forEach((input,i)=>{input.value='';$('image-label-'+i).textContent='AIBin example screenshot';});
 captionInputs.forEach((input,i)=>{input.value=sampleText[i];});
 status.textContent='Real AIBin screenshots loaded. Change the captions or add your own images.';
 showPreview();
});
fileInputs.forEach((input,i)=>input.addEventListener('change',()=>{
 if(example){example=false;fileInputs.forEach((field,j)=>{$('image-label-'+j).textContent=field.files[0]?.name||'';});}
 else $('image-label-'+i).textContent=input.files[0]?.name||'';
 clearResult();showPreview();
}));
form.addEventListener('input',e=>{if(!busy&&e.target.type!=='file'){if(exportUrl)clearResult();showPreview();}});
cancel.addEventListener('click',()=>aborter?.abort('Render canceled.'));
download.addEventListener('click',()=>{if(exportUrl)event('tool_run',SLUG+'-download');});
form.addEventListener('submit',async e=>{
 e.preventDefault();
 if(busy)return;
 const format=mediaFormat();
 if(!format){status.textContent='Video export is not supported in this browser. Try an up-to-date Chrome, Edge, or Safari.';return;}
 let audio;
 let model;
 busy=true;pendingFrame++;clearResult();
 aborter=new AbortController();
 const editable=[...form.querySelectorAll('input,textarea,#reel-example,#reel-render')];
 editable.forEach(x=>{x.disabled=true;});
 cancel.hidden=false;progress.hidden=false;progress.value=0;
 try{
  const Audio=globalThis.AudioContext||globalThis.webkitAudioContext;
  if($('voice').checked){
   if(!Audio)throw Error('Your browser cannot export voiceover. Uncheck voiceover or use an up-to-date browser.');
   audio=new Audio();await audio.resume();
  }
  model=await collect();
  event('tool_run',SLUG+'-start');
  status.textContent='Rendering your 30-second video. Keep this tab visible.';
  let {result,extension}=await render(model,format,audio,aborter.signal);
  let compatible=format[2];
  if(!compatible){
   progress.value=0;
   status.textContent='Packaging your video as MP4 on this device. This may take another minute.';
   try{result=await encodeMp4(result,extension,!!audio,aborter.signal);extension='mp4';compatible=true;}
   catch(e){if(aborter.signal.aborted)throw e;}
  }
  exportUrl=URL.createObjectURL(result);
  download.href=exportUrl;
  download.download=(model.name.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')||'product')+'-demo.'+extension;
  download.textContent='Download '+extension.toUpperCase();download.hidden=false;
  video.src=exportUrl;video.hidden=false;canvas.hidden=true;
  progress.value=30;
  status.textContent=compatible?'Your 30-second MP4 is ready.':'The compatible MP4 encoder could not finish. Your '+extension.toUpperCase()+' download is still available.';
 }catch(error){status.textContent=aborter.signal.aborted?String(aborter.signal.reason||'Render canceled.'):(error?.message||'Could not make the video.');}
 finally{
  busy=false;cancel.hidden=true;progress.hidden=true;
  editable.forEach(x=>{x.disabled=false;});
  audio?.close().catch(()=>{});
  aborter=null;
 }
});
paint();
$('render').disabled=false;
