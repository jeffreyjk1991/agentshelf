import {database,respond} from '../lib/api.mjs';
import {publicPromptSlugs} from '../lib/growth.mjs';
import {dailyDateKey} from '../assets/daily-carousel-core.mjs';
export function createTrendingHandler({getDatabase=database,getNow=()=>new Date()}={}){
 return async(req,res)=>{
  if(req.method!=='GET'){res.setHeader('Allow','GET');return res.status(405).json({items:[]});}
  res.setHeader('Cache-Control','public, s-maxage=300, stale-while-revalidate=300');
  try{
   const sql=await getDatabase();
   if(req.query?.window==='daily'){
    const day=dailyDateKey(getNow());
    const rows=await sql`SELECT e.slug,count(*)::int AS actions,count(*) FILTER (WHERE e.created_at >= ((${day}::date-1)::timestamp AT TIME ZONE 'America/Detroit'))::int AS yesterday_actions FROM engagement_events e LEFT JOIN engagement_catalog c ON c.slug=e.slug WHERE (c.slug IS NOT NULL OR e.slug=ANY(${publicPromptSlugs}::text[])) AND e.created_at >= ((${day}::date-7)::timestamp AT TIME ZONE 'America/Detroit') AND e.created_at < (${day}::date::timestamp AT TIME ZONE 'America/Detroit') AND e.event_type IN ('open_chat','copy','save') GROUP BY e.slug ORDER BY yesterday_actions DESC,actions DESC,e.slug LIMIT 100`;
    return res.status(200).json({day,items:rows.map(r=>({slug:r.slug,actions:Number(r.actions),yesterdayActions:Number(r.yesterday_actions)})),windowDays:7,measure:'Recorded opens, copies and saves; yesterday first, prior seven completed days as tiebreaker. Not unique users.'});
   }
   const rows=await sql`SELECT e.slug,count(*)::int AS actions FROM engagement_events e LEFT JOIN engagement_catalog c ON c.slug=e.slug WHERE (c.slug IS NOT NULL OR e.slug=ANY(${publicPromptSlugs}::text[])) AND e.created_at>=now()-interval '7 days' AND e.event_type IN ('open_chat','copy','save','tool_run') GROUP BY e.slug HAVING count(*)>=2 ORDER BY count(*) DESC,e.slug LIMIT 12`;
   return res.status(200).json({items:rows.map(r=>({slug:r.slug,actions:Number(r.actions)})),windowDays:7,measure:'recorded actions, not unique visitors'});
  }catch{return res.status(503).json({items:[]});}
 };
}
export default createTrendingHandler();
