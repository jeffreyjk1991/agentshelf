const repos=[
['langchain-ai/langchain','Agent framework','Build model-powered applications with tools and integrations.'],
['langchain-ai/langgraph','Orchestration','Stateful workflows, checkpoints and human approval.'],
['n8n-io/n8n','Automation','Connect services using visual workflows. Review its license before commercial hosting.'],
['browser-use/browser-use','Browser agents','Automate browser tasks with controlled permissions.'],
['firecrawl/firecrawl','Web data','Extract web content for AI applications. Respect site access rules.'],
['google-gemini/gemini-cli','Coding','Terminal-based AI assistance for development.'],
['openai/openai-agents-python','Agent SDK','Python agent orchestration, tools and handoffs.'],
['modelcontextprotocol/servers','MCP','Reference integrations for model context and tools.'],
['infiniflow/ragflow','Retrieval','Document ingestion and retrieval-augmented generation.'],
['NousResearch/hermes-agent','Personal agents','Explore a public agent runtime and its configuration.']
];
const workflows=[
['Pull request review','/agents/code-review-helper','Diff → risk analysis → review draft → human approval.','GitHub Actions or agent SDK'],
['Repository research','/agents/research-brief-builder','Search → collect sources → compare evidence → report.','GitHub API and retrieval'],
['Multi-agent research','/agent-teams/research-team','Planner → researchers → reviewer → synthesis.','LangGraph or agent SDK'],
['Scheduled monitoring','/automations','Schedule → fetch public data → compare → notify.','n8n or cron'],
['Document Q&A','/agents/pdf-question-helper','Ingest → retrieve passages → answer with citations.','RAG and vector search']
];
export function developerHub(esc){return '<section class="detailsection"><h2>5 technical AI automation patterns</h2><p>Curated starting points, not a measured usage ranking. Review permissions before deployment.</p><div class="intent-list">'+workflows.map(([n,p,d,t])=>'<a class="intent-row" href="'+esc(p)+'"><span><strong>'+esc(n)+'</strong><small>'+esc(d)+' · '+esc(t)+'</small></span><span aria-hidden="true">↗</span></a>').join('')+'</div></section><section class="detailsection"><h2>10 public GitHub repositories for AI developers</h2><p>Editorial selection across agent frameworks, automation, retrieval and coding. Public repositories have different licenses and setup requirements. GitHub stars indicate interest, not verified usage.</p><div class="intent-list">'+repos.map(([n,t,d])=>'<a class="intent-row" href="https://github.com/'+esc(n)+'" target="_blank" rel="noopener noreferrer"><span><strong>'+esc(n)+'</strong><small>'+esc(t)+' · '+esc(d)+'</small></span><span aria-hidden="true">↗</span></a>').join('')+'</div><p><a href="https://github.com/topics/ai-agents">Explore current AI agent repositories on GitHub</a></p></section><section class="detailsection"><h2>Technical guides</h2><div class="intent-list">'+[['/blog/what-is-mcp-for-ai-agents','Model Context Protocol'],['/blog/ai-agent-frameworks-comparison','Compare agent frameworks'],['/blog/ai-agent-security-prompt-injection','Prompt injection and agent security'],['/blog/test-ai-agent-workflows','Test agent workflows'],['/blog/deploy-ai-agent-local-or-cloud','Local vs cloud deployment']].map(([p,n])=>'<a class="intent-row" href="'+p+'">'+esc(n)+' ↗</a>').join('')+'</div></section>';}
