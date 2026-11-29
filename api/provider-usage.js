import {database,respond,validateRequest} from '../lib/api.mjs';
import {rate} from '../lib/marketplace.mjs';
import {aiProviders} from '../assets/provider-usage.mjs';
export function createProviderUsageHandler({getDatabase=database,limit=rate,env=process.env}={}){
 return async function handler(req,res){
  const bad=validateRequest(req);if(bad)return respond(res,...bad);
  // Match the privacy and production gates used for the existing page traffic counts.
  if(env.VERCEL_ENV!=='production'||!['aibin.me','www.aibin.me'].includes(req.headers.host)||req.headers['sec-gpc']==='1'||req.headers.dnt==='1'||/bot|crawler|spider|headless|curl|wget|python-requests/i.test(String(req.headers['user-agent']||'')))return respond(res,200,'Not tracked.');
  let provider;
  try{
   const body=typeof req.body==='string'?JSON.parse(req.body):req.body;
   if(!body||Array.isArray(body)||Object.keys(body).length!==1||!aiProviders.includes(body.provider))return respond(res,400,'Unsupported AI provider.');
   provider=body.provider;
  }catch{return respond(res,400,'Invalid provider event.');}
  try{
   const sql=await getDatabase();
   if(!await limit(sql,'ai-provider-usage',800))return respond(res,429,'Temporarily limited.');
   await sql`INSERT INTO public.ai_provider_daily(day,provider,opens)
     VALUES ((now() AT TIME ZONE 'America/Detroit')::date,${provider},1)
     ON CONFLICT (day,provider) DO UPDATE SET opens=ai_provider_daily.opens+1`;
   return respond(res,201,'Recorded.');
  }catch{return respond(res,503,'Provider counts are unavailable.');}
 };
}
export default createProviderUsageHandler();
