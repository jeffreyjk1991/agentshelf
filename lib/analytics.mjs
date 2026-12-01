// Shared production/privacy and browser automation gates for all analytics writes.
export function shouldTrack(req,env=process.env){
 const h=req.headers||{},ua=String(h['user-agent']||'');
 if(env.VERCEL_ENV!=='production'||!['aibin.me','www.aibin.me'].includes(h.host))return false;
 if(h['sec-gpc']==='1'||h.dnt==='1'||!/^Mozilla(?:\/|\s)/i.test(ua))return false;
 if(/bot|crawler|spider|headless|phantomjs|selenium|playwright|puppeteer|curl|wget|python|scrapy|httpclient|facebookexternalhit|slackbot|preview/i.test(ua))return false;
 if(/prefetch|prerender|preview/i.test([h.purpose,h['sec-purpose'],h['x-purpose']].filter(Boolean).join(' ')))return false;
 // Fetch Metadata is unavailable in some browsers; validate it when present.
 if(h['sec-fetch-site']&&h['sec-fetch-site']!=='same-origin')return false;
 if(h['sec-fetch-mode']&&!['cors','same-origin'].includes(h['sec-fetch-mode']))return false;
 if(h['sec-fetch-dest']&&h['sec-fetch-dest']!=='empty')return false;
 return true;
}
export function analyticsReceipt(body,now=Date.now()){
 if(!body||typeof body.eventId!=='string'||!/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(body.eventId)||!Number.isSafeInteger(body.at)||body.at<now-600000||body.at>now+60000)throw Error('Invalid or expired analytics event.');
 return {scope:'analytics-page:'+body.eventId.toLowerCase(),bucket:Math.floor(body.at/60000)};
}
