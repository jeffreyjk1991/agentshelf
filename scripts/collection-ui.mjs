// Shared collection design. Decorative animation is local CSS; no live execution is implied.
const glyphs={
 task:'<rect x="5" y="4" width="14" height="16" rx="2"/><path d="M9 9h6M9 13h6M9 17h4"/>',
 plan:'<rect x="4" y="4" width="6" height="6" rx="1.2"/><rect x="14" y="14" width="6" height="6" rx="1.2"/><path d="M10 7h7v7M7 10v7h7"/>',
 work:'<path d="m12 3 8 4.5v9L12 21l-8-4.5v-9zM4 7.5l8 4.5 8-4.5M12 12v9"/>',
 review:'<path d="M12 3 20 6v6c0 4-3 7-8 9-5-2-8-5-8-9V6z"/><path d="m8.5 12 2.5 2.5 4.5-5"/>',
 output:'<rect x="4" y="4" width="16" height="16" rx="3"/><path d="m8 12 3 3 5-6"/>',
 prompts:'<rect x="5" y="3" width="13" height="16" rx="2"/><path d="M9 7h5M9 11h5M9 15h3M8 22h11a2 2 0 0 0 2-2V7"/>',
 adjust:'<path d="M4 6h16M4 12h16M4 18h16"/><circle cx="9" cy="6" r="2" fill="currentColor"/><circle cx="15" cy="12" r="2" fill="currentColor"/><circle cx="10" cy="18" r="2" fill="currentColor"/>',
 chat:'<path d="M6 4h12a3 3 0 0 1 3 3v7a3 3 0 0 1-3 3h-5l-5 4v-4H6a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3z"/><path d="M7 9h10M7 13h6"/>',
 research:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 5 5M8 11l2-2 3 2"/>',
 code:'<path d="m8 6-6 6 6 6M16 6l6 6-6 6M14 4l-4 16"/>',
 support:'<path d="M4 13v-2a8 8 0 0 1 16 0v2M4 12h3v6H5a2 2 0 0 1-2-2v-2a2 2 0 0 1 1-2ZM20 12h-3v6h2a2 2 0 0 0 2-2v-2a2 2 0 0 0-1-2ZM17 18c0 2-2 3-5 3h-1"/>',
 everyday:'<rect x="4" y="5" width="16" height="15" rx="3"/><path d="M8 3v4M16 3v4M4 10h16m-12 5 2 2 5-5"/>',
 career:'<rect x="3" y="8" width="18" height="13" rx="2"/><path d="M8 8V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v3M3 13h18M10 13v2h4v-2"/>',
 creator:'<rect x="3" y="5" width="18" height="14" rx="3"/><circle cx="12" cy="12" r="4"/><path d="M16 8h2"/>'
};
export function collectionIcon(key){
 return '<svg class="collection-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">'+glyphs[key]+'</svg>';
}
export const teamStages=[['plan','Plan'],['work','Compare'],['review','Check'],['output','Report']];
export const promptStages=[['prompts','Pick'],['adjust','Edit'],['chat','Paste']];
// Concrete examples of the products' real workflows. These illustrations
// never run an AI model or claim a task has actually completed.
export const workflowExamples={
 agent:{task:'Plan a weekend trip',steps:['Trip planner','Dates & budget','Open AI chat'],result:'Trip planning prompt'},
 prompt:{task:'Practice for an interview',steps:['Job pack','Your job role','Paste in chat'],result:'Interview practice prompt'},
 tool:{task:'Split a dinner bill',steps:['Bill split','$80 + $5 tax','20% tip ÷ 4'],result:'$25.25 per person'},
 team:{task:'Compare two apps',steps:['Set goals','Compare apps','Check facts','Write report'],result:'A comparison report'},
 'research-team':{task:'Compare two apps',steps:['Make a plan','Compare apps','Check facts','Write report'],result:'A research summary'},
 'software-team':{task:'Build a budget app',steps:['Plan app','Build','Test','Final check'],result:'A reviewed app plan'},
 'customer-support-team':{task:'Reply to a late delivery',steps:['Read issue','Check rules','Write reply','Human check'],result:'A reply ready to review'}
};
export function workflowVisual({esc,kind='team',stages=kind==='team'?teamStages:promptStages,input=kind==='team'?'Your task':'Your chosen prompt',output=kind==='team'?'Reviewed result':'Ready for your AI chat',exampleKey=kind}){
 const example=workflowExamples[exampleKey];if(!example||example.steps.length!==stages.length)throw Error('Unknown illustration '+exampleKey);
 const count=stages.length===4?'four':'three';
 const summary=input+': '+example.task+' → '+stages.map((s,i)=>s[1]+': '+example.steps[i]).join(' → ')+' → '+output+': '+example.result;
 return '<figure class="collection-flow flow-'+count+' demo-'+esc(kind)+' is-playing" aria-label="'+esc(summary)+'"><div class="flow-top"><div class="flow-input"><span><small>Example only:</small><strong>'+esc(example.task)+'</strong></span></div><button type="button" class="flow-replay" aria-label="Replay workflow illustration" title="Replay example" hidden><span aria-hidden="true">↻</span></button></div><div class="flow-track" aria-hidden="true"><span></span></div><ol class="flow-steps">'+stages.map(([icon,label],i)=>'<li class="flow-step flow-step-'+(i+1)+'"><div class="flow-node"><div class="flow-node-top">'+collectionIcon(icon)+'<strong class="flow-label">'+esc(label)+'</strong></div><span class="flow-example">'+esc(example.steps[i])+'</span></div></li>').join('')+'</ol><figcaption class="flow-output">'+collectionIcon('output')+'<span><small>Result:</small><strong>'+esc(example.result)+'</strong></span></figcaption></figure>';
}
export function collectionHero({esc,kicker,title,lead,description,kind,stages,input,output,exampleKey,detail=false}){
 return '<section class="'+(detail?'toolhead ':'')+'collection-hero"><div class="collection-copy"><div class="collection-kicker"><span class="collection-dot" aria-hidden="true"></span>'+esc(kicker)+'</div><h1>'+esc(title)+'</h1><p class="collection-lead">'+esc(lead)+'</p><p class="collection-description">'+esc(description)+'</p></div>'+workflowVisual({esc,kind,stages,input,output,exampleKey})+'</section>';
}

// Shared visual language for the two individual-helper libraries.
export function agentLibraryHero(esc,count){
 return collectionHero({esc,kicker:'READY-MADE AI ASSISTANTS',title:'Ready-made AI agents',lead:'Find the right assistant for your task.',description:count+' free assistants. Pick one, add your details, and open it in your AI chat.',kind:'agent',stages:[['research','Pick'],['adjust','Edit'],['chat','Use']],input:'Your task',output:'Ready for your AI chat'});
}
export function toolLibraryHero(esc,tools,live){
 return collectionHero({esc,kicker:'USE HERE · NO CODING',title:'AI tools & everyday helpers',lead:'Pick a tool. Get a useful result.',description:tools+' tools and '+live+' live-data helpers. Get results right here, without opening another AI chat.',kind:'tool',stages:[['research','Pick'],['adjust','Enter'],['work','Split']],input:'Your question or task',output:'Result in your browser'});
}
// Decorative provider stack: no hosted AI execution or integrations are implied.
export function homeRobot(){
 const topPath='M14 39 Q9 37 15 34 L112 2 Q120 -1 128 2 L225 34 Q231 37 225 40 L128 78 Q120 81 112 78Z';
 const sidePath='M14 39 L112 78 Q120 81 128 78 L225 40 L225 43 L128 81 Q120 84 112 81 L14 42Z';
 const providers=[['gemini','Gemini',145,3],['claude','Claude',100,2],['chatgpt','ChatGPT',55,1]];
 const lower=providers.map(([id,label,y,n])=>'<g transform="translate(10 '+y+')"><g class="stack-layer stack-layer-'+n+'"><path d="'+sidePath+'" fill="#c6d4c9"/><path d="'+topPath+'" fill="#fffefa" stroke="#d9e4da" stroke-width=".8"/><g class="stack-label" transform="translate(120 53)"><image href="/assets/provider-'+id+'.svg" width="14" height="14" x="'+(id==='chatgpt'?-38:-32)+'" y="-7"/><text x="9" y="0" fill="#203b2c" font-size="14" font-weight="700" text-anchor="middle" dominant-baseline="central">'+label+'</text></g></g></g>').join('');
 return '<span class="home-stack" aria-hidden="true"><svg class="home-stack-art" viewBox="0 0 260 248" xmlns="http://www.w3.org/2000/svg" focusable="false"><defs><pattern id="aibin-stack-dots" width="13" height="13" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r=".9" fill="#769580" opacity=".25"/></pattern><linearGradient id="aibin-stack-top" x2="1" y2="1"><stop stop-color="#123b2c"/><stop offset="1" stop-color="#0b261c"/></linearGradient><filter id="aibin-stack-shadow" x="-30%" y="-40%" width="160%" height="180%"><feDropShadow dx="0" dy="5" stdDeviation="5" flood-color="#163c2a" flood-opacity=".13"/></filter></defs><rect x="9" y="74" width="242" height="158" rx="25" fill="url(#aibin-stack-dots)"/><g font-family="system-ui,sans-serif" filter="url(#aibin-stack-shadow)">'+lower+'<g transform="translate(10 10)"><g class="stack-layer stack-layer-top"><path d="'+sidePath+'" fill="#09251b"/><path d="'+topPath+'" fill="url(#aibin-stack-top)"/><g transform="translate(82.6 39) matrix(.78 -.28 .78 .28 0 0)"><image href="/assets/icon.svg" x="0" y="0" width="48" height="48"/></g><ellipse class="stack-light" cx="203" cy="37" rx="5" ry="2.7" fill="#b3ee95"/></g></g></g></svg></span>';
}
