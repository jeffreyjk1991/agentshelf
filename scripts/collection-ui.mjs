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
// Spatial homepage illustration: decorative, self-contained SVG and local provider artwork.
export function homeRobot(){
 const providers=[['chatgpt','ChatGPT',78],['claude','Claude',226],['gemini','Gemini',374]];
 const tiles=providers.map(([id,name,x])=>'<g transform="translate('+x+' 224)"><g class="spatial-tile" filter="url(#spatial-depth)"><use href="#spatial-platform"/><image href="/assets/provider-'+id+'.svg" x="43" y="7" width="22" height="22"/><text x="54" y="48" font-size="17" font-weight="700" text-anchor="middle" fill="#202220">'+name+'</text></g></g>').join('');
 return `<span class="home-robot" aria-hidden="true"><svg class="home-robot-art" viewBox="30 0 500 320" xmlns="http://www.w3.org/2000/svg" focusable="false" font-family="system-ui,sans-serif">
 <defs>
 <radialGradient id="spatial-ambient"><stop stop-color="#d6d6da" stop-opacity=".4"/><stop offset=".5" stop-color="#ffffff" stop-opacity=".19"/><stop offset="1" stop-color="#ffffff" stop-opacity="0"/></radialGradient>
 <radialGradient id="spatial-emerald"><stop stop-color="#08795a" stop-opacity=".3"/><stop offset="1" stop-color="#08795a" stop-opacity="0"/></radialGradient>
 <radialGradient id="spatial-orb" cx="29%" cy="18%" r="86%"><stop stop-color="#ffffff"/><stop offset=".17" stop-color="#ffffff"/><stop offset=".42" stop-color="#87878d"/><stop offset=".73" stop-color="#45454a"/><stop offset=".91" stop-color="#45454a"/><stop offset="1" stop-color="#d6d6da"/></radialGradient>
 <linearGradient id="spatial-shell" x1=".15" y1="0" x2=".8" y2="1"><stop stop-color="#ffffff"/><stop offset=".4" stop-color="#ffffff"/><stop offset=".8" stop-color="#d6d6da"/><stop offset="1" stop-color="#87878d"/></linearGradient>
 <linearGradient id="spatial-visor" x2=".85" y2="1"><stop stop-color="#45454a"/><stop offset=".42" stop-color="#202220"/><stop offset="1" stop-color="#45454a"/></linearGradient>
 <linearGradient id="spatial-glass" x2=".8" y2="1"><stop stop-color="#fff"/><stop offset=".48" stop-color="#eeeeef"/><stop offset="1" stop-color="#ffffff"/></linearGradient>
 <linearGradient id="spatial-beam" x2="0" y2="1"><stop stop-color="#87878d" stop-opacity="0"/><stop offset="1" stop-color="#08795a" stop-opacity=".3"/></linearGradient>
 <linearGradient id="spatial-trail"><stop stop-color="#08795a" stop-opacity="0"/><stop offset=".6" stop-color="#08795a" stop-opacity=".9"/><stop offset="1" stop-color="#08795a"/></linearGradient>
 <filter id="spatial-blur"><feGaussianBlur stdDeviation="10"/></filter><filter id="spatial-lum"><feGaussianBlur stdDeviation="3"/></filter>
 <filter id="spatial-depth" x="-40%" y="-50%" width="180%" height="220%"><feDropShadow dx="0" dy="8" stdDeviation="7" flood-color="#45454a" flood-opacity=".2"/></filter>
 <filter id="spatial-robotdepth" x="-45%" y="-45%" width="190%" height="210%"><feDropShadow dx="0" dy="5" stdDeviation="5" flood-color="#202220" flood-opacity=".38"/></filter>
 <clipPath id="spatial-orbclip"><circle cx="280" cy="118" r="73"/></clipPath>
 <g id="spatial-platform"><rect y="7" width="108" height="62" rx="12" fill="#d6d6da" stroke="#d6d6da" stroke-width=".7"/><rect width="108" height="62" rx="12" fill="url(#spatial-glass)" stroke="#d6d6da"/><rect x="3" y="3" width="102" height="56" rx="10" fill="none" stroke="white" stroke-opacity=".9"/><path d="M12 66H96" stroke="#08795a" stroke-width="1.5" stroke-linecap="round"/></g>
 </defs>
 <ellipse class="spatial-glow" cx="280" cy="142" rx="240" ry="150" fill="url(#spatial-ambient)"/><ellipse class="spatial-glow" cx="366" cy="76" rx="105" ry="75" fill="url(#spatial-emerald)"/>
 <ellipse cx="280" cy="288" rx="188" ry="15" fill="#87878d" opacity=".17" filter="url(#spatial-blur)"/>
 <g fill="none" stroke="#87878d" stroke-width=".8" opacity=".2"><ellipse cx="280" cy="282" rx="209" ry="25"/><ellipse cx="280" cy="282" rx="185" ry="17"/><ellipse cx="280" cy="282" rx="157" ry="11"/></g>
 <g class="spatial-glow"><path d="M242 159L103 225H161L266 170Z" fill="url(#spatial-beam)"/><path d="M265 164L252 225H308L295 164Z" fill="url(#spatial-beam)"/><path d="M294 170L399 225H457L318 159Z" fill="url(#spatial-beam)"/></g>
 <g class="spatial-float">
 <ellipse cx="280" cy="192" rx="87" ry="13" fill="#87878d" opacity=".17" filter="url(#spatial-blur)"/>
 <ellipse cx="280" cy="118" rx="115" ry="41" transform="rotate(-20 280 118)" fill="none" stroke="#87878d" stroke-width="1" opacity=".38"/>
 <ellipse cx="280" cy="118" rx="115" ry="41" transform="rotate(24 280 118)" fill="none" stroke="#87878d" stroke-width="1" opacity=".4"/>
 <circle cx="280" cy="118" r="81" fill="#d6d6da" opacity=".26" filter="url(#spatial-blur)"/>
 <circle cx="280" cy="118" r="73" fill="url(#spatial-orb)" stroke="#ffffff" stroke-width="1.7" filter="url(#spatial-robotdepth)"/>
 <g clip-path="url(#spatial-orbclip)"><ellipse cx="247" cy="72" rx="57" ry="21" transform="rotate(-27 247 72)" fill="#ffffff" opacity=".39" filter="url(#spatial-lum)"/><ellipse cx="307" cy="169" rx="50" ry="14" fill="#08795a" opacity=".27" filter="url(#spatial-lum)"/><path d="M218 88Q233 51 273 45" stroke="#fff" stroke-opacity=".87" stroke-width="2.5" fill="none" stroke-linecap="round"/><path d="M319 171Q342 154 350 129" stroke="#ffffff" stroke-opacity=".7" stroke-width="1.6" fill="none" stroke-linecap="round"/></g>
 <g filter="url(#spatial-robotdepth)"><path d="M280 81V67" stroke="#d6d6da" stroke-width="4" stroke-linecap="round"/><circle cx="280" cy="64" r="9" fill="#08795a" opacity=".7" filter="url(#spatial-lum)"/><circle cx="280" cy="64" r="4.5" fill="#08795a"/><rect x="225" y="103" width="13" height="24" rx="6.5" fill="#d6d6da"/><rect x="322" y="103" width="13" height="24" rx="6.5" fill="#87878d"/><rect x="233" y="79" width="94" height="80" rx="29" fill="url(#spatial-shell)" stroke="#ffffff" stroke-width="1.3"/><path d="M247 94Q255 85 272 85H291" stroke="white" stroke-opacity=".8" stroke-width="2" fill="none" stroke-linecap="round"/><rect x="242" y="96" width="76" height="38" rx="16" fill="url(#spatial-visor)" stroke="#45454a"/><g class="spatial-eyes"><rect x="255" y="107" width="13" height="14" rx="6" fill="#08795a" opacity=".65" filter="url(#spatial-lum)"/><rect x="292" y="107" width="13" height="14" rx="6" fill="#08795a" opacity=".65" filter="url(#spatial-lum)"/><rect x="258" y="109" width="8" height="10" rx="4" fill="#08795a"/><rect x="295" y="109" width="8" height="10" rx="4" fill="#08795a"/></g><path d="M272 145Q280 149 288 145" stroke="#45454a" stroke-width="2.5" fill="none" stroke-linecap="round"/></g>
 <path d="M174 156C212 181 313 146 386 93" fill="none" stroke="url(#spatial-trail)" stroke-width="2.5" stroke-linecap="round"/>
 <g class="spatial-orbit"><circle cx="280" cy="18" r="8" fill="#08795a" opacity=".58" filter="url(#spatial-lum)"/><circle cx="280" cy="18" r="3.8" fill="#08795a"/></g>
 <path class="spatial-glow" d="M394 60v12M388 66h12" stroke="#08795a" stroke-width="1.9" stroke-linecap="round"/>
 </g>${tiles}</svg></span>`;
}
