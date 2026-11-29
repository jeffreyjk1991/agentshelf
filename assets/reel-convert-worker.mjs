import createFFmpegCore from './reel-ffmpeg-core.js';
const wasmURL=new URL('./reel-ffmpeg-core.wasm',import.meta.url).href;
self.onmessage=async({data:{bytes,extension,withAudio}})=>{
 try{
  if(!(bytes instanceof ArrayBuffer)||bytes.byteLength>32*1024*1024||!['webm','mp4'].includes(extension))throw Error('Invalid video.');
  const core=await createFFmpegCore({mainScriptUrlOrBlob:import.meta.url+'#'+btoa(JSON.stringify({wasmURL}))});
  core.setProgress(({progress})=>self.postMessage({progress}));
  const input='input.'+extension;
  core.FS.writeFile(input,new Uint8Array(bytes));
  core.exec('-i',input,'-map','0:v:0','-vf','tpad=stop_mode=clone:stop_duration=1,format=yuv420p','-r','24','-c:v','libx264','-threads','1','-preset','ultrafast','-crf','24',
   ...(withAudio?['-map','0:a:0','-af','apad','-c:a','aac','-b:a','96k']:['-an']),
   '-t','30','-movflags','+faststart','reel.mp4');
  if(core.ret!==0)throw Error('Encoder could not make MP4.');
  const output=core.FS.readFile('reel.mp4').slice();
  self.postMessage({output},[output.buffer]);
 }catch{self.postMessage({error:true});}
};
