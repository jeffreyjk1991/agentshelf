// November 28, 2026 baseline: Google URL inspections confirmed selected core pages
// are indexed; the directory and comparison guide were unknown. No settled query
// impressions existed, so these are intent/discovery improvements, not keyword wins.
const metadata={
 '/':['Free AI Agent Marketplace & No-Code Builder | AIBin','Explore free AI agent templates, browser tools and prompt packs for ChatGPT, Claude and Gemini. Build your own AI helper without coding.'],
 '/make-agent':['Free AI Agent Builder – Create an Agent Without Coding | AIBin','Describe your task in plain English. Create free reusable AI instructions for ChatGPT, Claude or Gemini without an AIBin account.'],
 '/ai-agent-directory':['Free AI Agent Directory – Agents, Prompts & Tools | AIBin','Browse free AI helpers for jobs, travel, shopping, work and more. Choose a chat template, browser tool, or recurring task instructions.'],
 '/ai-marketplace-platforms':['AI Marketplace Platforms Compared | AIBin','Compare free AI agent marketplaces, prompt libraries, GitHub, Hugging Face, AWS and GPT Store. Find the right kind of AI tool for your task.'],
 '/automations/job-opening-scout':['AI Job Search Agent – Free Job Alert Template | AIBin','Find relevant job openings with reusable AI instructions. Customize your role, location and schedule; use a compatible AI chat and verify employer links.'],
 '/automations/flight-price-watcher':['AI Flight Price Tracker – Free Alert Template | AIBin','Create a flight price alert request for your route, dates and budget. Copy the free instructions into a chat that supports scheduled tasks.'],
 '/agents/professional-headshot-maker':['AI Professional Headshot Prompt – Free Template | AIBin','Get a free headshot editing prompt for an image-capable AI chat. Customize lighting, framing and background while preserving your identity.'],
 '/agents/passport-photo-maker':['AI Passport Photo Prompt – Free Photo Guide | AIBin','Prepare an existing photo with country-specific framing and dimensions. Use the free editing brief and verify official passport photo requirements.'],
 '/tools/price-compare':['Compare Total Prices Online – Free Calculator | AIBin','Compare two offers including taxes, shipping and discounts. Calculate the lower total in your browser, free and without an account.'],
 '/blog/ai-agent-for-job-search':['AI Agents for Job Search: Daily Shortlist | AIBin','Learn how to use a free AI job search template, verify employer links and build a daily shortlist without automatic applications.'],
 '/blog/ai-agent-for-flight-deals':['AI Agents for Flight Deals & Fare Alerts | AIBin','Compare flight costs, baggage and fare rules with AI. Learn how to set fare alerts and verify prices before booking.'],
 '/blog/chatgpt-vs-claude-ai-agents':['ChatGPT vs Claude for AI Agents | AIBin','Compare AI agent workflows in ChatGPT and Claude, including research, files, tools, reusable instructions and coding. Choose based on your task.']
};
export function discoveryMetadata(url,title,description){return metadata[url]||[title,description];}

const connections={
 '/make-agent':[
  ['/ai-agent-directory','Browse the free AI agent directory','Find a ready-made helper before building from scratch.'],
  ['/ai-marketplace-platforms','Compare AI marketplace platforms','Understand the difference between chat templates, hosted tools and source code.']
 ],
 '/open-source':[
  ['/ai-agent-directory','Complete AI agent directory','Browse chat instructions, browser tools and recurring task templates together.'],
  ['/ai-marketplace-platforms','Compare AI marketplace platforms','Choose between a no-code catalog, a model hub and a developer marketplace.']
 ],
 '/blog':[
  ['/ai-agent-directory','Find an AI agent for your task','Choose from ready-to-use free resources.'],
  ['/ai-marketplace-platforms','Compare AI marketplace platforms','See which type of marketplace fits your needs.']
 ],
 '/blog/ai-agent-marketplace-guide':[
  ['/ai-marketplace-platforms','Compare eight AI marketplace platforms','See their intended audiences, execution types and official documentation.']
 ],
 '/blog/ai-agent-for-job-search':[
  ['/ai-agent-directory','Explore AI agents for other everyday tasks','Find job-search, shopping, travel and document helpers.']
 ],
 '/automations/flight-price-watcher':[
  ['/blog/ai-agent-for-flight-deals','How to use AI for flight deals','Compare alert services, fare conditions and total travel costs.']
 ],
 '/agents/professional-headshot-maker':[
  ['/blog/ai-agent-for-professional-headshots','How to use AI for a professional headshot','Learn how to prepare a photo, request a realistic edit and review the result.']
 ],
 '/blog/chatgpt-vs-claude-ai-agents':[
  ['/ai-agents-for-chatgpt','AI agents for ChatGPT','Explore examples and supported setup instructions.'],
  ['/ai-agents-for-claude','AI agents for Claude','Choose a reusable assistant or project workflow.']
 ]
};
export function discoveryLinks(url,esc){
 const items=connections[url];if(!items)return '';
 return '<section class="simple-page related-section seo-discovery-links" aria-label="Explore related AI resources"><h2>Explore related AI resources</h2><div class="intent-list">'+items.map(([href,label,detail])=>'<a class="intent-row" href="'+esc(href)+'"><span><strong>'+esc(label)+'</strong><small>'+esc(detail)+'</small></span><span aria-hidden="true">↗</span></a>').join('')+'</div></section>';
}
export function organizationSchema(base){
 return {'@type':'Organization','@id':base+'/#organization',name:'AIBin',url:base+'/',logo:{'@type':'ImageObject',url:base+'/assets/icon-512.png',width:512,height:512}};
}
export function completeOrganizations(value,base){
 if(Array.isArray(value)){for(const item of value)completeOrganizations(item,base);return value;}
 if(!value||typeof value!=='object')return value;
 if(value['@type']==='Organization'&&value.name==='AIBin')Object.assign(value,organizationSchema(base));
 for(const v of Object.values(value))completeOrganizations(v,base);
 return value;
}
const parents=[
 ['/blog/','/blog','AI agent blog'],['/automations/','/automations','Recurring agents'],['/agents/','/open-source','AI agents'],['/tools/','/tools','AI tools'],['/live-agents/','/live-agents','Live data workflows'],['/agent-teams/','/agent-teams','Agent teams'],['/how-to/','/how-to','Everyday AI guides']
];
export function breadcrumbs(base,url,title){
 const parent=parents.find(([prefix])=>url.startsWith(prefix));
 const items=[{name:'AIBin',item:base+'/'}];
 if(parent)items.push({name:parent[2],item:base+parent[1]});
 items.push({name:title.split(' | ')[0],item:base+url});
 return {'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:items.map((a,i)=>({'@type':'ListItem',position:i+1,...a}))};
}
