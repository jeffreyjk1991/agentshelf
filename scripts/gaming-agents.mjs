const profiles=[
  {
    "slug": "gta-6-map-guide",
    "heading": "Find GTA 6 locations and compare the Vice City maps",
    "example": "Share a screenshot of your in-game map or name a landmark. The agent checks map references and gives a spoiler-safe route or collectible checklist.",
    "faq": "Is the GTA 6 map the same as the original Vice City map?",
    "answer": "GTA VI returns to Vice City within Leonida. Compare the documented maps rather than assuming identical streets, invented coordinates or a precise map-size multiplier.",
    "sources": [
      [
        "https://www.rockstargames.com/VI",
        "Rockstar official game site and map"
      ],
      [
        "https://www.rockstargames.com/newswire/article/39akk424a9oo53/grand-theft-auto-vi-now-available",
        "Rockstar launch announcement"
      ]
    ]
  },
  {
    "slug": "gta-6-mission-walkthrough",
    "heading": "Stuck in GTA 6? Get the next step without spoilers",
    "example": "Tell the agent which mission or objective last appeared. It checks progression requirements and known issues, then suggests the smallest reversible next step.",
    "faq": "What if GTA 6 missions are not showing up?",
    "answer": "It may be a progression requirement or a bug. Rockstar documented fixes for story-related phone calls in its November 23 launch update. Check your installed version, current objective and relevant support guidance first.",
    "sources": [
      [
        "https://support.rockstargames.com/articles/sN5pEdFYZdlvijKXd6xpJ/grand-theft-auto-vi-launch-updates-ps5-xbox-series-x-or-s",
        "Rockstar November 23 launch updates"
      ],
      [
        "https://www.powerpyx.com/gta-6-tips-tricks/",
        "PowerPyx beginner tips"
      ]
    ]
  },
  {
    "slug": "gta-6-cheats-money-guide",
    "heading": "Check GTA 6 cheat codes, money tips and trophy requirements",
    "example": "Ask about an in-game unlock or trophy. The agent checks the requirements, whether your chapter qualifies and whether a cheat would affect saving or achievements.",
    "faq": "Can I use GTA 6 cheats during the story?",
    "answer": "Launch guides report that cheats require story completion and individual unlocks, and disable saving and achievements when active. Recheck the current game version before entering codes.",
    "sources": [
      [
        "https://www.powerpyx.com/gta-6-all-cheats",
        "PowerPyx cheat guide"
      ],
      [
        "https://www.powerpyx.com/gta-6-tips-tricks/",
        "PowerPyx beginner tips"
      ],
      [
        "https://en.trendomap.com/trend/gta-6-cheat-codes",
        "Trendomap launch-week cheat-code search interest"
      ]
    ]
  },
  {
    "slug": "gta-6-best-settings-fixes",
    "heading": "Fix GTA 6 crashes and find the best console settings",
    "example": "Provide your console model, current game version and exact error or screenshot. The agent checks official patch notes, prioritizes reversible fixes and recommends verified settings for your display.",
    "faq": "Does GTA 6 have a 60 FPS performance mode?",
    "answer": "Launch technical coverage reported no separate performance mode on consoles. Check current patch notes and your console settings before assuming this remains true.",
    "sources": [
      [
        "https://support.rockstargames.com/articles/sN5pEdFYZdlvijKXd6xpJ/grand-theft-auto-vi-launch-updates-ps5-xbox-series-x-or-s",
        "Rockstar launch updates"
      ],
      [
        "https://support.rockstargames.com/VI",
        "Rockstar GTA VI support"
      ],
      [
        "https://outputlag.com/guides/gta-6-best-settings-controls/",
        "Output Lag launch settings guide"
      ]
    ]
  },
  {
    "slug": "gta-6-price-pc-online-guide",
    "heading": "Check GTA 6 prices, PC availability and online news",
    "example": "Enter your region and platform. The agent checks official sellers, edition contents and current PC or online announcements, clearly separating confirmed dates from speculation.",
    "faq": "Is GTA 6 available on PC?",
    "answer": "Rockstar announced the November 19, 2026 release for PS5 and Xbox Series X|S. Verify later PC announcements directly with Rockstar rather than relying on rumored dates.",
    "sources": [
      [
        "https://support.rockstargames.com/articles/4QfG4FmZCf5W1gS8jy4UVT/grand-theft-auto-vi-platform-editions-and-versions",
        "Rockstar platforms and editions"
      ],
      [
        "https://www.rockstargames.com/VI",
        "Rockstar official GTA VI website"
      ],
      [
        "https://www.rockstargames.com/newswire/article/39akk424a9oo53/grand-theft-auto-vi-now-available",
        "Rockstar launch announcement"
      ]
    ]
  }
];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ext=(url,label)=>'<a href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">'+esc(label)+'</a>';
export function gamingExample(slug){
 const p=profiles.find(x=>x.slug===slug);if(!p)return '';
 return '<section class="related-section"><h2>'+esc(p.heading)+'</h2><p>'+esc(p.example)+'</p><h3>How to use this gaming agent</h3><ol><li>Open the free instructions in your preferred AI chat.</li><li>Describe your platform and goal, or attach a screenshot of the game if supported.</li><li>Ask for a spoiler-free, source-checked answer. Review the result against your actual game version.</li></ol><details class="quiet-details"><summary>'+esc(p.faq)+'</summary><p>'+esc(p.answer)+'</p></details><h3>Useful GTA VI references</h3><ul>'+p.sources.map(([url,label])=>'<li>'+ext(url,label)+'</li>').join('')+'</ul><p class="muted">Source references reviewed November 28, 2026. This is an independent prompt, not an official Rockstar product, a game integration or a real-time game-data feed. Your chat needs browsing or supplied sources to verify changing facts.</p><p><a href="/categories/gaming">Explore all gaming AI agents →</a></p></section>';
}
export function gamingIntro(){return '<section class="related-section"><h2>Free GTA 6 AI guides for players</h2><p>Grand Theft Auto VI launched on November 19, 2026 for PS5 and Xbox Series X|S. Choose a free prompt for map exploration, mission hints, cheats and trophies, console settings or buying and release questions. Each assistant is designed to consult current sources rather than invent gameplay details.</p><p>Our November 2026 topic selection draws on '+ext("https://www.seodata.dev/blog/gta-6-search-trends",'seodata.dev public search-demand research')+', '+ext("https://en.trendomap.com/trend/gta-6-cheat-codes",'launch-week cheat-code search trends')+', current game guides and '+ext("https://support.rockstargames.com/VI",'Rockstar support')+'. A November 20 Google Trends analysis reported sharp increases in searches about autosaving, chapter counts and download time. '+ext('https://www.meinesim.com/en-us/gta-6-live/','See the launch-week search analysis')+'. Search interest before launch is not a guarantee of future rankings. These five topics are editorial choices, not a verified ranking of global search volume.</p></section>';}
export const gamingDiscovery=base=>'\n- [Gaming AI agents and GTA VI guides]('+base+'/categories/gaming): free source-aware prompts for map exploration, missions, cheats, settings and current game availability.\n';
