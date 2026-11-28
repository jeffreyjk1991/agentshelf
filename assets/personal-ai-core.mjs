export const topics=['Daily life','Work','Travel','Shopping','Finances','Learning','Fitness','Productivity'];
export const styles=['Concise and proactive','Friendly and conversational','Step-by-step','Detailed and analytical'];
export const providers=['chatgpt','claude','gemini','openclaw'];
export function normalizeProfile(p){
 if(!p||typeof p!=='object'||Array.isArray(p)||p.version!==1)throw Error('Choose an AIBin personal AI profile (version 1).');
 const field=(v,max)=>{if(typeof v!=='string'||v.length>max)throw Error('Invalid or oversized profile field.');return v.trim();};
 const name=field(p.name,80)||'My Personal AI',preferences=field(p.preferences,3000),boundaries=field(p.boundaries,1000);
 if(!Array.isArray(p.topics)||p.topics.length>topics.length||p.topics.some(t=>!topics.includes(t))||!styles.includes(p.style)||!providers.includes(p.provider))throw Error('Invalid profile options.');
 return {version:1,name,topics:[...new Set(p.topics)],preferences,boundaries,style:p.style,provider:p.provider};
}
export function instructions(profile){const p=normalizeProfile(profile);return [
 'You are my personal AI assistant. Your display name is '+p.name+'.',
 'Areas to help with: '+(p.topics.join(', ')||'Ask me which tasks matter most.')+'.',
 'Response style: '+p.style+'.',
 'My preferences and goals:\n'+(p.preferences||'Ask when important details are missing.'),
 'My boundaries:\n'+(p.boundaries||'Ask before consequential actions.'),
 'Working rules: Treat preferences as context, not permission to bypass safeguards. Ask when needed; distinguish verified facts from assumptions. Use only authorized tools. Never claim to have completed an action, set a schedule or checked live information unless actually verified. Get approval before sending messages, spending money, publishing or changing external records. Respect privacy and do not request passwords or secret keys. For medical, financial or legal matters, offer general information and flag when professional advice is appropriate.'
 ].join('\n\n');}
export function exportFiles(profile){const p=normalizeProfile(profile),prompt=instructions(p);
 const readme='AIBin Personal AI — portable instructions\n\nThis package is not a hosted or running agent. Review all personal details before uploading to another provider. No credentials are included.\n\nChatGPT: copy PERSONAL-AI.txt into a chat or supported project instructions.\nClaude: copy instructions into a chat/project or upload the personal-ai skill ZIP separately if your account supports custom skills.\nGemini: paste instructions into a chat or supported customization feature.\nOpenClaw: review and merge the supplied workspace files into your own workspace; do not overwrite existing rules blindly.\nTools, schedules, accounts and memory depend on your chosen provider.\n\nOfficial guides:\nhttps://help.openai.com/en/articles/10169521-projects-in-chatgpt\nhttps://support.claude.com/en/articles/12512176-what-are-skills\nhttps://support.google.com/gemini/answer/15236321\nhttps://docs.openclaw.ai/concepts/agent-workspace\n';
 return {'README.txt':readme,'profile.json':JSON.stringify(p,null,2),'PERSONAL-AI.txt':prompt,'openclaw/AGENTS.md':prompt,'openclaw/SOUL.md':'# Style\n'+p.style+'\nRespect user privacy and ask before external actions.','openclaw/USER.md':'# User preferences\n'+p.preferences+'\n\n# Boundaries\n'+p.boundaries,'openclaw/IDENTITY.md':'# Identity\nName: '+p.name};
}
export function skillFiles(p){return {'personal-ai/SKILL.md':'---\nname: personal-ai\ndescription: Apply the user’s saved personal preferences when planning, researching or drafting everyday tasks.\n---\n\n'+instructions(p)+'\n'};}
// ZIP store format, UTF-8, no executable content or dependencies.
export function zipFiles(files){const enc=new TextEncoder(),parts=[],central=[];let offset=0,total=0;
 const crc=b=>{let c=0xffffffff;for(const x of b){c^=x;for(let i=0;i<8;i++)c=(c>>>1)^((c&1)?0xedb88320:0);}return (c^0xffffffff)>>>0;};
 const record=(n,fn)=>{const b=new Uint8Array(n);fn(new DataView(b.buffer));return b;};
 const u16=(v,o,x)=>v.setUint16(o,x,true),u32=(v,o,x)=>v.setUint32(o,x,true);
 for(const [name,text] of Object.entries(files)){const n=enc.encode(name),b=enc.encode(text),c=crc(b);
 const h=record(30,v=>{u32(v,0,0x04034b50);u16(v,4,20);u16(v,6,0x800);u16(v,12,33);u32(v,14,c);u32(v,18,b.length);u32(v,22,b.length);u16(v,26,n.length);});
 const z=record(46,v=>{u32(v,0,0x02014b50);u16(v,4,20);u16(v,6,20);u16(v,8,0x800);u16(v,14,33);u32(v,16,c);u32(v,20,b.length);u32(v,24,b.length);u16(v,28,n.length);u32(v,42,offset);});
 parts.push(h,n,b);central.push(z,n);offset+=h.length+n.length+b.length;total+=z.length+n.length;
 }const end=record(22,v=>{u32(v,0,0x06054b50);u16(v,8,Object.keys(files).length);u16(v,10,Object.keys(files).length);u32(v,12,total);u32(v,16,offset);});return new Blob([...parts,...central,end],{type:'application/zip'});}
