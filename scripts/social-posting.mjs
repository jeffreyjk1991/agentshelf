const profiles=[
  {
    "key": "instagram",
    "name": "Instagram",
    "icon": "◎",
    "focus": "Reels, carousels, feed photos and Stories",
    "need": "Obtain approved photos or videos, captions, alt text and the correct post, reel or story type. Confirm professional account eligibility; Instagram personal accounts require notification publishing. Music, stickers or other unsupported native features need manual completion.",
    "example": "A bakery shares a behind-the-scenes Reel, a three-photo pastry carousel and a Story reminder.",
    "query": [
      "Instagram auto posting AI",
      "AI Instagram scheduler",
      "automate Instagram Reels and posts",
      "ChatGPT Buffer Instagram automation"
    ],
    "url": "https://support.buffer.com/articles/scheduling-instagram-posts-reels-stories-and-notifications-3XA98S9Q5p",
    "faq": "Can Instagram Reels and Stories publish automatically?",
    "answer": "Eligible business or creator accounts can automatically publish supported media. Personal profiles and unsupported native features require a mobile notification and manual completion.",
    "slug": "instagram-auto-posting-agent"
  },
  {
    "key": "facebook",
    "name": "Facebook",
    "icon": "f",
    "focus": "Page updates, links, photos, Reels and Stories",
    "need": "Confirm an authorized Facebook Page and the post, reel or story type. Facebook Groups require notification publishing; personal Facebook profiles cannot connect. Obtain any required media and use only approved links or event details.",
    "example": "A neighborhood bookstore schedules a new-arrivals photo, a reading recommendation and a verified event announcement.",
    "query": [
      "Facebook auto posting agent",
      "AI Facebook Page scheduler",
      "automate Facebook posts",
      "ChatGPT Buffer Facebook automation"
    ],
    "faq": "Can I auto-post to Facebook Groups or personal profiles?",
    "answer": "Groups use reminder-based publishing; personal profiles are not supported by Buffer. Eligible Pages can publish supported content automatically.",
    "slug": "facebook-auto-posting-agent"
  },
  {
    "key": "linkedin",
    "name": "LinkedIn",
    "icon": "in",
    "focus": "Professional posts, company updates and document posts",
    "need": "Confirm the correct LinkedIn profile or Page and permissions. Use verified professional examples; obtain approval for names, company claims and any attached images or PDF documents. Respect the account's current content limits.",
    "example": "A freelance designer schedules a project lesson, a useful industry observation and a portfolio document with permission.",
    "query": [
      "LinkedIn auto posting AI",
      "AI LinkedIn post scheduler",
      "automate LinkedIn posts",
      "ChatGPT Buffer LinkedIn automation"
    ],
    "faq": "Can I schedule posts to a LinkedIn company Page?",
    "answer": "Yes, with the appropriate Page permissions and a connected channel. Confirm the account, document or media support, and posting limits before scheduling.",
    "slug": "linkedin-auto-posting-agent"
  },
  {
    "key": "tiktok",
    "name": "TikTok",
    "icon": "♪",
    "focus": "Short videos, photo posts, hooks and captions",
    "need": "Require an approved, finished video or supported image asset; a script alone cannot publish. Check aspect ratio, duration, audio rights and synthetic media disclosure. Use notification publishing when native sounds, editing or unsupported features are needed.",
    "example": "A fitness studio prepares a 20-second warm-up clip and a photo sequence with simple, accurate captions.",
    "query": [
      "TikTok auto posting AI",
      "AI TikTok scheduler",
      "automate TikTok videos",
      "ChatGPT Buffer TikTok automation"
    ],
    "faq": "Can AI automatically post TikTok videos?",
    "answer": "A compatible account and finished media are needed. Buffer can schedule eligible posts; native sounds or other unsupported options may need a reminder and manual posting.",
    "slug": "tiktok-auto-posting-agent"
  },
  {
    "key": "youtube-shorts",
    "name": "YouTube Shorts",
    "icon": "▶",
    "focus": "Short-form video scheduling, titles and descriptions",
    "need": "Require a finished approved vertical or square video suitable for a Short, up to three minutes. Confirm title, category, visibility, audience setting, rights and AI disclosure. Use a notification for native sounds if needed; do not promise long-form video publishing.",
    "example": "A cooking creator prepares three vertical 30-second recipe clips with accurate titles and descriptions.",
    "query": [
      "YouTube Shorts auto posting AI",
      "AI YouTube Shorts scheduler",
      "automate YouTube Shorts uploads",
      "ChatGPT Buffer YouTube Shorts"
    ],
    "url": "https://support.buffer.com/en-us/articles/using-youtube-shorts-with-buffer-Jl8iR6jIck",
    "faq": "Does this agent generate and upload YouTube videos from text alone?",
    "answer": "No. Supply finished video files and approve their metadata. The workflow focuses on Shorts, not a guarantee of long-form upload support.",
    "slug": "youtube-shorts-auto-posting-agent"
  },
  {
    "key": "pinterest",
    "name": "Pinterest",
    "icon": "P",
    "focus": "Image Pins, searchable descriptions and destination links",
    "need": "Require an approved image asset and an existing board selected from the connected account. Draft a descriptive title, alt text and relevant keywords; verify the destination URL. Do not invent boards, links or product claims.",
    "example": "A home decor shop schedules three original room photos on relevant boards, each linking to the correct product or guide.",
    "query": [
      "Pinterest auto posting AI",
      "AI Pinterest Pin scheduler",
      "automate Pinterest pins",
      "ChatGPT Buffer Pinterest automation"
    ],
    "faq": "What do I need to schedule Pins?",
    "answer": "A connected Pinterest account, a suitable approved image, the correct board and an accurate destination link when relevant.",
    "slug": "pinterest-auto-posting-agent"
  },
  {
    "key": "threads",
    "name": "Threads",
    "icon": "@",
    "focus": "Conversational posts, short updates and multi-part threads",
    "need": "Write natural, original conversation starters and optional multi-part posts, respecting the current character limits. Verify thread order, links and topic fields where supported. No automated replies, mass mentions or unsolicited engagement.",
    "example": "A travel newsletter schedules a short packing tip, a thoughtful question and a three-part itinerary thread.",
    "query": [
      "Threads auto posting AI",
      "AI Threads scheduler",
      "automate Threads posts",
      "ChatGPT Buffer Threads automation"
    ],
    "faq": "Can this schedule multi-part Threads posts?",
    "answer": "Where the current connected tools support threads, yes. Review the sequence and attachments before approval; avoid treating replies or engagement as automated tasks.",
    "slug": "threads-auto-posting-agent"
  },
  {
    "key": "bluesky",
    "name": "Bluesky",
    "icon": "✦",
    "focus": "Original short posts, threads and link cards",
    "need": "Keep each post within current Bluesky limits, using threads only when useful. Verify link cards, accessible image descriptions and final thread sequence. Avoid repetitive messages, unsolicited mentions, automated follows or replies.",
    "example": "An independent illustrator schedules a new work preview, a creative process tip and an approved portfolio link.",
    "query": [
      "Bluesky auto posting AI",
      "AI Bluesky post scheduler",
      "automate Bluesky posts",
      "ChatGPT Buffer Bluesky automation"
    ],
    "faq": "Can I schedule Bluesky posts with links?",
    "answer": "Yes, for a connected channel. Check the text, link preview and any images using the currently supported posting format.",
    "slug": "bluesky-auto-posting-agent"
  },
  {
    "key": "mastodon",
    "name": "Mastodon",
    "icon": "m",
    "focus": "Fediverse updates, threads and content warnings",
    "need": "Confirm the exact Mastodon instance and its current rules, character limits and automation expectations. Use relevant content warnings and alt text. Do not automate follows, unsolicited mentions, replies or mass cross-posting.",
    "example": "An open-source maintainer schedules release notes, a documentation tip and a community-friendly project update.",
    "query": [
      "Mastodon auto posting AI",
      "AI Mastodon scheduler",
      "automate Mastodon posts",
      "ChatGPT Buffer Mastodon automation"
    ],
    "faq": "Will this work on any Mastodon server?",
    "answer": "It depends on the instance and its rules. Confirm that the account can connect to Buffer, and review the server's automation and content policies.",
    "slug": "mastodon-auto-posting-agent"
  },
  {
    "key": "google-business-profile",
    "name": "Google Business Profile",
    "icon": "G",
    "focus": "Local business updates, verified offers and events",
    "need": "Confirm the verified business location and authorization. Choose an update, event or offer; verify dates, terms, prices and any call-to-action URL. Require eligible approved media where relevant. Never generate fake reviews, misleading offers or keyword-stuffed updates.",
    "example": "A local cafe schedules a new menu update, a confirmed weekend event and a time-limited offer with verified terms.",
    "query": [
      "Google Business Profile auto posting AI",
      "AI Google Business post scheduler",
      "automate Google Business updates",
      "ChatGPT Buffer Google Business Profile"
    ],
    "faq": "Can I automate Google Business Profile offers and events?",
    "answer": "Eligible connected locations can schedule supported posts. Confirm all dates, terms, links and business details before approval.",
    "slug": "google-business-profile-auto-posting-agent"
  },
  {
    "key": "substack-notes",
    "name": "Substack Notes",
    "icon": "≋",
    "focus": "Short Notes, newsletter excerpts and article links",
    "need": "Create original top-level Notes, using approved text or a supported attachment. Do not promise scheduling newsletters, long-form issues, replies or restacks through Buffer. Review carefully because published Notes cannot be edited via Buffer.",
    "example": "A personal finance writer schedules a short budgeting lesson, a genuine excerpt from an existing article and a link to that article.",
    "query": [
      "Substack Notes auto posting AI",
      "AI Substack Notes scheduler",
      "automate Substack Notes",
      "ChatGPT Buffer Substack automation"
    ],
    "url": "https://support.buffer.com/articles/using-substack-with-buffer-lDbUYyIq4R",
    "faq": "Can Buffer automatically publish Substack newsletters?",
    "answer": "No. This workflow schedules Notes only. Use Substack's own editor for long-form posts and newsletter issues.",
    "slug": "substack-notes-auto-posting-agent"
  },
  {
    "key": "social-media",
    "name": "Social Media",
    "icon": "↗",
    "focus": "Multi-channel calendars and platform-specific content",
    "need": "Ask which of the 12 supported social platforms the user wants. Create distinct versions for each selected network, matching format, audience and media requirements. Confirm each channel, publishing type and timezone independently. Instagram personal profiles and Facebook Groups require reminders; Substack supports Notes only. Do not assume one successful post publishes elsewhere.",
    "example": "A small clothing brand adapts one product launch into an Instagram carousel, LinkedIn business update, Pinterest image Pin and short X post, then reviews each channel's queue.",
    "query": [
      "AI social media auto posting agent",
      "AI social media automation with Buffer",
      "ChatGPT social media scheduler",
      "auto post to multiple social media platforms",
      "cross platform AI content scheduler"
    ],
    "faq": "Can I schedule the same campaign across multiple platforms?",
    "answer": "Yes, by selecting and approving each connected channel. Adapt the post and assets to each network rather than blindly duplicating content; check queue capacity and results separately.",
    "slug": "social-media-auto-posting-agent"
  }
];
const hub='/social-media-auto-posting';
const x={name:'X (Twitter)',slug:'x-auto-posting-agent',focus:'Short posts and threads'};
const socialProfiles=[x,...profiles];
const docs='https://support.buffer.com/articles/supported-channels-LM3P7Y4zsp';
const connect='https://developers.buffer.com/guides/integrations/chatgpt.html';
const mcp='https://developers.buffer.com/guides/integrations/mcp.html';
const setup='https://support.buffer.com/articles/connecting-your-channels-to-buffer-HvWLgAJvL9';
const escape=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export function socialPostingLink(){return '<div class="small-cta"><a href="'+hub+'">AI social media auto posting agents →</a></div>';}
const ext=(url,label)=>'<a href="'+escape(url)+'" target="_blank" rel="noopener noreferrer">'+escape(label)+'</a>';
export function socialPostingExample(slug){
 const p=profiles.find(x=>x.slug===slug);
 if(!p)return slug===x.slug?socialPostingLink():'';
 const cross=p.key==='social-media';
 return '<section class="related-section" aria-label="'+escape(p.name)+' posting automation setup"><h2>How to automate '+escape(p.name)+' posts with ChatGPT and Buffer</h2><p>Use this free prompt to plan '+escape(p.focus.toLowerCase())+' and send approved content to your own connected Buffer channels. No coding required for the supported integration.</p><h3>Before you schedule</h3><p>'+escape(p.need)+'</p><h3>Setup in five steps</h3><ol><li>Connect the intended account in Buffer and verify permissions. '+ext(setup,'Official channel setup guide')+'.</li><li>Open Plugins in ChatGPT, install Buffer, and sign in to authorize it. '+ext(connect,'Official ChatGPT connection guide')+'. Other compatible AI clients can use '+ext(mcp,'Buffer MCP')+'.</li><li>Open the agent instructions above, choose your niche and schedule, and provide approved text, links or finished media.</li><li>Create one draft and verify the selected channel and media. Approve a finite batch and publishing times before scheduling.</li><li>Review the queue, confirm automatic versus notification publishing, and check status after the scheduled time.</li></ol><h3>Example content plan</h3><p>'+escape(p.example)+' The example is hypothetical; no posts have been published.</p><h3>Recurring AI posting</h3><p>Buffer publishes items already in your queue. To generate fresh posts on an ongoing basis, configure an external AI task only if it has scheduled access to Buffer and an approved publishing scope. Otherwise create and review new batches manually. Respect account limits and platform policies; stop on errors instead of blindly retrying.</p><details class="quiet-details"><summary>'+escape(p.faq)+'</summary><p>'+escape(p.answer)+'</p></details><details class="quiet-details"><summary>Is the '+escape(p.name)+' auto posting agent free?</summary><p>The AIBin instructions are free. AI and Buffer account capabilities, publishing limits and fees vary. AIBin does not access your accounts or run a hosted posting bot.</p></details><p class="muted">Documentation: '+ext(p.url||docs,'Buffer publishing support')+' · '+ext(mcp,'Supported post types')+'.</p>'+socialPostingLink()+'</section>';
}
export function addSocialPostingHub({page}){
 const rows=socialProfiles.map(p=>'<a class="intent-row" href="/agents/'+escape(p.slug)+'"><span><strong>'+escape(p.name)+'</strong><small>'+escape(p.focus)+'</small></span><span aria-hidden="true">↗</span></a>').join('');
 page(hub,'Free AI Social Media Auto Posting Agents | ChatGPT & Buffer | AIBin','Find free AI posting prompts for 12 supported social platforms. Automate approved content scheduling with ChatGPT and Buffer, including Instagram, TikTok, LinkedIn and more.','<article class="simple-page"><section class="categoryhero"><div class="eyebrow">SOCIAL MEDIA AUTOMATION</div><h1>AI social media auto posting agents</h1><p>Choose a social platform or a multi-channel workflow. Create original content, review drafts and schedule approved posts with your own Buffer account.</p></section><section class="related-section"><h2>Choose your posting agent</h2><div class="intent-list">'+rows+'</div></section><section class="related-section"><h2>Connect AI to your social media scheduler</h2><ol><li>Connect the accounts you manage to Buffer.</li><li>Authorize Buffer in ChatGPT or another supported AI client.</li><li>Choose a free agent, set your audience and cadence, and provide approved sources and media.</li><li>Review a draft, approve the queue and verify publishing status.</li></ol><p>Automatic publishing depends on account eligibility, formats and plan limits. Instagram personal profiles and Facebook Groups need a manual reminder. Substack support covers Notes, not newsletter issues. YouTube coverage focuses on Shorts. Media-first networks need finished assets. Recurring AI generation requires separate supported scheduling.</p><p>Read '+ext(docs,'supported Buffer channels')+' and '+ext(connect,'the ChatGPT integration guide')+'. Start Page is being retired and is not included. AIBin does not host a posting bot or promise engagement.</p><p><a href="/categories/social-media">More social media AI agents →</a></p></section></article>');
}
export const socialPostingDiscovery=base=>'\n- [AI social media auto posting agents]('+base+hub+'): platform-specific Buffer workflows and a multi-channel prompt.\n';
