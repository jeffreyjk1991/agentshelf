import {selectDailyAgents,dailyDateKey,deckCard,escapeDeck} from '../assets/daily-carousel-core.mjs';
import {recommendedChat} from '../assets/chat-fit.mjs';
export function renderDailyCarousel({fs,out,assistants,automations}){
 const items=[...assistants.map(a=>({slug:a.slug,name:a.name,summary:a.summary,category:a.category,kind:'assistant',provider:recommendedChat(a.slug),path:'/agents/'+a.slug})),...automations.map(a=>({slug:a.slug,name:a.name,summary:a.summary,category:a.category,kind:'scheduled',provider:a.provider||'chatgpt',path:'/automations/'+a.slug}))];
 fs.writeFileSync(out+'/daily-agents.json',JSON.stringify({items}));
 const day=dailyDateKey(),list=selectDailyAgents(items,[],day);
 if(list.length!==20)throw Error('Daily carousel requires twenty valid public agents');
 return '<section id="daily-deck" class="daily-deck" aria-label="Featured AI agents" aria-roledescription="carousel" data-day="'+escapeDeck(day)+'"><div class="deck-stage" id="deck-stage" aria-live="off">'+list.map((a,i)=>deckCard(a,i)).join('')+'</div><div class="deck-controls" aria-label="Carousel controls" hidden><button type="button" class="deck-arrow deck-prev" aria-label="Previous agent">‹</button><div class="deck-dots" aria-label="Jump to a group of agents">'+Array.from({length:5},(_,i)=>'<button type="button" data-deck-jump="'+i*4+'" aria-label="Agents '+(i*4+1)+' to '+(i*4+4)+'"'+(i===0?' aria-current="true"':'')+'></button>').join('')+'</div><button type="button" class="deck-arrow deck-next" aria-label="Next agent">›</button></div><span class="visually-hidden" id="deck-status" role="status" aria-live="polite"></span><noscript><p class="deck-noscript"><a href="/open-source">Browse all agents →</a></p></noscript></section>';
}
