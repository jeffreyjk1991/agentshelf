// Shared, deterministic selection. A daily discovery is never represented as a measured ranking.
export const DAILY_LIMIT=20, POPULAR_LIMIT=12, DAILY_ZONE='America/Detroit';
export const featuredSlugs=['flight-price-watcher','professional-headshot-maker','research-brief-builder','code-review-helper','video-editing-assistant','product-deal-watcher','job-opening-scout','resume-builder','personal-ai-assistant','floor-plan-to-3d-model','passport-photo-maker','social-caption-writer','email-organization','grocery-deal-scout','content-calendar','family-vacation-planner','seo-auditor','study-schedule','meeting-action-extractor','social-media-auto-posting-agent','gta-6-best-settings-fixes','coupon-deal-research','weekly-meal-planner','daily-news-brief','seo-content-gap','job-offer-compare','long-video-to-shorts-editor','photo-enhancer','spreadsheet-insight-analyst','local-restaurant-discovery','code-review-helper','debt-payoff-planner','long-document-reader','cover-letter-writer','flight-disruption-help','weekend-activity-finder','seo-article-rewriter','video-storyboard'];
const dateFormat=new Intl.DateTimeFormat('en-US',{timeZone:DAILY_ZONE,year:'numeric',month:'2-digit',day:'2-digit'});
export function dailyDateKey(now=new Date()){const p=Object.fromEntries(dateFormat.formatToParts(now).map(x=>[x.type,x.value]));return p.year+'-'+p.month+'-'+p.day;}
export const escapeDeck=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export function validDeckItem(a){return !!a&&typeof a.slug==='string'&&/^[a-z0-9-]{1,80}$/.test(a.slug)&&typeof a.name==='string'&&typeof a.summary==='string'&&typeof a.category==='string'&&['assistant','scheduled'].includes(a.kind)&&a.path===(a.kind==='scheduled'?'/automations/':'/agents/')+a.slug;}
export function selectDailyAgents(items,ranked=[],day=dailyDateKey()){
 const all=new Map(items.filter(validDeckItem).map(a=>[a.slug,a])),selected=[],seen=new Set();
 const add=(slug,feature)=>{if(all.has(slug)&&!seen.has(slug)&&selected.length<DAILY_LIMIT){seen.add(slug);selected.push({...all.get(slug),feature});}};
 const rows=ranked.filter(a=>a&&typeof a.slug==='string'&&all.has(a.slug)&&Number.isSafeInteger(a.actions)&&a.actions>0).sort((a,b)=>(b.yesterdayActions||0)-(a.yesterdayActions||0)||b.actions-a.actions||a.slug.localeCompare(b.slug));
 for(const a of rows){if(selected.length>=POPULAR_LIMIT)break;add(a.slug,'popular');}
 const pool=[...new Set(featuredSlugs.filter(s=>all.has(s)))],rest=[...all.keys()].filter(s=>!pool.includes(s)).sort();
 const index=Math.floor(Date.parse(day+'T00:00:00Z')/86400000);const rotate=arr=>{const start=arr.length?((index*7%arr.length)+arr.length)%arr.length:0;return [...arr.slice(start),...arr.slice(0,start)];};
 for(const slug of [...rotate(pool),...rotate(rest)])add(slug,'daily');
 return selected;
}
const artPaths={
 travel:'<path d="M13 34 83 13 67 43l15 19-9 5-20-16-18 10-5 15-8 4 1-23-13-13z" fill="currentColor" fill-opacity=".19"/><path d="M13 34 83 13 67 43l15 19-9 5-20-16-18 10-5 15-8 4 1-23-13-13z"/><path d="m23 57 60-44M35 61l18-10"/>',
 photo:'<rect x="15" y="26" width="70" height="53" rx="8" fill="currentColor" fill-opacity=".11"/><path d="M29 26 36 16h27l8 10"/><circle cx="50" cy="52" r="19"/><circle cx="50" cy="52" r="12" fill="currentColor" fill-opacity=".2"/><path d="M74 34h4"/>',
 code:'<rect x="11" y="17" width="78" height="67" rx="8" fill="currentColor" fill-opacity=".08"/><path d="M11 31h78M20 24h2m6 0h2m6 0h2M38 44 25 56l13 12m24-24 13 12-13 12M55 40 45 72"/>',
 video:'<rect x="13" y="30" width="74" height="53" rx="7" fill="currentColor" fill-opacity=".1"/><path d="m13 30 70-17 4 16-70 17zM29 26l11 14m8-19 11 14m8-19 11 14M43 48l20 11-20 12z"/>',
 shopping:'<path d="M18 35h64l-5 46H23z" fill="currentColor" fill-opacity=".13"/><path d="M34 40V28a16 16 0 0 1 32 0v12M30 70h40"/>',
 career:'<rect x="12" y="31" width="76" height="49" rx="7" fill="currentColor" fill-opacity=".1"/><path d="M36 31V21h28v10M12 50h76M43 48h14v10H43z"/>',
 research:'<rect x="13" y="11" width="57" height="73" rx="6" fill="currentColor" fill-opacity=".08"/><path d="M25 27h33M25 38h23M25 49h14M25 60h11"/><circle cx="66" cy="60" r="18" fill="#0b0b0c"/><path d="m79 73 14 14"/>',
 money:'<path d="M15 82V18M15 82h73M27 71V52h14v19M48 71V36h14v35M69 71V19h14v52"/><path d="m25 37 22-16 14 4 22-12"/>',
 gaming:'<path d="M28 31h44c8 0 13 8 17 20l5 17c3 11-7 16-14 10L65 65H35L20 78C13 84 3 79 6 68l5-17c4-12 9-20 17-20z" fill="currentColor" fill-opacity=".1"/><path d="M27 40v20M17 50h20"/><circle cx="73" cy="46" r="3"/><circle cx="80" cy="55" r="3"/>',
 work:'<rect x="20" y="18" width="61" height="67" rx="6" fill="currentColor" fill-opacity=".1"/><path d="M35 18v-5h30v5M31 36l5 5 8-9m5 6h19M31 53l5 5 8-9m5 6h19M31 70l5 5 8-9m5 6h19"/>',
 home:'<path d="m10 42 40-31 40 31M20 35v47h60V35M42 82V59h16v23M32 44h13v10H32zM56 44h13v10H56z" fill="currentColor" fill-opacity=".07"/>',
 creative:'<path d="m50 7 8 33 34 10-34 9-8 34-9-34L7 50l34-10z" fill="currentColor" fill-opacity=".16"/><path d="M78 13v16m-8-8h16M20 72v15m-8-8h16"/>'
};
function artKey(a){const s=(a.category+' '+a.slug).toLowerCase();if(/flight|travel|vacation|getaway/.test(s))return 'travel';if(/photo|headshot|passport|image/.test(s))return 'photo';if(/video|reel|storyboard/.test(s))return 'video';if(/coding|developer|code|sql/.test(s))return 'code';if(/shopping|grocery|deal|coupon/.test(s))return 'shopping';if(/career|job|resume|cover-letter/.test(s))return 'career';if(/money|finance|debt|tax|spending/.test(s))return 'money';if(/gaming|gta/.test(s))return 'gaming';if(/research|seo|news|document/.test(s))return 'research';if(/home|floor-plan/.test(s))return 'home';if(/creative|social|content|writing/.test(s))return 'creative';return 'work';}
export function deckArt(a,decorative=true){return '<svg class="'+(decorative?'deck-art':'deck-icon')+'" viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="'+(decorative?'1.7':'3.4')+'" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">'+(decorative?'<ellipse cx="50" cy="50" rx="46" ry="33" stroke-width=".7" opacity=".35" transform="rotate(-28 50 50)"/><ellipse cx="50" cy="50" rx="46" ry="37" stroke-width=".6" opacity=".22" transform="rotate(28 50 50)"/>':'')+artPaths[artKey(a)]+'</svg>';}
const providers={chatgpt:'ChatGPT',claude:'Claude',gemini:'Gemini'};
export function deckCard(a,i,active=0){
 const esc=escapeDeck,offset=((i-active+10+20)%20)-10,visible=Math.abs(offset)<=3,mode=a.kind==='scheduled'?'Recurring agent':'AI agent',provider=providers[a.provider]||'your AI chat';
 if(!validDeckItem(a))return '';
 return '<article class="daily-card" data-deck-slug="'+esc(a.slug)+'" data-deck-offset="'+offset+'"'+(!visible?' hidden':'')+' aria-label="'+esc(a.name)+', '+(i+1)+' of 20"><div class="deck-artwork" aria-hidden="true">'+deckArt(a)+'</div><div class="deck-content"><div class="deck-meta">'+deckArt(a,false)+'<span>'+esc(mode)+'</span></div><h3>'+esc(a.name)+'</h3><p class="deck-summary">'+esc(a.summary)+'</p><div class="deck-actions"'+(offset!==0?' hidden':'')+'><a class="deck-use" href="'+esc(a.path)+'#assistant">Use agent <span aria-hidden="true">→</span></a><a class="deck-preview" href="'+esc(a.path)+'">Preview <span aria-hidden="true">↗</span></a></div><div class="deck-details"'+(offset!==0?' hidden':'')+'><span>'+esc(provider)+'</span><span>'+esc(a.category)+'</span><span>'+ (a.feature==='popular'?'Popular pick':'Daily discovery')+'</span></div></div><button class="deck-select" type="button" aria-label="Feature '+esc(a.name)+'"'+(offset===0?' hidden':'')+'></button></article>';
}
