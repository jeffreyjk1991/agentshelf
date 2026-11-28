import {normalizeProfile,instructions,exportFiles,skillFiles,zipFiles} from './personal-ai-core.mjs';
import {event,copy} from './my-agents.mjs';
const form=document.querySelector('#personal-form');
if(form){
const $=id=>document.getElementById(id),key='aibin:personal-ai:v1',status=$('personal-status'),result=$('personal-result'),output=$('personal-output');
const urls={chatgpt:'https://chatgpt.com/',claude:'https://claude.ai/',gemini:'https://gemini.google.com/',openclaw:'https://docs.openclaw.ai/concepts/agent-workspace'};
let current=null;
const say=t=>status.textContent=t;
function read(){const d=new FormData(form);return normalizeProfile({version:1,name:d.get('name'),topics:d.getAll('topics'),preferences:d.get('preferences'),boundaries:d.get('boundaries'),style:d.get('style'),provider:d.get('provider')});}
function fill(p){p=normalizeProfile(p);for(const k of ['name','preferences','boundaries','style','provider'])form.elements.namedItem(k).value=p[k];for(const el of form.querySelectorAll('[name=topics]'))el.checked=p.topics.includes(el.value);}
function render(){current=read();output.value=instructions(current);$('personal-open').href=urls[current.provider];result.hidden=false;}
function dl(blob,name){const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);event('download','personal-ai-profile');}
form.addEventListener('submit',e=>{e.preventDefault();try{render();event('create','personal-ai-profile');say('Your assistant is ready.');}catch(err){say(err.message);}});
form.addEventListener('input',()=>{if(current){try{render();}catch{result.hidden=true;current=null;}}});
$('personal-copy').onclick=async()=>{try{render();if(await copy(output.value)){event('copy','personal-ai-profile');say('Instructions copied.');}else{output.select();say('Select and copy the instructions manually.');}}catch(err){say(err.message);}};
$('personal-download').onclick=()=>{try{render();dl(zipFiles(exportFiles(current)),'aibin-personal-ai.zip');say('AI kit downloaded.');}catch(err){say(err.message);}};
$('personal-skill').onclick=()=>{try{render();dl(zipFiles(skillFiles(current)),'aibin-personal-ai-skill.zip');say('Skill ZIP downloaded.');}catch(err){say(err.message);}};
$('personal-save').onclick=()=>{try{render();localStorage.setItem(key,JSON.stringify(current));event('save','personal-ai-profile');say('Saved on this device.');}catch{say('Unable to save on this device.');}};
$('personal-open').onclick=()=>event('open_chat','personal-ai-profile');
$('personal-import').onchange=async e=>{try{const f=e.target.files[0];if(!f)return;if(f.size>25000)throw Error('Profile is too large.');fill(JSON.parse(await f.text()));render();say('Profile imported. Review your preferences.');}catch(err){say(err.message);}finally{e.target.value='';}};
$('personal-reset').onclick=()=>{form.reset();current=null;output.value='';result.hidden=true;try{localStorage.removeItem(key);}catch{}say('Profile cleared.');};
try{const saved=localStorage.getItem(key);if(saved){fill(JSON.parse(saved));render();say('Saved profile loaded.');}}catch{}
}
